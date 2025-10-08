import React, { useState } from "react";
import { motion } from "motion/react";
const Center = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className=" col-span-3 row-span-5 py-2 rounded ">
      <div className="w-full h-full borer grid gap-2 grid-cols-3 grid-rows-3">
        {/* 1 */}
        <div className="row-span-1 col-span-2  overflow-hidden ">
          <img
            src="./bg.jpg"
            alt=""
            className="h-[100px] w-full object-cover rounded-xl"
          />
        </div>
        {/* 2 */}
        <motion.div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="row-span-2  col-span-1  flex flex-col relative  "
        >
          <a href="https://open.spotify.com/track/6K4t31amVTZDgR3sKmwUJJ?si=01c4b4a3beb445b4">
            {hovered && (
              <div
                className="h-[40px]   aspect-square rounded-3xl absolute backdrop-blur-sm  right-2 cursor-pointer bottom-8 border
             flex justify-center items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  fill="white"
                  height={"1em"}
                >
                  <path d="M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z" />
                </svg>
              </div>
            )}
          </a>
          <img src="./currents.jpg" alt="" className="aspect-auto rounded-md" />
          <span className="text-sm text-white">The Less I know the Better</span>
          <div className="text-xs flex flex-row justify-between text-neutral-500">
            <span>By:Tame Impala</span>
            <span>2015</span>
          </div>
        </motion.div>
        {/* 3 */}
        <div className="row-span-2 flex flex-col  items-center  ">
          <img
            src="./fcb.jpg"
            alt="img"
            className="h-[150px] object-contain aspect-square cursor-pointer"
          />
          <span className="text-white">Visca el Barca</span>
        </div>
        {/* 4 */}
        <div className="h-fit  flex flex-col justify-between ">
          <span className="text-2xl font-semibold">Behind The</span>
          <span className="text-4xl font-bold">Scenes...</span>
          <span>Passion, Resilience,</span>
          <span>Optimism</span>
        </div>
        {/* 5 */}
        <div className="row-span-1 col-span-2  flex justify-center items-center text-sm ">
          <span>
            ... - .- -.-- / .--- ..- -- -... .-.. . / ... - .- -.-- / --. --- .-
            - . -..
          </span>
        </div>
      </div>
    </div>
  );
};

export default Center;
