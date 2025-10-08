import { animate, motion } from "framer-motion";

const Projects = () => {
  const items = [
    {
      id: 1,
      name: "FreshHire",
      img: "./freshhire.jpg",
      skills: ["Nextjs", "SpringBoot", "PostgreSQL", "TailwindCSS"],
      desc: "Job board platform for fresher.",
    },
    {
      id: 2,
      name: "MovieFlix",
      img: "./movie.png",
      skills: ["ReactJS", "Framer-Motion", "TailwindCSS", "React-Router"],
      desc: "Dynamic movie streaming UI powered by React and Next.js.",
    },
    {
      id: 3,
      name: "Pricing Plans",
      img: "./pricing.png",
      skills: ["ReactJS", "Framer-Motion", "TailwindCSS"],
      desc: "Sleek, enterprise-ready pricing interface design.",
    },
    {
      id: 4,
      name: "CloudCart",
      img: "./cloudcart.png",
      skills: ["ReactJS", "Framer-Motion", "TailwindCSS", "ShadcnUI"],
      desc: "Fast, full-stack eCommerce app store.",
    },
    {
      id: 5,
      name: "VowsVibe",
      img: "./vowsvibe.png",
      skills: ["ReactJS", "Framer-Motion", "TailwindCSS"],
      desc: "Responsive product page UI design.",
    },
  ];

  const scrollItems = [...items, ...items];
  

  return (
    <div className="col-span-2 row-span-10 cursor-pointer relative overflow-hidden" 
    >
      <motion.div
        className="flex flex-col gap-4 absolute"
        animate={{ y: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          duration: 25,
          ease:"linear",
        }}
      >
        {scrollItems.map((item, i) => (
          <motion.div
            key={i}
            className="w-full p-2 rounded-2xl shadow-[0_0_100px_-20px_#ffffff1f_inset] backdrop-blur-2xl bg-white/2"
          >
            <div className="w-full max-h-[250px]  rounded-lg overflow-hidden">
              <img
                src={item.img}
                className="rounded w-full min-h-[200px]"
                alt={item.name}
              />
            </div>
            <div className="flex flex-col gap-2 mt-2">
              <span className="text-xl">{item.name}</span>
              <span className="text-xs">{item.desc}</span>
              <div className="flex gap-2 flex-wrap">
                {item.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="border text-xs px-4 py-2 rounded-2xl hover:scale-105 ease-in-out text-neutral-500 hover:text-white"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;
