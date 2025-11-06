import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import illustration from "../assets/Group 27.png"; 

const HeroSection = () => {
  return (
    <section
      className="hero-section"
      style={{
        backgroundColor: "#F8F4FC",
        paddingTop: "5rem", 
        paddingBottom: "3rem",
      }}
    >
      <Container>
        <Row className="align-items-center g-4">
          <Col lg={7} md={12} className="text-start">
            <h2 className="fw-bold mb-3">
              Explore your{" "}
              <span style={{ color: "#008BD2" }}>hobby</span> or{" "}
              <span style={{ color: "#A05CC5" }}>passion</span>
            </h2>

            <p className="text-secondary mb-3">
              Sign-in to interact with a community of fellow hobbyists and an
              eco-system of experts, teachers, suppliers, classes, workshops, and
              places to practice, participate or perform.
            </p>

            <p className="text-secondary mb-4">
              If you are an expert or a seller, you can Add your Listing and
              promote yourself, your students, products, services, or events.
            </p>

            <div className="text-center mt-4">
              <img
                src={illustration}
                alt="Hobby community"
                className="img-fluid"
                style={{
                  maxHeight: "280px",
                  objectFit: "contain",
                }}
                onError={(e) => {
                  e.target.style.display = "none"; 
                }}/>
            </div>
          </Col>
          <Col lg={5} md={12}>
            <div
              className="p-4 rounded-4 shadow-sm"
              style={{
                backgroundColor: "#F4ECFB",
                maxWidth: "420px",
                margin: "0 auto",
              }} >
              <div className="d-flex justify-content-center mb-3">
                <h6 className="fw-bold me-3 text-muted">Sign In</h6>
                <h6 className="fw-bold" style={{ color: "#A05CC5" }}>
                  Join In
                </h6>
              </div>

              <Button
                variant="light"
                className="w-100 mb-2 border rounded-pill text-dark text-start px-4">
                <i className="bi bi-google me-2"></i> Continue with Google
              </Button>

              <Button
                variant="light"
                className="w-100 mb-3 border rounded-pill text-dark text-start px-4" >
                <i className="bi bi-facebook me-2"></i> Continue with Facebook
              </Button>

              <p className="text-center text-muted small mb-3">Or connect with</p>

              <input
                type="email"
                className="form-control mb-2 rounded-pill"
                placeholder="Email"/>
              <input
                type="password"
                className="form-control mb-3 rounded-pill"
                placeholder="Password"/>

              <Button
                variant="primary"
                className="w-100 rounded-pill fw-semibold"
                style={{ backgroundColor: "#7B61FF", border: "none" }}>
                Agree and Continue
              </Button>

              <p className="text-center small text-muted mt-3 mb-0">
                By continuing, you agree to our{" "}
                <a href="#" style={{ color: "#7B61FF" }}>
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" style={{ color: "#7B61FF" }}>
                  Privacy Policy
                </a>.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;









