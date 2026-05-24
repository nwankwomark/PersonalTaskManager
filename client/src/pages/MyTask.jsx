import React from "react";
import { Link } from "react-router-dom";
import plus from "../assets/fluent_add-24-filled PLUS.png";
import edit from "../assets/clarity_note-edit-line.png";
import bin from "../assets/fluent_delete-24-regular.png";
import { useFetch } from "../hooks/useFetch";
import toast from "react-hot-toast";
const MyTask = ({ baseURL }) => {
  const test = useFetch(`${baseURL}/api/task`);

  const { data, setData, loading, error } = test;

  const handleDelete = async (id) => {
    setData((prevData) => {
      return prevData.filter((task) => {
        return task._id !== id;
      });
    });

    const deleteTask = {
      method: "DELETE",
    };

    const respon = await fetch(`${baseURL}/api/task/delete/${id}`, deleteTask);
    const data = await respon.json();

    if (respon.status === 200) {
      toast.success("Deleted succesfully");
      return;
    } else {
      toast.error("Error deleting tasks");
    }
  };
  console.log(test);

  return (
    <div>
      <div className="max-w-360 mx-auto px-42.5 pt-13.25 flex flex-col items-start gap-7.25">
        <div className="flex items-center w-full justify-between">
          <h2 className="font-medium text-[50px] text-[#292929]">My Tasks</h2>

          <Link to="/new " className="flex items-center w-47 justify-between">
            <img src={plus} alt="" />
            <p className="text-[24px] font-medium text-[#974FD0]">
              Add New Task
            </p>
          </Link>
        </div>

        {data
          ? data.map((task) => {
              const { title, description, tag, _id } = task;
              return (
                <div
                  className="flex flex-col items-start gap-19.75 w-full"
                  key={_id}
                >
                  <div className="border-[0.5px] border-[#B8B6B6] rounded-[10px] flex flex-col pt-5 pb-18.75 px-3 items-start w-full text-start">
                    <div className="pb-5 flex items-end justify-between w-full border-b border-b-[#B8B6B6]">
                      <p className="text-[#F38383] font-normal text-[24px]">
                        {tag}
                      </p>
                      <div className="w-75 flex items-center  justify-between">
                        <Link
                          to={`/edit/${_id}`}
                          className="w-31.5 h-12.5 flex justify-center items-center bg-[#974FD0] rounded-lg"
                        >
                          <img src={edit} alt="" />
                          <p className="text-[24px] font-medium text-[#FAF9FB]">
                            Edit
                          </p>
                        </Link>

                        <button
                          onClick={() => {
                            return handleDelete(_id);
                          }}
                          className="border border-[#974FD0] w-37.75 h-12.5 flex justify-center items-center gap-2.5 rounded-lg "
                        >
                          <img src={bin} alt="" />
                          <p className="text-[24px] font-medium text-[#974FD0]">
                            Delete
                          </p>
                        </button>
                      </div>
                    </div>
                    <div className=" flex flex-col items-start">
                      <h3 className="text-[#292929] font-normal text-[35px] ">
                        {title}
                      </h3>
                      <p className="text-[#737171] font-normal text-[24px] leading-tight">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          : null}
      </div>

      <div className="flex items-center justify-center w-full my-5">
        <a
          href=""
          className="underline font-normal text-[26px] text-[#974FD0] text-center"
        >
          Back To Top
        </a>
      </div>
    </div>
  );
};

export default MyTask;
