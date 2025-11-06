import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

function Footer() {
  return (
    <footer className="footer-section bg-white pt-5 border-top">
      <Container className="px-4 px-md-5">
        <Row className="gy-4">
          {/* Column 1 */}
          <Col md={3} sm={6}>
            <h6 className="fw-bold mb-3">Hobbycue</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">About Us</a></li>
              <li><a href="#" className="footer-link">Our Services</a></li>
              <li><a href="#" className="footer-link">Work with Us</a></li>
              <li><a href="#" className="footer-link">FAQ</a></li>
              <li><a href="#" className="footer-link">Contact Us</a></li>
            </ul>
          </Col>

          {/* Column 2 */}
          <Col md={3} sm={6}>
            <h6 className="fw-bold mb-3">How Do I</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Sign Up</a></li>
              <li><a href="#" className="footer-link">Add a Listing</a></li>
              <li><a href="#" className="footer-link">Claim Listing</a></li>
              <li><a href="#" className="footer-link">Post a Query</a></li>
              <li><a href="#" className="footer-link">Add a Blog Post</a></li>
              <li><a href="#" className="footer-link">Other Queries</a></li>
            </ul>
          </Col>

          {/* Column 3 */}
          <Col md={3} sm={6}>
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Listings</a></li>
              <li><a href="#" className="footer-link">Blog Posts</a></li>
              <li><a href="#" className="footer-link">Shop / Store</a></li>
              <li><a href="#" className="footer-link">Community</a></li>
            </ul>
          </Col>

          {/* Column 4 */}
          <Col md={3} sm={6}>
            <h6 className="fw-bold mb-3">Social Media</h6>
            <div className="d-flex align-items-center mb-3 flex-wrap">
              <a href="#" className="footer-social"><i className="bi bi-facebook"></i></a>
              <a href="#" className="footer-social"><i className="bi bi-twitter"></i></a>
              <a href="#" className="footer-social"><i className="bi bi-instagram"></i></a>
              <a href="#" className="footer-social"><i className="bi bi-youtube"></i></a>
              <a href="#" className="footer-social"><i className="bi bi-pinterest"></i></a>
              <a href="#" className="footer-social"><i className="bi bi-telegram"></i></a>
              <a href="#" className="footer-social"><i className="bi bi-envelope"></i></a>
            </div>

            <h6 className="fw-bold mb-2">Invite Friends</h6>
            <Form className="d-flex">
              <Form.Control
                type="email"
                placeholder="Email ID"
                className="me-2 shadow-sm" />
              <Button
                variant="primary"
                style={{
                  backgroundColor: "#8a5adf",
                  border: "none",
                }}>
                Invite
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>

      <div className="footer-bottom text-center py-3 mt-4">
        © Purple Cues Private Limited
      </div>
    </footer>
  );
}

export default Footer;



