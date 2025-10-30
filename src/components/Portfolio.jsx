import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../components/Modal";
import { createPortal } from "react-dom";

const projects = [
  {
    id: 1,
    title: "Conte School — Backend",
    features:
      "Node.js + Express + MongoDB + JWT Auth + Role-Based Access + File Upload",
    description:
      "Developed a RESTful backend for an online visual arts platform. Implemented secure JWT-based authentication and role-based authorization (admin/user). Built CRUD APIs for courses, artworks, and user profiles, with media upload support for images and documents. Designed optimized MongoDB schemas and validation logic to maintain clean data flow and efficient performance.",
    img: "images/conte school.png",
    demo: "http://conteschool.ir/",
    repo: "https://github.com/kiarash-f/conteschool",
  },
  {
    id: 2,
    title: "Young Hunter Photography & Gallery — Backend",
    features:
      "Node.js + Express + MongoDB + Image Upload + Tag System + Pagination",
    description:
      "Created the backend for a photography showcase website using Node.js and MongoDB. Implemented photo and album management endpoints, image uploads with public access URLs, and a tag-based categorization system for better search and filtering. Added pagination, sorting, and query optimization to improve browsing performance across large galleries.",
    img: "images/younghunter 2.png",
    demo: "http://younghunter.net/",
    repo: "https://github.com/kiarash-f/younghunter",
  },
  {
    id: 3,
    title: "Fika Cafe Digital Menu — Backend",
    features:
      "Node.js + Express + MongoDB + Public Menu API + Admin Dashboard Support",
    description:
      "Built a backend service for a digital café menu system. Implemented category and menu item CRUD APIs for admin access, and a public-facing API to display menu data on mobile and tablet screens. Structured clean controller/service architecture, added input validation, and ensured consistent data models for seamless frontend integration.",
    img: "images/fika_cafe_2.png",
    demo: "http://fikacoffeeanzali.ir/",
    repo: "https://github.com/kiarash-f/fika-cafe",
  },
  {
    id: 4,
    title: "Burger House — Backend",
    features:
      "NestJS + TypeORM + PostgreSQL + JWT Auth + Cart/Orders + WebSockets (Realtime Admin)",
    description:
      "Developed a production-ready backend for a restaurant ordering system. Implemented access/refresh token authentication, menu and cart management, and full order lifecycle handling. Added real-time order status notifications for admins using WebSockets. Designed modular architecture with DTO validation, service-layer logic separation, and optimized database relationships.",
    img: "images/burger house.png",
    demo: "http://burger-house-restaurant.vercel.app",
    repo: "https://github.com/kiarash-f/burgerhouse-nest",
  },
];

function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return (
    <div
      className="pt-[50px] px-3 sm:px-5 max-w-[100vw] overflow-x-hidden"
      data-aos="fade-down"
    >
      <div className="flex flex-col gap-y-2 font-bold mb-8">
        <p className="italic text-sm sm:text-lg">My Work</p>
        <p className="uppercase text-2xl sm:text-3xl lg:text-5xl">
          Recent Projects
        </p>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="bg-gray-200 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden hover:bg-gray-300 dark:hover:bg-gray-950"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-52 sm:h-60  rounded-t-2xl"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {project.features}
              </p>
              <p className="text-sm mt-2 line-clamp-3 text-gray-700 dark:text-gray-300">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject &&
        createPortal(
          <Modal
            onClose={() => setSelectedProject(null)}
            title={selectedProject.title}
          >
            <div className="space-y-3">
              <img
                src={selectedProject.img}
                alt={selectedProject.title}
                className="w-full rounded-lg"
              />
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {selectedProject.features}
              </p>
              <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
                {selectedProject.description}
              </p>
              <div className="flex items-center justify-between gap-3 pt-4">
                <Link
                  to={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2 bg-black-currant text-white dark:text-black dark:bg-alabaster-white dark:hover:bg-timber-wolf rounded-lg hover:bg-rich-black transition-all duration-300"
                >
                  Live
                </Link>
                <Link
                  to={selectedProject.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2 bg-ash-gray dark:bg-gray-800 dark:text-white rounded-lg hover:bg-persian-green/50 dark:hover:bg-gray-900 transition-all duration-300"
                >
                  Repository
                </Link>
              </div>
            </div>
          </Modal>,
          document.body
        )}
    </div>
  );
}

export default Portfolio;
