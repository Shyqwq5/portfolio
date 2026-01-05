import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import chatify from "../../Assets/Projects/Resume.svg";
import ParticlesBg from "../Background/ParticlesBg";
import ProjectCard from "./ProjectCards";

function Projects() {
  return (
    <Container fluid className="project-section home-section">
      <ParticlesBg />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Resume Matcher"
              description="An AI-powered agent that analyzes a candidate's resume together with a job description from a careers website, then evaluates their compatibility. Built with React.js, FastAPI, and OpenAI SDK, it provides real-time feedback on key skill matches, missing qualifications, and overall suitability score."
            //ghLink="https://github.com/soumyajit4419/Chatify"
            //demoLink="https://chatify-49.web.app/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
