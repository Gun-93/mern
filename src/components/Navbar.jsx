import React from "react";
import { Navbar, Nav, Container, Form, FormControl, Button, NavDropdown } from "react-bootstrap";
import { Search, Bell, Cart, PersonCircle } from "react-bootstrap-icons";
import logo from "../assets/image.png"; 

function NavigationBar() {
  return (
    <Navbar expand="lg" bg="light" className="py-3 shadow-sm">
      <Container>
        <Navbar.Brand href="#" className="d-flex align-items-center">
          <img
            src={logo}
            alt="Hobbycue Logo"
            height="45"
            className="me-2"
            style={{ objectFit: "contain" }}
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Form className="d-flex ms-auto my-2 my-lg-0 me-3 w-50">
            <FormControl
              type="search"
              placeholder="Search here..."
              className="me-2 rounded-pill"
              aria-label="Search"
            />
            <Button variant="outline-secondary" className="rounded-circle">
              <Search size={18} />
            </Button>
          </Form>

          <Nav className="ms-auto align-items-center">
            <NavDropdown title="Explore" id="explore-dropdown" className="me-3">
              <NavDropdown.Item>People - Community</NavDropdown.Item>
              <NavDropdown.Item>Places - Venues</NavDropdown.Item>
              <NavDropdown.Item>Programs - Events</NavDropdown.Item>
              <NavDropdown.Item>Products - Store</NavDropdown.Item>
              <NavDropdown.Item>Blogs</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Hobbies" id="hobbies-dropdown" className="me-3">
              <NavDropdown.Item>Music</NavDropdown.Item>
              <NavDropdown.Item>Dance</NavDropdown.Item>
              <NavDropdown.Item>Art</NavDropdown.Item>
              <NavDropdown.Item>Sports</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="#" className="me-2">
              <Bell size={20} />
            </Nav.Link>
            <Nav.Link href="#" className="me-2">
              <Cart size={20} />
            </Nav.Link>

            <Button
              variant="outline-primary"
              className="rounded-pill px-3 d-flex align-items-center"
            >
              <PersonCircle size={18} className="me-2" />
              Sign In
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;




