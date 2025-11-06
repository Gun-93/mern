import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { PeopleFill, GeoAltFill, BoxSeam, CalendarEvent } from "react-bootstrap-icons";

const CardsSection = () => {
  const cards = [
    {
      icon: <PeopleFill size={32} color="#A05CC5" />,
      title: "People",
      text: "Find a teacher, coach, or expert for your hobby interest in your locality. Find a partner, teammate, accompanist, or collaborator.",
      btn: "Connect",
      color: "#A05CC5",
    },
    {
      icon: <GeoAltFill size={32} color="#A0C55C" />,
      title: "Place",
      text: "Find a class, school, studio, shop, or event venue. Book slots at venues that allow hobby activities.",
      btn: "Meet up",
      color: "#A0C55C",
    },
    {
      icon: <BoxSeam size={32} color="#D25C5C" />,
      title: "Product",
      text: "Find equipment or supplies required for your hobby. Buy, rent, or borrow from community stores or shops.",
      btn: "Get it",
      color: "#D25C5C",
    },
    {
      icon: <CalendarEvent size={32} color="#5CA0C5" />,
      title: "Program",
      text: "Find events, meetups, and workshops related to your hobby. Register or buy tickets online.",
      btn: "Attend",
      color: "#5CA0C5",
    },
  ];

  return (
    <section className="py-5 bg-white">
      <Container>
        <Row>
          {cards.map((card, index) => (
            <Col key={index} lg={6} md={12} className="mb-4">
              <Card
                className="shadow-sm h-100 border-0 hover-card"
                style={{ transition: "all 0.3s ease" }}>
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    {card.icon}
                    <h5 className="ms-3 fw-bold mb-0">{card.title}</h5>
                  </div>
                  <Card.Text className="text-secondary">{card.text}</Card.Text>
                  <Button
                    variant="outline-secondary"
                    className="rounded-pill px-4"
                    style={{
                      color: card.color,
                      borderColor: card.color,
                    }} >
                    {card.btn}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default CardsSection;





