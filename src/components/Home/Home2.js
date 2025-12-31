import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple">INTRODUCE</span> MYSELF
            </h1>

            <p className="home-about-body">
              I am an <b className="purple">MCA student</b> with a strong interest
              in building real-world software solutions and scalable applications.
              <br />
              <br />
              I enjoy working with core programming languages like
              <i>
                <b className="purple">
                  {" "}
                  C, C++, Java, JavaScript
                </b>
              </i>{" "}
              and have hands-on experience with modern development tools.
              <br />
              <br />
              My primary interests include developing
              <i>
                <b className="purple">
                  {" "}
                  Full Stack Web Applications
                </b>
              </i>{" "}
              and
              <i>
                <b className="purple"> Mobile Applications</b>
              </i>{" "}
              using industry-relevant technologies.
              <br />
              <br />
              I have built multiple projects using
              <b className="purple"> React.js, Node.js, Express.js, MongoDB</b>,
              and I also develop cross-platform mobile apps using
              <b className="purple"> Flutter & Firebase</b>.
              <br />
              <br />
              I am passionate about learning new technologies, writing clean
              code, and continuously improving my problem-solving skills.
            </p>
          </Col>

          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="Abhijeet Jadhav Avatar" />
            </Tilt>
          </Col>
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect</span> with me
            </p>

            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/abhijeet1681/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/abhijeet-jadhav-30b625211/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
