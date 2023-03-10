import React from "react";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';


function Navbars(props){
  if(props.activeNav == "Home"){
    return(
      <div className="navDiv">
        <Navbar className="navBar navBarColor navbar-light b-btm" expand="lg">
        <Container>
        <img className="nav-icon" src="/icons8-boxing-64.png"></img>          
        <Navbar.Brand className="navTitleText white-txt" href="#">
            MMA Math.ai
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse className="nav-dropdown" id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link className="navItemText white-txt navItemActiveText" href="/home">Home</Nav.Link>
              <Nav.Link className="navItemText white-txt" href="/predict">Predict</Nav.Link>
              <Nav.Link className="navItemText white-txt" href="/stats">Stats</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar> 
      </div>     
    );
  }

  if(props.activeNav == "Predict"){
    return(
      <div className="navDiv">
        <Navbar className="navBar navBarColor navbar-light b-btm" expand="lg">
        <Container>
        <img className="nav-icon" src="/icons8-boxing-64.png"></img> 
          <Navbar.Brand className="navTitleText white-txt" href="#">
            MMA Math.ai
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse className="nav-dropdown" id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link className="navItemText white-txt" href="/home">Home</Nav.Link>
              <Nav.Link className="navItemText white-txt navItemActiveText" href="/predict">Predict</Nav.Link>
              <Nav.Link className="navItemText white-txt" href="/stats">Stats</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar> 
      </div>     
    );
  }

  if(props.activeNav == "Stats"){
    return(
      <div className="navDiv">
        <Navbar className="navBar navBarColor navbar-light b-btm" expand="lg">
        <Container>
        <img className="nav-icon" src="/icons8-boxing-64.png"></img> 
          <Navbar.Brand className="navTitleText white-txt" href="#">
            MMA Math.ai
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse className="nav-dropdown" id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link className="navItemText white-txt" href="/home">Home</Nav.Link>
              <Nav.Link className="navItemText white-txt" href="/predict">Predict</Nav.Link>
              <Nav.Link className="navItemText white-txt navItemActiveText" href="/stats">Stats</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar> 
      </div>     
    );
  }

}

export default Navbars;