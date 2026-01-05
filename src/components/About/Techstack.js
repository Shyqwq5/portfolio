import React from "react";
import { Col, Row } from "react-bootstrap";
import { DiJava, DiJavascript1, DiMongodb, DiPython, DiReact } from "react-icons/di";
import {
  SiAmazonaws,
  SiChainlink,
  SiDocker,
  SiFastapi,
  SiMysql,
  SiOpenai,
  SiPostgresql,
} from "react-icons/si";
import { TbPlugConnected, TbUsers } from "react-icons/tb";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <DiPython />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiJavascript1 />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiJava />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiFastapi />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiReact />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiDocker />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiAmazonaws />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiOpenai />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <TbUsers />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <TbPlugConnected />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiChainlink />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiMysql />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiMongodb />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiPostgresql />
      </Col>
    </Row>
  );
}

export default Techstack;
