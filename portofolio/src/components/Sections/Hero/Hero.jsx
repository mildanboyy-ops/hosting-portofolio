import { Container } from "react-bootstrap";

export default function Hero() {
  return (
    <section
      id="home"
      className="vh-100 d-flex align-items-center text-white"
      style={{
        background:
          "linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url(https://images.unsplash.com/photo-1492724441997-5dc865305da7)",
        backgroundSize: "cover",
      }}
    >
      <Container className="text-center" data-aos="fade-up">
        <h1 className="display-3 fw-bold">Hi, I'm Mildan</h1>
        <p className="lead">Fullstack Developer</p>
      </Container>
    </section>
  );
}
