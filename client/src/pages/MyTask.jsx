import React from "react";
import { Link } from "react-router-dom";
import plus from "../assets/fluent_add-24-filled PLUS.png";
import write from "../assets/clarity_note-edit-line.png";
import bin from "../assets/fluent_delete-24-regular.png";
const MyTask = () => {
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
        <div className="flex flex-col items-start gap-19.75 w-full">
          <div className="border-[0.5px] border-[#B8B6B6] rounded-[10px] flex flex-col pt-5 pb-18.75 px-3 items-start w-full text-start">
            <div className="pb-5 flex items-end justify-between w-full border-b border-b-[#B8B6B6]">
              <p className="text-[#F38383] font-normal text-[24px]">Urgent</p>
              <div className="w-75 flex items-center  justify-between">
                <Link className="w-31.5 h-12.5 flex justify-center items-center bg-[#974FD0] rounded-lg">
                  <img src={write} alt="" />
                  <p className="text-[24px] font-medium text-[#FAF9FB]">Edit</p>
                </Link>

                <button className="border border-[#974FD0] w-37.75 h-12.5 flex justify-center items-center gap-2.5 rounded-lg ">
                  <img src={bin} alt="" />
                  <p className="text-[24px] font-medium text-[#974FD0]">
                    Delete
                  </p>
                </button>
              </div>
            </div>
            <div className=" flex flex-col items-start">
              <h3 className="text-[#292929] font-normal text-[35px] ">
                FinTech Website Update
              </h3>
              <p className="text-[#737171] font-normal text-[24px] leading-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet
                quis nibh posuere non tempor. Erat mattis gravida pulvinar nibh
                aliquam faucibus et magna. Interdum eu tempus ultricies cras
                neque mi. Eget tellus suspendisse et viverra.
              </p>
            </div>
          </div>
        </div>
      </div>
    
      {/* * <div className="max-w-360 mx-auto px-42.5 pt-13.25 flex flex-col items-start gap-7.25">
        <div className="flex flex-col items-start gap-19.75 w-full">
          <div className="border-[0.5px] border-[#B8B6B6] rounded-[10px] flex flex-col pt-5 pb-18.75 px-3 items-start w-full text-start">
            <div className="pb-5 flex items-end justify-between w-full border-b border-b-[#B8B6B6]">
              <p className="text-[#73C3A6] font-normal text-[24px]">
                Important
              </p>
              <div className="w-75 flex items-center  justify-between">
                <Link
                  to="/new"
                  className="w-31.5 h-12.5 flex justify-center items-center bg-[#974FD0] rounded-lg"
                >
                  <img src={write} alt="" />
                  <p className="text-[24px] font-medium text-[#FAF9FB]">Edit</p>
                </Link>

                <button className="border border-[#974FD0] w-37.75 h-12.5 flex justify-center items-center gap-2.5 rounded-lg ">
                  <img src={bin} alt="" />
                  <p className="text-[24px] font-medium text-[#974FD0]">
                    Delete
                  </p>
                </button>
              </div>
            </div>
            <div className=" flex flex-col items-start">
              <h3 className="text-[#292929] font-normal text-[35px] ">
                Agro Website Update
              </h3>
              <p className="text-[#737171] font-normal text-[24px] leading-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet
                quis nibh posuere non tempor. Erat mattis gravida pulvinar nibh
                aliquam faucibus et magna. Interdum eu tempus ultricies cras
                neque mi. Eget tellus suspendisse et viverra.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-360 mx-auto px-42.5 pt-13.25 flex flex-col items-start gap-7.25">
        <div className="flex flex-col items-start gap-19.75 w-full">
          <div className="border-[0.5px] border-[#B8B6B6] rounded-[10px] flex flex-col pt-5 pb-18.75 px-3 items-start w-full text-start">
            <div className="pb-5 flex items-end justify-between w-full border-b border-b-[#B8B6B6]">
              <p className="text-[#F38383] font-normal text-[24px]">Urgent</p>
              <div className="w-75 flex items-center  justify-between">
                <Link className="w-31.5 h-12.5 flex justify-center items-center bg-[#974FD0] rounded-lg">
                  <img src={write} alt="" />
                  <p className="text-[24px] font-medium text-[#FAF9FB]">Edit</p>
                </Link>

                <button className="border border-[#974FD0] w-37.75 h-12.5 flex justify-center items-center gap-2.5 rounded-lg ">
                  <img src={bin} alt="" />
                  <p className="text-[24px] font-medium text-[#974FD0]">
                    Delete
                  </p>
                </button>
              </div>
            </div>
            <div className=" flex flex-col items-start">
              <h3 className="text-[#292929] font-normal text-[35px] ">
                FinTech Website Update
              </h3>
              <p className="text-[#737171] font-normal text-[24px] leading-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet
                quis nibh posuere non tempor. Erat mattis gravida pulvinar nibh
                aliquam faucibus et magna. Interdum eu tempus ultricies cras
                neque mi. Eget tellus suspendisse et viverra.
              </p>
            </div>
          </div>
        </div>
      </div>
     
      <div className="max-w-360 mx-auto px-42.5 pt-13.25 flex flex-col items-start gap-7.25">
        <div className="flex flex-col items-start gap-19.75 w-full">
          <div className="border-[0.5px] border-[#B8B6B6] rounded-[10px] flex flex-col pt-5 pb-18.75 px-3 items-start w-full text-start">
            <div className="pb-5 flex items-end justify-between w-full border-b border-b-[#B8B6B6]">
              <p className="text-[#73C3A6] font-normal text-[24px]">
                Important
              </p>
              <div className="w-75 flex items-center  justify-between">
                <Link
                  to="/new"
                  className="w-31.5 h-12.5 flex justify-center items-center bg-[#974FD0] rounded-lg"
                >
                  <img src={write} alt="" />
                  <p className="text-[24px] font-medium text-[#FAF9FB]">Edit</p>
                </Link>

                <button className="border border-[#974FD0] w-37.75 h-12.5 flex justify-center items-center gap-2.5 rounded-lg ">
                  <img src={bin} alt="" />
                  <p className="text-[24px] font-medium text-[#974FD0]">
                    Delete
                  </p>
                </button>
              </div>
            </div>
            <div className=" flex flex-col items-start">
              <h3 className="text-[#292929] font-normal text-[35px] ">
                Agro Website Update
              </h3>
              <p className="text-[#737171] font-normal text-[24px] leading-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet
                quis nibh posuere non tempor. Erat mattis gravida pulvinar nibh
                aliquam faucibus et magna. Interdum eu tempus ultricies cras
                neque mi. Eget tellus suspendisse et viverra.
              </p>
            </div>
          </div>
        </div>
      </div>  */}
      <div className="border-b inline-block border-[#974FD0] w-32 h-8 mx-auto mt-15.75">
        <Link className="text-[#974FD0] text-[24px] ">Back To Top</Link>
      </div>
    </div>
  );
};

export default MyTask;
