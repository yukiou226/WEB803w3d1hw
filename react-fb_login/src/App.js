import React, { useState } from 'react';
import FacebookLogin from 'react-facebook-login';
import { Container, Card, Button, Form } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [login, setLogin] = useState(false);
  const [data, setData] = useState({ id: '', name: '', email: '', picture: '' });

  const responseFacebook = (response) => {
    if (response.accessToken) {
      setLogin(true);
      setData({
        id: response.id,
        name: response.name,
        email: response.email,
        picture: response.picture?.data?.url || '',
      });
    } else {
      setLogin(false);
    }
  };

  return (
    <>
      <header className="app-header">
        <h1 className="app-title">My React App</h1>
      </header>
      <Container className="App">
        {!login ? (
          <>
            <h3 className="login-instruction">Please login using one of the following:</h3>
            <Card className="login-card">
              <Card.Body>
                <LoginForm />
                <div className="fb-login-wrapper">
                  <FacebookLogin
                    appId="1227049546045489"
                    autoLoad={false}
                    scope="public_profile,email"
                    fields="name,email,picture"
                    callback={responseFacebook}
                    cssClass="btn-fb-login"
                    icon="fa-facebook"
                    textButton=" LOGIN WITH FACEBOOK"
                  />
                </div>
              </Card.Body>
            </Card>
          </>
        ) : (
          <Home name={data.name} email={data.email} picture={data.picture} />
        )}
      </Container>
    </>
  );
}

function LoginForm() {
  return (
    <Form>
      <Form.Group className="mb-3" controlId="formName">
        <Form.Label>Name:</Form.Label>
        <Form.Control type="text" placeholder="Your name" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formEmail">
        <Form.Label>Email:</Form.Label>
        <Form.Control type="email" placeholder="Your Email" />
      </Form.Group>
      <Button variant="success" type="submit" className="btn-login">
        Login
      </Button>
    </Form>
  );
}

function Home({ name, email, picture }) {
  return (
    <Card className="home-card">
      <Card.Body className="text-center">
        <Card.Title>Welcome to the App!</Card.Title>
        <div className="mt-4">
          {picture && (
            <img
              src={picture}
              alt="Profile"
              className="rounded-circle mb-3"
              style={{ width: '120px', height: '120px', objectFit: 'cover' }}
            />
          )}
          <p className="mb-1"><strong>Name:</strong> {name}</p>
          <p className="mb-0"><strong>Email:</strong> {email}</p>
        </div>
      </Card.Body>
    </Card>
  );
}

export default App;
