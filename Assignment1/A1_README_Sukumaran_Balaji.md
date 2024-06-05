# Assignment 1

- _Date Created_: 04 June 2024
- _Last Modification Date_: 04 June 2024
- _Assignment URL_: <https://assignment1-balaji.netlify.app/>
- _Git URL_: <https://git.cs.dal.ca/sukumaran/csci-5709-assignments/-/tree/main/Assignment1?ref_type=heads>

## Authors

- [Balaji Sukumaran](bl664064@dal.ca)

## Deployment

Deployment of the Assignment 1 is done using Netlify.

Github Repo Link (Private-Repository): https://github.com/balajisukumaran/CSCI-5709-Assignments/tree/main/Assignment1

Netlify Deployed Link: https://assignment1-balaji.netlify.app/
Netlify is used for hosting of the React app.

## Built With

- [React](https://react.dev) - The Library Used

  - React is a JavaScript library for building user interfaces. It allows you to create reusable UI components and efficiently update and render them based on changes in your application's state.

- [Npm](https://www.npmjs.com/) - Dependency Management
  - npm is the Node Package Manager used for managing dependencies in the project. It allows you to install, share, and distribute code packages and manage project dependencies effortlessly.

## Task 1 - View Event Details

- The prototype is supposed to show ONLY the view and navigation of event details task of the system hence all the buttons except the event buttons and "<", ">" remains inactive.

## Sources Used

### /components/Navbar.js

Lines 6 - 20

```
<Navbar bg="light" expand="lg">
      <Navbar.Brand href="#home">Event Aura</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse
        id="basic-navbar-nav"
        style={{ textAlign: "right", width: "100%", justifyContent: "right" }}
      >
        <Nav className="ml-auto">
          <Nav.Link href="#dashboard">Dashboard</Nav.Link>
          <Nav.Link href="#approvals">Approvals</Nav.Link>
          <Nav.Link href="#profile">Profile</Nav.Link>
          <Nav.Link href="#logout">Logout</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
```

The code above was created by adapting the code in [Navbars | React Bootstarp](https://react-bootstrap.netlify.app/docs/components/navbar/) as shown below:

```
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function BasicExample() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Link</Nav.Link>
            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;

```

### /components/EventDetails.js

Lines 11 - 88

```
      <Row>
        <Col>
          <h5 className="mt-3">{event.name}</h5>
        </Col>
      </Row>
      <Row className="mt-3">
        <Col md={6}>
          <Form>
            <Form.Group controlId="formDescription">
              <Row className="mt-2">
                <Col md={2}>
                  <Form.Label>Description</Form.Label>
                </Col>
                <Col md={4} style={{ width: "70%" }}>
                  <Form.Control
                    type="text"
                    value={event.description}
                    readOnly
                  />
                </Col>
              </Row>
            </Form.Group>
            <Form.Group controlId="formVenue">
              <Row className="mt-2">
                <Col md={2}>
                  <Form.Label>Venue</Form.Label>
                </Col>
                <Col md={4} style={{ width: "70%" }}>
                  <Form.Control type="text" value={event.venue} readOnly />
                </Col>
              </Row>
            </Form.Group>
            <Form.Group controlId="formDateTime">
              <Row className="mt-2">
                <Col md={2}>
                  <Form.Label>Date & Time</Form.Label>
                </Col>
                <Col md={4} style={{ width: "70%" }}>
                  <Form.Control type="text" value={event.dateTime} readOnly />
                </Col>
              </Row>
            </Form.Group>
          </Form>
        </Col>
        <Col
          md={6}
          className="d-flex justify-content-center align-items-center"
        >
          <Image style={{ width: "500px" }} src={event.image} fluid />
        </Col>
      </Row>
      <Row className="mt-3">
        <Col>
          <Button
            variant="light"
            onClick={() => onNavigate("prev")}
            className="mr-2"
            style={{ marginRight: 5 }}
          >
            &lt;
          </Button>
          <Button
            variant="light"
            style={{ marginRight: 5 }}
            onClick={() => onNavigate("next")}
          >
            &gt;
          </Button>
        </Col>
        <Col className="text-right" style={{ textAlign: "right" }}>
          <Button variant="primary" className="mr-2" style={{ marginRight: 5 }}>
            Approve
          </Button>
          <Button variant="danger" className="ml-2" style={{ marginRight: 5 }}>
            Reject
          </Button>
        </Col>
      </Row>
```

- The code in [Grid System | Bootstrap](https://getbootstrap.com/docs/4.0/layout/grid/) was used as a reference to align the event details in HTML table like layout but responsive to all devices.

## Acknowledgments

[1] “Grid system,” getbootstrap.com. [Online]. Available: https://getbootstrap.com/docs/4.0/layout/grid/. [Accessed: 04-June-2024].

[2] “Getting started,” Create-react-app.dev. [Online]. Available: https://create-react-app.dev/docs/getting-started. [Accessed: 04-June-2024].

[3] “Create react app,” Create-react-app.dev. [Online]. Available: https://create-react-app.dev/. [Accessed: 04-June-2024].

[4] "React Bootstarp" React-bootstrap.app. [Online]. Available: https://react-bootstrap.netlify.app/. [Accessed: 04-June-2024].

[5] “Node.Js — download,” Nodejs.org. [Online]. Available: https://nodejs.org/en/download. [Accessed: 04-June-2024].

[6] “React,” React.dev. [Online]. Available: https://react.dev/. [Accessed: 04-June-2024].

[7] “Netlify app,” Netlify.com. [Online]. Available: https://app.netlify.com/. [Accessed: 04-June-2024].

[8] "party, holidays, celebration, nightlife and people," shutterstock.com. [Online]. Available: https://www.shutterstock.com/image-photo/party-holidays-celebration-nightlife-people-concept-301080389. [Accessed: 04-June-2024].

[9] "Young friends sitting at dining table in back yard during weekend garden party," shutterstock.com. [Online]. Available: https://www.shutterstock.com/image-photo/young-friends-sitting-dining-table-back-2467723789. [Accessed: 04-June-2024].
