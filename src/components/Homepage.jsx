import { useEffect, useState } from "react";
import Footer from "./Footer";
import About from "./About";
import Projects from "./Projects";
import Skills from "./Skills";
import Center from "./Center";


const Homepage = () => {
  const date = new Date().toLocaleDateString();
  var [time, setTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative grid  grid-cols-7 grid-rows-10 gap-x-10  h-full overflow-hidden">
      <Projects />
      <div className="col-span-3 max-h-fit row-span-4 ">
        <About date={date} time={time} />
      </div>
      <Skills/>
      <Center />
      <Footer />
    </div>
  );
};

export default Homepage;
