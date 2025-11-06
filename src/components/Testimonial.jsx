import React from "react";
import { Container, Card, Image } from "react-bootstrap";
import audioTrack from "../assets/Audio Track.png";
import profilePic from "../assets/Group 108.png";

const Testimonial = () => {
  return (
    <section className="testimonials-section">
      <Container>
        <Card className="testimonial-card shadow-sm border-0 mx-auto">
          <Card.Body>
            {/* Heading */}
            <h5 className="fw-bold mb-3">
              <i className="bi bi-chat-quote-fill me-2 text-primary"></i>
              Testimonials
            </h5>

            {/* Text */}
            <p className="testimonial-text">
              In a fast growing and ever changing city like Bangalore, it sometimes becomes very difficult
              to find or connect with like-minded people. Websites like hobbycue.com is a great service
              which helps me get in touch with, communicate, connect, and exchange ideas with other dancers.
              It also provides the extra benefit of finding products and services that I can avail, which I
              can be assured is going to be of great quality as it comes recommended by people of the hobbycue
              community. To have discussions, to get visibility, and to be able to safely explore various
              hobbies and activities in my city all under one roof, is an excellent idea and I highly recommend it.
            </p>

            {/* Audio + Profile Row */}
            <div className="testimonial-flex">
              {/* Audio Bar */}
              <div className="audio-bar">
                <img src={audioTrack} alt="Audio Track" className="audio-track" />
                <Image
                  src={profilePic}
                  alt="Profile Small"
                  roundedCircle
                  className="audio-profile"
                />
              </div>

              {/* Profile Section */}
              <div className="profile-info">
                <Image
                  src={profilePic}
                  alt="Shubha Nagarajan"
                  roundedCircle
                  className="profile-big"
                />
                <div>
                  <h6 className="profile-name">Shubha Nagarajan</h6>
                  <p className="profile-role">Classical Dancer</p>
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
};

export default Testimonial;































