import React from "react";
import { ListGroup } from "react-bootstrap";
import "./Sidebar.css"; // Import the CSS file

const Sidebar = ({ events, onSelectEvent }) => {
  return (
    <div>
      <h5 className="mt-3 ml-2">Pending Approvals</h5>
      <ListGroup className="sidebar">
        {events.map((event) => (
          <ListGroup.Item
            action
            key={event.id}
            onClick={() => onSelectEvent(event.id)}
          >
            {event.name}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};

export default Sidebar;
