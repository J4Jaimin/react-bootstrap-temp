import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import { Container, Card, Row, Col, Button } from 'react-bootstrap'
import { blog } from './posts.js'

function App() {

  const email = "jaimin@gmail.com";
  const phone = "1234567890";

  return (
    <>
      <div>
        <Header email={email} phone={phone} />

        <Container fluid>
          <Container>
            {/* Unique Bootstrap Cards */}
            <Row className="mt-4 d-flex flex-wrap justify-content-center">
              {
                blog.map((post, index) => (
                  <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
                    <Item post={post} />
                  </Col>
                ))
              }
            </Row>
          </Container>
        </Container>

      </div>
    </>
  )
}

function Item({ post }) {
  return (
    <Card border="success">
      <Card.Body>
        <Card.Title>{post.title || "Healthy Living"}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{post.subtitle || "Wellness & Fitness"}</Card.Subtitle>
        <Card.Text>
          {post.text || "Tips and tricks for a healthier, happier lifestyle."}
        </Card.Text>
        <Button variant="success">Get Started</Button>
      </Card.Body>
    </Card>
  )
}
export default App;