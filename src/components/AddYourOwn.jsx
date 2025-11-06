import React from "react";
import { Container, Card, Button } from "react-bootstrap";

function AddYourOwn() {
  return (
    <section style={{ backgroundColor: "#E8F4FD" }}> 
      <Container className="py-5">
        <Card className="p-4 shadow-sm border-0">
          <Card.Body>
            <h5 className="fw-bold mb-2">
              <i className="bi bi-plus-circle text-primary me-2"></i> Add your own
            </h5>
            <p className="text-muted mb-3">
              Are you a teacher or expert? Do you sell or rent out equipment, venue, or event tickets? 
              Or, you know someone who should be on hobbycue? Go ahead and add your own page.
            </p>
            <Button variant="outline-primary" size="sm">
              Add new
            </Button>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
}

export default AddYourOwn;

