import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Container, Card } from 'react-bootstrap';
import './index.css'; // Import the CSS file

function App() {
  return (
    <>
      <div className="App">
        <Navbar className="custom-navbar" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
          </Container>
        </Navbar>

        <Container>
          <h1 className="custom-heading">Welcome to My React App</h1>
          <div className="card-container">
            <Card className="custom-card">
              <Card.Body>
                <Card.Title>Card 1</Card.Title>
                <Card.Text>This is the content of Card 1.</Card.Text>
              </Card.Body>
            </Card>

            <Card className="custom-card">
              <Card.Body>
                <Card.Title>Card 2</Card.Title>
                <Card.Text>This is the content of Card 2.</Card.Text>
              </Card.Body>
            </Card>

            <Card className="custom-card">
              <Card.Body>
                <Card.Title>Card 3</Card.Title>
                <Card.Text>This is the content of Card 3.</Card.Text>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>
    </>
  );
}

export default App;