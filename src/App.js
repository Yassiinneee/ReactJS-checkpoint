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
                <Card.Title>Discover Our Features</Card.Title>
                <Card.Text>Explore a wide range of features designed to make your experience seamless.</Card.Text>
                    <a href="#!" className="btn-custom">Discover</a>

              </Card.Body>
            </Card>

            <Card className="custom-card">
              <Card.Body>
                <Card.Title>Easy to Use</Card.Title>
                <Card.Text>Our platform is built with simplicity in mind.
                  Whether you're a beginner or an expert, you'll find everything easy to navigate and use.
</Card.Text>
              </Card.Body>
            </Card>

            <Card className="custom-card">
              <Card.Body>
                <Card.Title>Get Started Today</Card.Title>
                <Card.Text>Ready to dive in? Sign up now and start enjoying the benefits of our platform.</Card.Text>
                    <a href="#!" className="btn-custom">Sign Up</a>

              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>
    </>
  );
}

export default App;