import CustomNavlink from "./CustomNavlink";
import { AiOutlineGithub, AiOutlineMobile } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa6";
import { TbMenuDeep } from "react-icons/tb";
import DarkModeToggle from "./ThemeMode";
import { useState, useEffect } from "react";
import useOutsideClick from "./useOutsideClick";
import { Link } from "react-router-dom";
import { BiLogoGmail } from "react-icons/bi";

function Sidebar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sidebarRef = useOutsideClick(() => {
    if (isOpen && window.innerWidth < 1024) {
      setIsOpen(false);
    }
  });

  const handleNavLinkClick = () => {
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  const socialLinks = [
    {
      icon: <AiOutlineGithub className="text-xl" />,
      label: "Github",
      to: "https://github.com/kiarash-f",
    },
    {
      icon: <FaLinkedinIn className="text-xl" />,
      label: "Linkedin",
      to: "https://www.linkedin.com/in/amirmfayaz",
    },
    {
      icon: <BiLogoGmail className="text-xl" />,
      label: "Gmail",
      to: "mailto:kiarash.fayyaz72@gmail.com",
    },
    {
      icon: <AiOutlineMobile className="text-xl" />,
      label: "Mobile",
      to: "tel:+17661194926",
    },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden flex items-center justify-end fixed top-2 z-50 w-full">
        <div className="mr-5 bg-gray-300 rounded-xl p-2">
          <button
            className="p-1 bg-gray-950 text-platinum rounded cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            <TbMenuDeep className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`w-[284px] min-[430px]:w-[325px] flex fixed top-0 bottom-0 lg:left-0 z-40 h-screen bg-ghost-white dark:bg-eerie-black flex-col transition-all duration-300 ease-in-out text-lg font-winky border-r border-cadet-gray dark:border-dark-grayish-blue ${
          isOpen ? "translate-x-0 left-0" : "-translate-x-full -left-96"
        }`}
        ref={sidebarRef}
      >
        <div className="pt-10 text-2xl lg:text-3xl items-center justify-center w-full flex">
          <CustomNavlink to="#home">Kiarash&apos;s Portfolio</CustomNavlink>
        </div>
        <DarkModeToggle />
        <ul className="flex-1/2 pl-3 font-semibold uppercase mt-28">
          <li>
            <CustomNavlink
              to="#home"
              activeSection={activeSection}
              onClose={handleNavLinkClick}
            >
              Home
            </CustomNavlink>
          </li>
          <li>
            <CustomNavlink
              to="#about"
              activeSection={activeSection}
              onClose={handleNavLinkClick}
            >
              About
            </CustomNavlink>
          </li>
          <li>
            <CustomNavlink
              to="#services"
              activeSection={activeSection}
              onClose={handleNavLinkClick}
            >
              Services
            </CustomNavlink>
          </li>
          <li>
            <CustomNavlink
              to="#portfolio"
              activeSection={activeSection}
              onClose={handleNavLinkClick}
            >
              Portfolio
            </CustomNavlink>
          </li>
          <li>
            <CustomNavlink
              to="#contact"
              activeSection={activeSection}
              onClose={handleNavLinkClick}
            >
              Contact
            </CustomNavlink>
          </li>
        </ul>
        <div className="ml-5"></div>
        <div className="flex items-center justify-center py-4 w-full">
          <div className="flex space-x-4 bg-transparent border border-r-0 dark:border-dark-grayish-blue border-cadet-gray rounded-l-full p-2 w-full">
            {socialLinks.map((link, index) => (
              <Link
                key={index}
                className="group contact-link"
                to={link.to}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.icon}
                <span className="absolute left-10 font-bold opacity-0 group-hover:opacity-100 transition-opacity text-sm duration-300 hover:pr-1">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
