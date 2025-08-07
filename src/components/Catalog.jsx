import Nav from 'react-bootstrap/Nav';

function Catalog() {
    return (
        <>
            <div>
                <Nav fill variant="tabs" defaultActiveKey="/propertyCatalog/houses">
                    <Nav.Item>
                        <Nav.Link eventKey="houses">Casas</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="departments">Departamentos</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="countryHouses">Quintas</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="commercial">
                            Comerciales
                        </Nav.Link>
                    </Nav.Item>
                </Nav>
            </div>
        </>
    )
};

export default Catalog;