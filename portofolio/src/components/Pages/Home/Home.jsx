import { Container, Button } from "react-bootstrap";

export default function Home() {
  return (
    <section
      id="home"
      className="hero-section d-flex align-items-center text-white"
    >
      <Container>
        <h1 className="display-3 fw-bold">Hi, I'm Mildan</h1>
        <p className="lead mb-4">Fullstack Developer</p>

        <Button variant="light" size="lg" href="#projects">
          View Projects
        </Button>
      </Container>
    </section>
  );
}
