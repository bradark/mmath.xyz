import React from "react";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';


function Navbars(props){
    return(
        <Navbar className="navBar navBarColor navbar-light b-btm" expand="lg">
        <Container>
          <Navbar.Brand className="navTitleText white-txt" href="#">
            <img src="https://www.freepnglogos.com/uploads/boxing-gloves-png/boxing-gloves-vikmic-deviantart-31.png" width="100"/>
            MMA Math.ai
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse className="nav-dropdown" id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link className="navItemText white-txt" href="/home">Home</Nav.Link>
              <Nav.Link className="navItemText white-txt" href="/predict">Predict</Nav.Link>
              <Nav.Link className="navItemText white-txt" href="/stats">Stats</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>      
    );
}

export default Navbars;