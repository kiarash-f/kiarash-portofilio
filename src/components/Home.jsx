import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";
import { HiArrowUpRight } from "react-icons/hi2";
import { FaRegEnvelope } from "react-icons/fa";
import { AiOutlineMobile } from "react-icons/ai";

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      delay: 400,
    });
  }, []);

  const getInTouchHandler = (e) => {
    e.preventDefault();
    const section = document.getElementById("contact");
    section.scrollIntoView({ behavior: "smooth" });
    window.history.pushState(null, "", "#contact");
  };

  return (
    <div className="pt-[50px] px-3 sm:px-5 max-w-[100vw] overflow-x-hidden">
      <div
        className="flex flex-col lg:flex-row justify-between"
        data-aos="fade-down"
      >
        <div className="flex flex-col">
          <h1
            className="lg:text-7xl sm:text-4xl text-2xl font-extrabold mb-4"
            data-aos="fade-left"
            data-aos-duration="1500"
          >
            This
            <br />
            is
            <span className="text-stroke font-lobster ml-1.5">
              Amir Mohammad
            </span>
            <span className="text-stroke font-lobster">
              <br />
              Fayaz
            </span>
          </h1>
          <div className="lg:text-3xl sm:text-2xl text-base mt-4 w-35 min-[500px]:w-auto leading-7 md:leading-10">
            <span className="font-extrabold mr-1.5">Back end Developer</span>
            <span>based in</span>
            <br />
            <span className="font-extrabold">Niederkassel, Germany</span>
          </div>
          <div className="mt-10 text-sm sm:text-base">
            <button
              className="btn flex items-center justify-between gap-x-4"
              onClick={getInTouchHandler}
            >
              <span className="ml-1">Get in Touch</span>
              <HiArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="min-[500px]:flex min-[500px]:gap-x-6 min-[500px]:flex-col min-[500px]:items-start mt-10 font-bold hidden">
            <div className="flex items-center gap-x-1">
              <AiOutlineMobile className="w-5 h-5" />
              <span className="text-lg">017661194926</span>
            </div>
            <div className="flex items-center gap-x-2">
              <FaRegEnvelope className="w-4 h-4 mt-1" />
              <span className="text-lg">kiarash.fayyaz72@gmail.com</span>
            </div>
          </div>
        </div>
        <div className="relative flex w-full">
          <div className="lg:min-h-screen w-full">
            <img
              src="/images/20251029_021927.png"
              alt="Amir Mohammad Fayaz"
              className="w-full h-full object-center object-contain lg:object-cover lg:object-center md:h-screen md:pr-12"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
