import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavbarHome() {
    return (
        <div className='containerNavbar'>
            <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/">Home</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/propertyCatalog">Catalogo completo</Nav.Link>
                        <Nav.Link href="#link">Conocenos</Nav.Link>
                        <NavDropdown title="Nuestros servicios" id="basic-nav-dropdown">
                            <NavDropdown.Item href="/propertyCatalog?mode=sale">Venta de inmuebles</NavDropdown.Item>
                            <NavDropdown.Item href="/propertyCatalog?mode=rent">
                                Alquiler temporario
                            </NavDropdown.Item>
                            <NavDropdown.Item href="/about">Ofrece tu propiedad!</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#action/3.4">
                                Inicia sesion
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
        </div>
    );
};

export default NavbarHome;