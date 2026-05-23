import React from "react";
import { Link } from "react-router-dom";
import arrow from "../assets/eva_arrow-ios-back-fill.png";
import downbtn from "../assets/Vector down-btn.png";

const EditTask = () => {
  return (
    <div>
      <div className="max-w-360 mx-1uto px-42.5 pt-16.25">
        <div>
          <Link className="flex items-center justify-start">
            <img src={arrow} alt="" />
            <p className="text-[#292929] font-medium text-[50px]">Edit Task</p>
          </Link>
          {/* ================= */}

          <form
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
                type="text"
                placeholder="E.g Project Defense, Assignment ..."
                className="w-full px-11.25 py-7.75 border border-[#B8B6B6] rounded-[5px] placeholder:font-normal placeholder:text-[22px] placeholder:text-[#CCCCCCCC]"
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
                type="text"
                placeholder="Briefly describe your task..."
                className="w-full px-11.25 py-7.75 border border-[#B8B6B6]
                rounded-[5px] placeholder:font-normal placeholder:text-[22px]
                placeholder:text-[#CCCCCCCC]"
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
                  <p className="bg-[#292929] rounded-[3px] px-1.25 p-0.5 text-[22px] font-normal text-[#cccccc]">
                    Urgent
                  </p>
                  <p className="bg-[#292929] rounded-[3px] px-1.25 p-0.5 text-[22px] font-normal text-[#cccccccc]">
                    Important
                  </p>
                </div>

                <img src={downbtn} alt="" />
              </div>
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

export default EditTask;
