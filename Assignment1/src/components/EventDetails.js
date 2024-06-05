import React from "react";
import { Button, Form, Image, Row, Col } from "react-bootstrap";

const EventDetails = ({ event, onNavigate }) => {
  if (!event) {
    return <div>Select an event to view details.</div>;
  }

  return (
    <div>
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
    </div>
  );
};

export default EventDetails;
