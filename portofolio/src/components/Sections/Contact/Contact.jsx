import emailjs from "@emailjs/browser";
import { Container, Form, Button } from "react-bootstrap";

export default function Contact() {
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      e.target,
      "YOUR_PUBLIC_KEY"
    );

    alert("Message sent!");
    e.target.reset();
  };

  return (
    <section id="contact">
      <Container>
        <h2 className="text-center mb-4" data-aos="fade-up">Contact</h2>

        <Form onSubmit={sendEmail} data-aos="fade-up">
          <Form.Control name="name" placeholder="Name" className="mb-3" required />
          <Form.Control name="email" placeholder="Email" className="mb-3" required />
          <Form.Control as="textarea" name="message" rows={4} placeholder="Message" />
          <Button type="submit" className="mt-3">Send</Button>
        </Form>
      </Container>
    </section>
  );
}
