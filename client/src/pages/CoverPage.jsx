import React, { useState } from "react";
import { Link } from "react-router-dom";
import taskp from "../assets/Component 1 tasks.png";
import { useEffect } from "react";

const CoverPage = () => {
  // useState:is a hook used when you want a component to rememeber something and update the screen when that thing changes
  // Think of useState like  asmall box where React storess a value.
  //

  // original, updated
  const [count, setCount] = useState(0);
  // let count = 0
  // n.b javascript function sare usually done befroe the return in react javascript

  // useEffect: is a hook when you want something to happen after the components shows on the screen.
  // it is often used for:
  // 1. Fetching data
  // 2. setting a timer
  // 3. changing the page title
  // 4. Listening to events

  // useEffect(() => {
  //   document.title = `Clicked ${count} times`;
  // }, [count]);
  return (
    <main>
      <div className="max-w-360 px-42.5 pt-16.25 mx-auto flex items-end justify-between">
        {/* <div>
          <p className="text-[10px]">You click the button{count}times</p>
          <button
            onClick={() => {
              setCount(count + 1);
            }}
            className="py-4 px-8 rounded-xl bg-gray-800 text-white text-[16px] mr-9 w-full"
          >
            Click Me
          </button>
        </div> */}

        <div className="flex flex-col items-start text-start gap-5.25 max-w-133.75">
          <h1 className="font-medium text-[#292929] leading-tight text-[50px]">
            Manage your Tasks on <br />
            <span className="text-[#974FD0]">TaskDuty</span>
          </h1>
          <p className="text-[24px] font-normal leading-tight text-[#737171]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non tellus,
            sapien, morbi ante nunc euismod ac felis ac. Massa et, at platea
            tempus duis non eget. Hendrerit tortor fermentum bibendum mi nisl
            semper porttitor. Nec accumsan.
          </p>
          <Link
            to="/tasks"
            className="w-50 h-12.5 flex items-center justify-center rounded-lg bg-[#974FD0]"
          >
            Go to My Tasks
          </Link>
        </div>

        <div>
          <img src={taskp} alt="" />
        </div>
      </div>
    </main>
  );
};

export default CoverPage;
