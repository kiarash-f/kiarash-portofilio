import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Contact from "./Contact";

function Dashboard() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        let visibleSection = "";
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSection = entry.target.id;
          }
        });
        if (visibleSection) setActiveSection(visibleSection);
      },
      {
        root: null,
        threshold: 0.5,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex text-black-currant dark:text-neutral-200">
      <Sidebar activeSection={activeSection} />
      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollBehavior: "smooth" }}
      >
        <div className="container max-w-screen 2xl:max-w-screen-2xl mx-auto flex flex-col lg:pl-[325px] bg-linear-90 from-50% to-timber-wolf from-alabaster-white dark:from-black-currant to-100% dark:to-rich-black transition-colors duration-300 font-inter">
          <section id="home" className="">
            <Home />
          </section>
          <section id="about" className="">
            <About />
          </section>
          <section id="services" className="">
            <Services />
          </section>
          <section id="portfolio" className="">
            <Portfolio />
          </section>
          <section id="contact" className="">
            <Contact />
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
