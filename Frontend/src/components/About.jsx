import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="banner">
          <div className="top">
            <h1 className="heading">ABOUT US</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Pariatur, ipsam!
            </p>
          </div>
          <p className="mid">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum esse
            eum reiciendis rerum expedita aut tenetur, repellendus sequi
            reprehenderit debitis. Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Similique quia provident distinctio maxime porro
            nihil iste voluptate deserunt quo quae?
          </p>
          <Link to={"/"}>
            Explore Menu
            <span>
              <HiOutlineArrowNarrowRight />{" "}
            </span>
          </Link>
        </div>
        <div className="banner">
          <img src="/about.png" alt="About" />
        </div>
      </div>
    </section>
  );
};

export default About;
