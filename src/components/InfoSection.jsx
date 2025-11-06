import React from "react";
import { Container, Card } from "react-bootstrap";

function InfoSection() {
  return (
    <Container className="my-5">
      <Card className="p-4 mb-4 bg-light">
        <h5>Add Your Own</h5>
        <p>You can add your listing and promote your services, products, or events.</p>
      </Card>

      <Card className="p-4 bg-light">
        <h5>Testimonial</h5>
        <p className="text-muted">
          “This platform helped me find amazing hobby groups near me. Highly recommend!”
        </p>
        <small className="text-end d-block">– User Feedback</small>
      </Card>
    </Container>
  );
}

export default InfoSection;
