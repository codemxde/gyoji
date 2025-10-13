import type { ViewImage } from "../types";

import { useEffect, useState } from "react";

import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";

import yourLimit from "@/assets/view/your_limit.jpg";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const words = [
    {
      text: "Enter",
      className: "text-white",
    },
    {
      text: "into",
      className: "text-white",
    },
    {
      text: "continuous",
      className: "text-white",
    },
    {
      text: "flow",
      className: "text-white",
    },
    {
      text: "with",
      className: "text-white",
    },
    {
      text: "GYOJI.",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];

  const flipWords = ["tries,", "exhausts,", "fails,"];

  const [viewImage, setViewImage] = useState<ViewImage>(false);

  useEffect(() => {
    setTimeout(() => {
      setViewImage((viewImage) => (viewImage = true));
    }, 4000);
  }, []);

  return (
    <div className="h-full bg-black text-white flex flex-col justify-around items-center">
      {/* Typewriter Effect */}
      <header className="flex flex-col items-center justify-center">
        <TypewriterEffectSmooth words={words} />
      </header>

      {/* Hero Section */}
      <section className="font-mono flex justify-center items-center">
        <div className="text-2xl text-black p-8 bg-slate-200 rounded-2xl">
          <p>
            Are you someone who <ContainerTextFlip words={flipWords} className="" />
            {/* <span className="text-amber-600 font-semibold">tries,</span> still? */}{" "}
            still?
          </p>
          <p>
            Stop being someone who tries, and become someone who just{" "}
            <span className="text-blue-600 font-semibold">is.</span>{" "}
          </p>
        </div>
      </section>

      {viewImage && <img src={yourLimit} alt="" className="w-[20%]" />}

      <footer className="font-mono flex items-center gap-x-3">
        <div className="text-2xl font-semibold">Begin your journey</div>
        <Link
          to={"/auth"}
          className="text-blue-500 text-3xl font-semibold hover:underline "
        >
          here
        </Link>
        {/* <a href="#" >
          
        </a> */}
      </footer>
    </div>
  );
};

export default LandingPage;
