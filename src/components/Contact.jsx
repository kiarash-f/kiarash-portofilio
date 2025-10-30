import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";
import { FaLinkedinIn } from "react-icons/fa6";
import { AiOutlineGithub, AiOutlineMobile } from "react-icons/ai";
import { BiLogoGmail } from "react-icons/bi";
import { IoBriefcaseSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      delay: 400,
    });
  }, []);

  const socialLinks2 = [
    {
      icon: <AiOutlineGithub className="text-xl" />,
      label: "GitHub",
      to: "https://github.com/kiarash-f",
    },
    {
      icon: <FaLinkedinIn className="text-xl" />,
      label: "LinkedIn",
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

  const CardSection = ({ title, text, icon, links }) => {
    return (
      <div
        className="border border-dark-grayish-blue/30 dark:border-neutral-200/20 
        rounded-2xl p-6 w-full max-w-lg flex flex-col gap-y-4 
        bg-alabaster-white dark:bg-rich-black shadow-sm"
        data-aos="fade-up"
      >
        <div className="flex items-center gap-x-4">
          <div
            className="w-16 h-16 bg-gradient-to-br from-myrtle-green dark:from-indigo-dye 
            to-persian-green dark:to-green-blue rounded-lg flex items-center justify-center 
            text-neutral-200"
          >
            {icon}
          </div>
          <div className="flex flex-col">
            <h1 className="font-bold text-lg">{title}</h1>
            <p className="opacity-75 text-sm">{text}</p>
          </div>
        </div>

        <div className="flex items-center justify-center py-4 w-full">
          <div className="flex items-center justify-center sm:justify-start space-x-4 bg-transparent p-2 w-full">
            {links.map((link, index) => (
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
    );
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Top section */}
      <div
        className="pt-[50px] w-full max-w-[100vw] px-3  flex flex-col items-start sm:px-5 overflow-x-hidden"
        data-aos="fade-down"
      >
        <div className="flex flex-col gap-y-2 font-bold mb-8">
          <p className="italic text-sm sm:text-lg">Contact</p>
          <p className="uppercase text-2xl sm:text-3xl lg:text-5xl">
            Get in Touch
          </p>
        </div>

        {/* Card Section Centered */}
        <div className="flex items-center justify-center w-full mt-5">
          <CardSection
            title="Collaborate with me"
            text="Got ideas? I've got the skills. Let's team up."
            icon={<IoBriefcaseSharp className="w-6 h-6" />}
            links={socialLinks2}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="text-sm sm:text-base flex items-center justify-center py-6 opacity-80">
        <p>&copy; 2025 Amir Mohamad Fayaz. All rights reserved.</p>
      </div>
    </div>
  );
}

export default Contact;
