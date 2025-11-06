import React from "react";
import { Container, Button, Image } from "react-bootstrap";
import groupIllustration from "../assets/Group 99.png";

function GetStartedSection() {
  return (
    <section
      className="get-started-section py-5"
      style={{
        backgroundColor: "#f9fbff",
        position: "relative",
      }}
    >
      <Container>
        <div className="text-start mb-5">
          <h2
            className="fw-semibold mb-3"
            style={{
              fontSize: "2rem",
              color: "#2c2c2c",
            }}>
            Your <span className="text-primary">Hobby</span>, Your{" "}
            <span style={{ color: "#0dcaf0" }}>Community</span>...
          </h2>

          <Button
            variant="primary"
            style={{
              backgroundColor: "#8a5adf",
              border: "none",
              borderRadius: "8px",
              padding: "10px 25px",
              fontWeight: "500",
            }}>
            Get started
          </Button>
        </div>

        <div className="d-flex justify-content-center mt-4">
          <Image
            src={groupIllustration}
            alt="Hobby Community Illustration"
            fluid
            style={{
              maxWidth: "100%",
              height: "auto",
              objectFit: "contain",
            }}/>
        </div>

        <Button
          variant="light"
          className="position-absolute shadow-sm"
          style={{
            right: "25px",
            bottom: "25px",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <i className="bi bi-arrow-up"></i>
        </Button>
      </Container>
    </section>
  );
}

export default GetStartedSection;

