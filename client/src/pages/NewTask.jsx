import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import arrow from "../assets/eva_arrow-ios-back-fill.png";
import downbtn from "../assets/Vector down-btn.png";
import toast from "react-hot-toast";
const NewTask = ({ baseURL }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("");
  const [sending, setSending] = useState(false);

  const [options, setOptions] = useState(["Urgent", "Important"]);
  const [selected, setSelected] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptions = (option) => {
    setSelected(option);
    setIsOpen(false);
    setTag(option);
  };

  const nav = useNavigate();

  const handleSubmit = async (event) => {
    setSending(true);
    event.preventDefault();

    const formData = {
      title,
      description,
      tag,
    };

    const newData = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    };
    const created = await fetch(`${baseURL}/api/task/create`, newData);

    const createdData = await created.json();

    if (created.status === 201) {
      toast.success("Task posted successfully");
      nav("/tasks");
      return;
    } else {
      toast.error("Error post a new task");
    }

    setSending(false);
  };

  return (
    <div>
      <div className="max-w-360 mx-1uto px-42.5 pt-16.25">
        <div>
          <Link className="flex items-center justify-start">
            <img src={arrow} alt="" />
            <p className="text-[#292929] font-medium text-[50px]">New Task</p>
          </Link>
          {/* ================= */}

          <form
            onSubmit={handleSubmit}
            action=""
            className="pt-10 flex flex-col items-start gap-12.5 w-full"
          >
            <div className="relative w-full">
              <label
                htmlFor=""
                className=" absolute text-[#9C9C9C] bg-[#FAF9FB] text-[30px] font-normal -top-6 left-11.25 px-1"
              >
                Task Title
              </label>
              <input
                onChange={(event) => {
                  setTitle(event.target.value);
                }}
                type="text"
                placeholder="E.g Project Defense, Assignment ..."
                className="w-full px-11.25 py-7.75 border border-[#B8B6B6] rounded-[5px] placeholder:font-normal placeholder:text-[22px] placeholder:text-[#CCCCCCCC] text-2xl text-gray-700"
              />
            </div>
            {/* ========== */}
            <div className="relative w-full">
              <label
                htmlFor=""
                className=" absolute text-[#9C9C9C] bg-[#FAF9FB] text-[30px] font-normal -top-6 left-11.25 px-1"
              >
                Description
              </label>

              <textarea
                onChange={(event) => {
                  setDescription(event.target.value);
                }}
                type="text"
                placeholder="Briefly describe your task..."
                className="w-full px-11.25 py-7.75 border border-[#B8B6B6]
              rounded-[5px] placeholder:font-normal placeholder:text-[22px]
              placeholder:text-[#CCCCCCCC] text-2xl text-gray-700"
              ></textarea>
            </div>

            {/* ========================= */}

            <div className="relative w-full">
              <h3 className="absolute text-[#9C9C9C] bg-[#FAF9FB] text-[30px] font-normal -top-6 left-11.25 px-1">
                Tags
              </h3>

              <div
                className="flex w-full px-11.25 py-7.75 border border-[#B8B6B6]
              rounded-[5px] items-center justify-between"
              >
                <div className=" flex items-center gap-7.5 ">
                  <p className="bg-[#9C9C9C] rounded-[3px] px-1.25 p-0.5 text-[22px] font-normal text-[#cccccc]">
                    {selected || "Select a Tag"}
                  </p>
                </div>

                <img
                  src={downbtn}
                  alt=""
                  style={{
                    transform: isOpen ? "rotate(0deg)" : "rotate(180deg)",
                    transition: "0.3s ease-in-out",
                  }}
                  onClick={toggleDropdown}
                  className="cursor-pointer"
                />
              </div>

              <ul
                className={`absolute mt-1 bg-[#B8B6B6] w-75 list-none rounded-lg p-1 text-white inset-s-auto ${!isOpen ? "hidden" : "absolute"}`}
              >
                {isOpen
                  ? options.map((option) => (
                      <li
                        onClick={() => handleOptions(option)}
                        key={option}
                        className="p-1 cursor-pointer text-2xl"
                      >
                        {option}
                      </li>
                    ))
                  : null}
              </ul>
            </div>

            {/* =============== */}
            <button className="w-full bg-[#974FD0] h-21 text-[#FAF9FB] font-medium text-[35px] rounded-lg">
              Done
            </button>

            <div className="flex items-center justify-center w-full">
              <a
                href=""
                className="underline font-normal text-[26px] text-[#974FD0] text-center"
              >
                Back To Top
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewTask;
