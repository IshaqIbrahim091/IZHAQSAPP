import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Form, Button, ListGroup } from 'react-bootstrap';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === '') return;
    setTasks([...tasks, task]);
    setTask('');
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <h2 className="text-center mb-4">To-Do List</h2>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              addTask();
            }}
          >
            <Form.Control
              type="text"
              placeholder="Enter a task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <Button className="mt-2 w-100" variant="primary" type="submit">
              Add Task
            </Button>
          </Form>
          <ListGroup className="mt-3">
            {tasks.length > 0 ? (
              tasks.map((t, index) => (
                <ListGroup.Item
                  key={index}
                  className="d-flex justify-content-between align-items-center"
                >
                  {t}
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteTask(index)}
                  >
                    Delete
                  </Button>
                </ListGroup.Item>
              ))
            ) : (
              <p className="mt-3 text-center text-muted">No tasks yet...</p>
            )}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
}

export default App;