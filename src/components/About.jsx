import { useEffect, useState } from "react";
import { AnimatePresence, motion, scale } from "framer-motion";

const About = ({ date, time }) => {
  // const data = ["Responsive Web", "WebApps", "Frontend", "Backend", "Database"];
  const data = [
    "Building responsive web apps",
    "Designing user-friendly interfaces",
    "Developing full-stack projects",
    "Creating framer designs",
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prevIdx) => (prevIdx + 1) % data.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      drag
      dragConstraints={{ top: 0, bottom: 100, left: 100, right: 50 }}
      dragSnapToOrigin
      className="flex flex-col gap-8 p-6 shadow-[0_0_100px_-20px_#ffffff1f_inset] backdrop-blur-2xl  bg-white/2 
       cursor-grab rounded-2xl "
    >
      <div className="flex gap-2 flex-row justify-between items-center">
        <div className="flex gap-4 items-center">
          <img
            src="./logo.jpg"
            className="h-[60px] aspect-square rounded-2xl cursor-pointer"
            alt=""
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-lg">Shreyash</span>
              <svg
                viewBox="0 0 22 22"
                aria-label="Verified account"
                role="img"
                height={"1em"}
                data-testid="icon-verified"
                fill="yellow"
              >
                <path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"></path>
              </svg>
            </div>
            <span className="text-sm text-neutral-500">@shreyash1405w</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 text-neutral-400 text-sm">
          <div className="flex items-center gap-2">
            <div class="size-1.5 rounded-full bg-green-500 "></div>
            <span className="text-neutral-300 text-sm">Available for work</span>
          </div>
          <div className="text-xs">
            <span>{date}</span>, &nbsp;
            <span>{time}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-row w-full  ">
        <div className="flex flex-col w-[80%]" >
          <span className="text-md">I work on </span>
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              style={{ width: "100%", display: "block", overflow: "hidden" }}
              initial={{ filter: "blur(10px)" }}
              animate={{ filter: "blur(0px)" }}
              transition={{ duration: 1 }}
              className="text-2xl font-semibold inline-block"
            >
              {data[idx].split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.div>
          </AnimatePresence>
          <span className="mt-2 text-md">Full Stack Developer - India</span>
        </div>
        <div className="flex justify-center items-end w-[20%]">
          {/* <img src="/naruto.jpg" alt=""  /> */}
            <span className="text-sm">七転び八起き</span>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
