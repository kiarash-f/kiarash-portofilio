import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";
import { AiOutlineMobile, AiOutlineDownload } from "react-icons/ai";
import { FaRegEnvelope } from "react-icons/fa";
import { BsPerson } from "react-icons/bs";
import { SiSkillshare } from "react-icons/si";
import { IoLocationOutline } from "react-icons/io5";

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      delay: 400,
    });
  }, []);

  return (
    <div className="pt-[50px] px-3 sm:px-5 max-w-[100vw] overflow-x-hidden">
      <div
        className="flex flex-col-reverse lg:flex-row items-center gap-y-4 lg:gap-y-0"
        data-aos="fade-down"
      >
        <div className="lg:w-[42%] mx-auto flex flex-col items-center space-y-2 justify-center">
          <img
            src="/images/kia 2.jpg"
            className="rounded-full w-60 h-60 object-cover"
            alt="Amir Mohammad Fayaz"
          />
          <p className="text-3xl lg:text-[45px] textStroke bg-clip-text font-bold mt-7 text-center">
            Amir Mohammad
          </p>
          <p className="text-base sm:text-lg lg:text-2xl mb-4 text-center">
            <span className="font-bold mr-1.5">Back end Developer</span>
            based in <span className="font-bold">Germany</span>
          </p>
          <button className="btn text-sm sm:text-base">
            <a
              href="MyResume.docx"
              download="MyResume.docx"
              className="flex items-center gap-x-4"
            >
              <span className="ml-1">Download CV</span>
              <AiOutlineDownload className="w-5 h-5" />
            </a>
          </button>
        </div>
        <div className="lg:w-[58%] w-full flex flex-col items-center justify-center">
          <div className="flex flex-col gap-y-4 items-center">
            <div className="max-w-[600px] text-sm sm:text-base sm:text-start my-4 px-2">
              <p>
                I’m a backend developer with over 3 years of professional
                experience building secure, scalable, and production-ready
                server-side applications. My expertise includes Node.js, NestJS,
                and Express, along with TypeORM and Mongoose for database design
                and management. I’ve successfully developed and deployed several
                live projects — including a restaurant management platform
                (Burger House) and an education platform (Conteschool) —
                focusing on real-time communication, API reliability, and
                backend performance. I specialize in designing RESTful APIs,
                WebSocket gateways, and authentication systems (JWT & OAuth2)
                that form the backbone of modern web and mobile apps. My
                approach prioritizes clean architecture, security best
                practices, and long-term maintainability.
              </p>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center gap-y-2 gap-x-6 mb-6 w-full text-sm sm:text-base px-2 font-bold">
              <div className="flex flex-col space-y-1.5">
                <div className="flex items-center gap-x-2">
                  <AiOutlineMobile className="w-5 h-5" />
                  <span>017661194926</span>
                </div>
                <div className="flex items-center gap-x-2">
                  <FaRegEnvelope className="w-5 h-5" />
                  <span>kiarash.fayyaz72@gmail.com</span>
                </div>
              </div>
              <div className="flex flex-col space-y-1.5">
                <div className="flex items-center gap-x-2">
                  <BsPerson className="w-5 h-5" />
                  <span>Amir Mohamad Fayaz</span>
                </div>
                <div className="flex items-center gap-x-2">
                  <IoLocationOutline className="w-5 h-5" />
                  <span>Niederkassel, Germany</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b w-[95%] border-0.5 mx-auto opacity-15 border-dark-grayish-blue dark:border-neutral-200"></div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-y-6 sm:gap-x-6 mt-10 w-full px-2 max-w-full">
            <div className="flex flex-col sm:items-center justify-center w-full">
              <div className="flex items-center justify-start w-full">
                <span className="text-4xl sm:text-5xl mr-3 textStroke bg-clip-text font-extrabold">
                  3+
                </span>
                <div className="flex flex-col font-bold text-base sm:text-lg">
                  <span>Years</span>
                  <span>experience...</span>
                </div>
              </div>
              <p className="mt-4 font-light text-sm sm:text-base">
                Designing and developing secure, high-performance backend
                systems, RESTful APIs, and WebSocket services that power modern
                web applications.
              </p>
            </div>
            <div className="flex flex-col sm:items-center justify-center w-full">
              <div className="flex items-center justify-start w-full">
                <span className="text-4xl sm:text-5xl mr-3 textStroke bg-clip-text font-extrabold">
                  4+
                </span>
                <div className="flex flex-col font-bold text-base sm:text-lg">
                  <span>Projects</span>
                  <span>developed...</span>
                </div>
              </div>
              <p className="mt-4 font-light text-sm sm:text-base">
                With over three years of experience in back end development,
                I&apos;ve gained the skills and insight to bring your project to
                life with efficiency and quality.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full">
        <div className="mt-10 w-full bg-gray-300 dark:bg-gray-900 rounded-md p-4">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <SiSkillshare className="w-14 h-14 sm:w-16 sm:h-16 shrink-0" />
            <div className="flex flex-col sm:flex-row sm:flex-wrap w-full gap-y-6 text-sm sm:text-base">
              {/* Core Technologies */}
              <div className="space-y-2 sm:w-1/2 px-3">
                <p className="font-bold">Core Technologies</p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>JavaScript / TypeScript</li>
                  <li>Node.js / Express.js / NestJS</li>
                  <li>RESTful API Design & WebSocket Integration</li>
                </ul>
              </div>
              {/* DataBases & ORMs */}
              <div className="space-y-2 sm:w-1/2 px-3">
                <p className="font-bold">Databases & ORMs</p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>MongoDB / Mongoose</li>
                  <li>SQLite / PostgreSQL / TypeORM</li>
                </ul>
              </div>
              {/* Authentication & Security */}
              <div className="space-y-2 sm:w-1/2 px-3">
                <p className="font-bold">Authentication & Security</p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>JWT / OAuth2 / Google Login</li>
                  <li>Passport.js / bcrypt / Helmet / CORS / Rate Limiting</li>
                </ul>
              </div>
              {/* Architecture & Performance */}
              <div className="space-y-2 sm:w-1/2 px-3">
                <p className="font-bold">Architecture & Performance</p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>Scalable API Architecture / Modular Design</li>
                  <li>Validation Pipes / Error Handling / Caching (Redis)</li>
                  <li>Queues (BullMQ) / Pagination / Filtering</li>
                  <li>Real-time Communication with Socket.IO / WebSocket</li>
                </ul>
              </div>
              {/* DevOps & Tooling */}
              <div className="space-y-2 sm:w-1/2 px-3">
                <p className="font-bold">DevOps & Tooling</p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>Docker / docker-compose</li>
                  <li>Git & GitHub (CI/CD workflows)</li>
                  <li>Railway • Render • Vercel Deployment</li>
                  <li>Pino Logger / ESLint / Prettier / Husky</li>
                </ul>
              </div>

              {/* Testing & Debugging */}
              <div className="space-y-2 sm:w-1/2 px-3">
                <p className="font-bold">Testing & Debugging</p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>Postman (HTTP + WebSocket)</li>
                  <li>Jest / Supertest</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
