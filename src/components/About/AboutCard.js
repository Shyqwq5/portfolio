import React from "react";
import Card from "react-bootstrap/Card";
import { AiOutlineCheckCircle } from "react-icons/ai";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Chenyu Wu</span>.
            <br />
            I am currently living in <span className="purple">London, UK</span>.
            <br />
            I completed a Master of Research in Nanomaterials at <span className="purple">Imperial College London</span>.
            <br />
            <br />
            Three years ago, I wrote my first line of code to automate chemical computations — since then, I’ve fallen in love with coding and programming to make life better.
            <br />
            I’m passionate about building products and exploring cutting-edge technologies. I’m currently applying AI across different business areas while also creating fun side projects.
            <br />
            Beyond coding, I enjoy hiking, rock climbing, mountaineering, bikepacking, and skiing.
          </p>
          <ul>
            <li className="about-activity">
              <AiOutlineCheckCircle /> Hiking / Mountaineering
            </li>
            <li className="about-activity">
              <AiOutlineCheckCircle /> Rock Climbing / Skiing
            </li>
            <li className="about-activity">
              <AiOutlineCheckCircle /> Bikepacking
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Chenyu Wu</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;

