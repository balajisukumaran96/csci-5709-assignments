import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import NavigationBar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import EventDetails from "./components/EventDetails";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css"; // Import the CSS file

function App() {
  const [events, setEvents] = useState([]);
  const [selectedEventIndex, setSelectedEventIndex] = useState(null);

  useEffect(() => {
    fetch("/events.json")
      .then((response) => response.json())
      .then((data) => setEvents(data.events));
  }, []);

  const handleSelectEvent = (eventId) => {
    const index = events.findIndex((event) => event.id === eventId);
    setSelectedEventIndex(index);
  };

  const handleNavigate = (direction) => {
    if (direction === "prev" && selectedEventIndex > 0) {
      setSelectedEventIndex(selectedEventIndex - 1);
    } else if (direction === "next" && selectedEventIndex < events.length - 1) {
      setSelectedEventIndex(selectedEventIndex + 1);
    }
  };

  const selectedEvent = events[selectedEventIndex];

  return (
    <div>
      <NavigationBar />
      <Container fluid>
        <Row>
          <Col md={3}>
            <Sidebar events={events} onSelectEvent={handleSelectEvent} />
          </Col>
          <Col md={9}>
            <EventDetails event={selectedEvent} onNavigate={handleNavigate} />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
