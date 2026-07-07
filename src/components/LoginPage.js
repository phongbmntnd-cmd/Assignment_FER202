import { Container,Row, Col, Form, Button } from 'react-bootstrap';
import React, { useState } from 'react';
import axios from 'axios';

function Login() {
    return (
        <Container>
            <h1 className='text-center mt-5'>Welcome to Group6</h1>
            <Row>
                <Col md={6}>
                <h3 >Register Form</h3>
                    <Form>
                        <Form.Group className='mb-4'>
                            <Form.Label>Username:</Form.Label>
                            <Form.Control></Form.Control>
                        </Form.Group>

                        <Form.Group className='mb-4'>
                            <Form.Label>Password:</Form.Label>
                            <Form.Control></Form.Control>
                        </Form.Group>

                        <Form.Group className='mb-4'>
                            <Form.Label>Confirm Password:</Form.Label>
                            <Form.Control></Form.Control>
                        </Form.Group>

                        <Button>Register</Button>
                    </Form>
                </Col>

                <Col md={6}>
                <h3 >Login Form</h3>
                    <Form>
                        <Form.Group className='mb-4'>
                            <Form.Label>Username:</Form.Label>
                            <Form.Control></Form.Control>
                        </Form.Group>

                        <Form.Group className='mb-4'>
                            <Form.Label>Password:</Form.Label>
                            <Form.Control></Form.Control>
                        </Form.Group>

                        <Button>Login</Button>
                    </Form>
                </Col>
            </Row>
        </Container>
);
}

export default Login;