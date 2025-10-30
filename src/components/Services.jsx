import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect, useState } from "react";
import { BsPlusLg } from "react-icons/bs";
import { CgMathMinus } from "react-icons/cg";

function Services() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      delay: 400,
    });
  }, []);

  return (
    <div
      className="pt-[50px] px-3 sm:px-5 max-w-[100vw] overflow-x-hidden"
      data-aos="fade-down"
    >
      <div className="flex flex-col gap-y-2 font-bold">
        <p className="italic text-sm sm:text-lg">My Service</p>
        <p className="uppercase text-2xl sm:text-3xl lg:text-5xl">
          My Specialties
        </p>
      </div>
      <Accordion />
    </div>
  );
}

export default Services;

function Accordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const accordionData = [
    {
      title: "Backend Development & API Architecture",
      content:
        "Building robust, maintainable RESTful APIs and backend services with Node.js, NestJS, and Express, following clean code and modular architecture principles.",
    },
    {
      title: "Real-Time Communication & WebSocket Systems",
      content:
        "Developing real-time features using Socket.IO and WebSocket — enabling instant order tracking, admin notifications, and live data updates for scalable production systems.",
    },
    {
      title: "Authentication & Security Implementation",
      content:
        "Creating secure authentication systems with JWT, OAuth2, and RBAC, including refresh-token rotation, logout flows, and protection against common vulnerabilities.",
    },
    {
      title: "Database Design & Optimization",
      content:
        "Designing optimized schemas and relationships using MongoDB (Mongoose) and PostgreSQL/SQLite (TypeORM), ensuring fast queries and consistent performance.",
    },
    {
      title: "DevOps & Deployment Solutions",
      content:
        "Containerizing applications with Docker, managing environments, and deploying on Railway, Render, or Vercel with efficient CI/CD pipelines and logging.",
    },
  ];

  return (
    <div className="mt-8 px-1 sm:px-4">
      {accordionData.map((item, index) => (
        <div
          key={index}
          className="border-b border-dark-grayish-blue/30 dark:border-neutral-200/20 mb-2"
        >
          <button
            className={`w-full flex justify-between items-center py-4 text-xs sm:text-base md:text-lg lg:text-2xl font-semibold text-start cursor-pointer uppercase transition-colors duration-300 px-1.5 ${
              openIndex === index &&
              "textStroke text-neutral-200 dark:text-inherit rounded border-b border-dark-grayish-blue/30 dark:border-neutral-200/20"
            }`}
            onClick={() => toggleAccordion(index)}
          >
            {item.title}
            <span
              className={`transform transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : "rotate-0"
              }`}
            >
              {openIndex === index ? (
                <CgMathMinus className="w-5 h-5 sm:w-7 sm:h-7 lg:w-10 lg:h-10" />
              ) : (
                <BsPlusLg className="w-5 h-5 sm:w-7 sm:h-7 lg:w-10 lg:h-10" />
              )}
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index
                ? "max-h-fit scale-100 py-4"
                : "max-h-0 scale-95"
            }`}
          >
            <div className="p-2 sm:p-4 flex flex-col md:flex-row items-center gap-y-4 md:gap-x-10">
              <div className="flex flex-col text-sm sm:text-base">
                <h1 className="font-bold text-base sm:text-lg mb-3">
                  {item.title}
                </h1>
                <p className="text-balance">{item.content}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
