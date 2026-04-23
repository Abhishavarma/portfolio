import React, { useEffect, useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];

      let current = "home";

      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            current = id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);

    // run once on load
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <div className="logo">abhisha@ai:~$ building_future</div>

      <ul>
        <li
          className={active === "home" ? "active" : ""}
          onClick={() => scrollTo("home")}
        >
          Home
        </li>

        <li
          className={active === "about" ? "active" : ""}
          onClick={() => scrollTo("about")}
        >
          About
        </li>

        <li
          className={active === "skills" ? "active" : ""}
          onClick={() => scrollTo("skills")}
        >
          Skills
        </li>

        <li
          className={active === "projects" ? "active" : ""}
          onClick={() => scrollTo("projects")}
        >
          Projects
        </li>

        <li
          className={active === "contact" ? "active" : ""}
          onClick={() => scrollTo("contact")}
        >
          Contact
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;