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
      <Container className="App mt-5">
        {!login ? (
          <Card className="login-card">
            <Card.Body>
              <Card.Title className="text-center mb-4">Login</Card.Title>
              <LoginForm />
              <div className="text-center mt-3">
                <p className="mb-2">Or login with Facebook:</p>
                <FacebookLogin
                  appId="YOUR_FACEBOOK_APP_ID"
                  autoLoad={false}
                  fields="name,email,picture"
                  callback={responseFacebook}
                  cssClass="btn btn-primary"
                  icon="fa-facebook"
                  textButton=" Login with Facebook"
                />
              </div>
            </Card.Body>
          </Card>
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
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" />
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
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
