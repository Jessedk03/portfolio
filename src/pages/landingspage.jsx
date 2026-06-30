import { Container, Image, Title, Text, Group, Paper } from "@mantine/core";
import { Col, Row } from "react-bootstrap";
import { useMediaQuery } from "@mantine/hooks";
import { CardProjects } from "../components/card.jsx";
import "./landingspage.css";

import memoji from '../assets/img/memoji.webp';

// eslint-disable-next-line react-refresh/only-export-components
export function getAge(birthdayDate) {
  const birthday = new Date(birthdayDate);
  const today = new Date();

  let age = today.getFullYear() - birthday.getFullYear();
  const monthDiff = today.getMonth() - birthday.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthday.getDate())) {
    age--;
  }

  return age;
}

export function LandingPage() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  
  return (
    <div className="landing-page">
      {/* Navigation Links - Simple and Straight */}
      <Paper 
        withBorder 
        shadow="sm" 
        radius="lg" 
        p="md"
        mb="xl"
        className="nav-paper"
      >
        <Group gap="md" justify="center" wrap="nowrap">
          <Text 
            component="a" 
            href="/" 
            className="nav-link"
            fw={600}
          >
            Home
          </Text>
          <Text 
            component="a" 
            href="/about" 
            className="nav-link"
            fw={600}
          >
            About
          </Text>
          <Text 
            component="a" 
            href="/cv" 
            className="nav-link"
            fw={600}
          >
            CV
          </Text>
          <Text 
            component="a" 
            href="/honours" 
            className="nav-link"
            fw={600}
          >
            Honours
          </Text>
        </Group>
      </Paper>

      {/* Hero Section */}
      <Container className="hero-section" py="xl">
        <Row className="align-items-center g-4">
          <Col xs={12} md={8} className="text-center text-md-start">
            <Group gap="xs" mb="sm" className="justify-content-center justify-content-md-start">
              <Text size="lg" className="greeting">
                Hi! Welcome to my website.
              </Text>
            </Group>
            
            <Title order={1} className="hero-title" mb="sm">
              I'm Jesse
            </Title>
            
            <Text size="xl" className="hero-description">
              {getAge('2003-05-14')} years old, living in Utrecht, Netherlands.
              <br />
              Passionate about software development and creating clean, efficient code.
            </Text>
          </Col>

          <Col xs={12} md={4} className="d-flex justify-content-center">
            <div className="memoji-container">
              <Image
                src={memoji}
                alt="Jesse's memoji"
                className="memoji-image"
              />
            </div>
          </Col>
        </Row>
      </Container>

      {/* Projects Section */}
      <Container className="projects-section" py="xl">
        <Row>
          <Col xs={12}>
            <Group gap="xs" mb="xl" className="justify-content-center justify-content-md-between">
              <Title order={2} className="projects-title">
                My Projects
              </Title>
              <Text size="sm" c="dimmed" className="projects-subtitle">
                New to Old
              </Text>
            </Group>
            
            <CardProjects />
          </Col>
        </Row>
      </Container>
    </div>
  );
}
