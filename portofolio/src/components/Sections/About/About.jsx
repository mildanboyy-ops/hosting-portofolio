import { Container, Row, Col } from "react-bootstrap";
import Skills from "./Skills";
import Experience from "./Experience";

export default function About() {
  return (
    <section id="about" className="py-5">
      <Container>
        <h2 className="text-center mb-5" data-aos="fade-up">
          About Me
        </h2>

        <Row>
          <Col md={6}>
            <Skills />
          </Col>

          <Col md={6}>
            <Experience />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
