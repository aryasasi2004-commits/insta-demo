import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { FaHome } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaRegPlusSquare } from "react-icons/fa";
import { IoPersonCircleOutline } from "react-icons/io5";

    
    export default function pageNav ()
    
    {
    return(
      <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home"><FaHome /></Nav.Link>
            <Nav.Link href="#link"><FaSearch /></Nav.Link>
            <Nav.Link href="#link"><FaRegPlusSquare /></Nav.Link>
            <Nav.Link href="#link"><IoPersonCircleOutline /></Nav.Link>
            </Nav>
            </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

        