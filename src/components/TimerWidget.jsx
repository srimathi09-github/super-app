import { useState } from "react";
import { FaCaretUp, FaCaretDown } from "react-icons/fa";

function TimerWidget() {
  const [hours] = useState(5);
  const [minutes] = useState(9);
  const [seconds] = useState(0);

  return (
    <div className="w-[585px] h-[205px] bg-[#1E2343] rounded-[22px] px-6 py-5 flex flex-col justify-between">

      {/* Top */}

      <div className="flex justify-between items-center">

        {/* Circular Timer */}

        <div className="w-[145px] h-[145px] rounded-full bg-[#191E39] flex items-center justify-center shadow-[0_0_0_8px_#2B315F]">

          <div className="w-[118px] h-[118px] rounded-full border-[5px] border-[#FF6A6A] flex items-center justify-center">

            <span className="text-white text-[24px] font-semibold tracking-wide">
              05:08:56
            </span>

          </div>

        </div>

        {/* Time Controls */}

        <div className="flex gap-10">

          {/* Hours */}

          <div className="text-center">

            <p className="text-[#A7A7A7] text-sm mb-2">
              Hours
            </p>

            <FaCaretUp className="mx-auto text-[#A7A7A7] text-xl cursor-pointer" />

            <h2 className="text-white text-[42px] font-light my-1">
              {String(hours).padStart(2, "0")}
            </h2>

            <FaCaretDown className="mx-auto text-[#A7A7A7] text-xl cursor-pointer" />

          </div>

          {/* Divider */}

          <div className="text-white text-4xl mt-12">:</div>

          {/* Minutes */}

          <div className="text-center">

            <p className="text-[#A7A7A7] text-sm mb-2">
              Minutes
            </p>

            <FaCaretUp className="mx-auto text-[#A7A7A7] text-xl cursor-pointer" />

            <h2 className="text-white text-[42px] font-light my-1">
              {String(minutes).padStart(2, "0")}
            </h2>

            <FaCaretDown className="mx-auto text-[#A7A7A7] text-xl cursor-pointer" />

          </div>

          {/* Divider */}

          <div className="text-white text-4xl mt-12">:</div>

          {/* Seconds */}

          <div className="text-center">

            <p className="text-[#A7A7A7] text-sm mb-2">
              Seconds
            </p>

            <FaCaretUp className="mx-auto text-[#A7A7A7] text-xl cursor-pointer" />

            <h2 className="text-white text-[42px] font-light my-1">
              {String(seconds).padStart(2, "0")}
            </h2>

            <FaCaretDown className="mx-auto text-[#A7A7A7] text-xl cursor-pointer" />

          </div>

        </div>

      </div>

      {/* Start Button */}

      <div className="flex justify-center">

        <button
          className="
            w-[300px]
            h-[42px]
            rounded-full
            bg-[#FF6A6A]
            text-white
            text-lg
            font-medium
            hover:bg-[#ff5b5b]
            transition
          "
        >
          Start
        </button>

      </div>

    </div>
  );
}

export default TimerWidget;