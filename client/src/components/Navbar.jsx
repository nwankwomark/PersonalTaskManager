import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logonav from "../assets/Group 2 logo.png";
import profile from "../assets/Group 6 profile.png";
const Navbar = () => {
  // react-router-dom hooks aka rrd
  //                  rrd hook
  const location = useLocation();

  useEffect(() => {
    console.log(location.pathname);
  }, [location.pathname]);

  const allLinks = () => {
    return location.pathname === "/" ? (
      <>
        {" "}
        <Link to="/new " className="font-medium text-[22px] text-[#292929]">
          New Task
        </Link>
        <Link to="/tasks " className="font-medium text-[22px] text-[#292929]">
          All Tasks
        </Link>
      </>
    ) : location.pathname === "/tasks" ? (
      <Link to="/new " className="font-medium text-[22px] text-[#292929]">
        New Task
      </Link>
    ) : location.pathname === "/new" ? (
      <Link to="/tasks " className="font-medium text-[22px] text-[#292929]">
        All Tasks
      </Link>
    ) : location.pathname === "/edit/:id" ? (
      <Link to="/tasks " className="font-medium text-[22px] text-[#292929]">
        All Tasks
      </Link>
    ) : null;
  };

  return (
    <div className="bg-[#FAF9FB] border-[0.5px] border-[#B8B6B6] ">
      <nav className=" max-w-360 flex items-center justify-between px-42.5 mx-auto h-23.25">
        <Link to="/">
          <img src={logonav} alt="" />
        </Link>
        <div className=" flex items-center gap-6">
          {/* <Link to="/new " className="font-medium text-[22px] text-[#292929]">
            New Task
          </Link>
          <Link to="/tasks " className="font-medium text-[22px] text-[#292929]">
            All Tasks
          </Link> */}

          {/* we set the link into the new rrd hooks using the hooks. */}
          {allLinks()}
          <img src={profile} alt="" />
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
