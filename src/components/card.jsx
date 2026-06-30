import { useState } from "react";
import { Badge, Button, Card, Container, Group, Image, Modal, Text, Title } from "@mantine/core";
import { Col, Row } from "react-bootstrap";
import "./card.css";

import invoice from '../assets/img/invoice.webp';
import hrm from '../assets/img/hrm.webp';
import insights from '../assets/img/insights.webp';
import customerPortal from '../assets/img/customer-portal.webp';
import portfolioCard from '../assets/img/portfolio-card.webp';
import javaLogoCard from '../assets/img/java-logo-card.webp';
import forgeLogCard from '../assets/img/forge.webp';
import auroraLogoCard from '../assets/img/aurora.webp';
import backofficeLogoCard from '../assets/img/back-office.webp';

const cardData = [
  {
    imageRoute: invoice,
    function: "internship",
    title: "Invoice Module",
    slug: "Created an invoice management module during my internship.",
    themeColor: "cyan"
  },
  {
    imageRoute: hrm,
    function: "internship",
    title: "HRM System",
    slug: "Tracked employee free hours and optimized HR processes.",
    themeColor: "violet"
  },
  {
    imageRoute: insights,
    function: "internship",
    title: "Insights Dashboard",
    slug: "Created an analytics module using C# and .NET.",
    themeColor: "blue"
  },
  {
    imageRoute: customerPortal,
    function: "work",
    title: "Customer Portal",
    slug: "Developed a portal for customer self-service.",
    themeColor: "purple"
  },
  {
    imageRoute: portfolioCard,
    function: "personal",
    title: "Portfolio Website",
    slug: "Developed a portfolio website in React!",
    themeColor: "pink"
  },
  {
    imageRoute: javaLogoCard,
    function: "personal",
    title: "Java REST API",
    slug: "Building a REST API with Spring Boot",
    themeColor: "orange"
  },
  {
    imageRoute: backofficeLogoCard,
    function: "personal",
    title: "CRM Back Office",
    slug: "Developing a CRM Back Office",
    themeColor: "teal"
  },
  {
    imageRoute: forgeLogCard,
    function: "personal",
    title: "Forge Back-end System",
    slug: "Developing a CRM Back-end System",
    themeColor: "grape"
  },
  {
    imageRoute: auroraLogoCard,
    function: "personal",
    title: "Aurora Front-end System",
    slug: "Developing a CRM Front-end System",
    themeColor: "indigo"
  }
];

const themeColors = {
  cyan: "#06b6d4",
  violet: "#8b5cf6",
  blue: "#3b82f6",
  purple: "#a855f7",
  pink: "#ec4899",
  orange: "#f97316",
  teal: "#14b8a6",
  grape: "#6d28d9",
  indigo: "#4f46e5"
};

export function CardProjects() {
  const [openedCard, setOpenedCard] = useState(null);

  return (
    <>
      <Row className="g-4 justify-content-center">
        {cardData.toReversed().map((card) => (
          <Col 
            key={card.title} 
            xs={12} 
            sm={6} 
            md={6} 
            lg={4} 
            className="d-flex"
          >
            <Card 
              className="project-card" 
              padding="lg"
              radius="lg"
              withBorder
              style={{ 
                height: '100%',
                borderColor: themeColors[card.themeColor] + '33' 
              }}
            >
              <Card.Section>
                <div className="card-image-container">
                  <Image 
                    src={card.imageRoute} 
                    height={160} 
                    style={{ width: '100%' }} 
                    alt={`Project: ${card.title}`}
                  />
                </div>
              </Card.Section>

              <Group className="justify-content-center w-100" mt="md" mb="sm">
                <Row className="w-100">
                  <Col xs={12}>
                    <Text 
                      fw={600} 
                      size="lg" 
                      className="card-title"
                    >
                      {card.title}
                    </Text>
                  </Col>
                </Row>
                <Row className="w-100 mt-2">
                  <Col className="d-flex justify-content-center">
                    <Badge 
                      color={card.themeColor}
                      variant="light"
                      className="project-badge"
                    >
                      {card.function}
                    </Badge>
                  </Col>
                </Row>
              </Group>

              <Text size="sm" c="dimmed" className="card-description">
                {card.slug}
              </Text>

              <Button
                color={card.themeColor}
                variant="light"
                onClick={() => setOpenedCard(card)}
                fullWidth
                mt="md"
                radius="md"
                className="project-button"
              >
                Read more
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
      
      {openedCard && (
        <Modal
          opened={!!openedCard}
          onClose={() => setOpenedCard(null)}
          size="xl"
          title={openedCard.title}
          centered
          overlayProps={{ 
            opacity: 0.7,
            blur: 3 
          }}
          className="project-modal"
        >
          <Image 
            src={openedCard.imageRoute} 
            style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
            radius="md"
            alt={`Project: ${openedCard.title}`}
          />
          <Container className="modal-content">
            <Title order={3} mt="md" mb="sm" className="modal-title">
              {openedCard.title}
            </Title>
            <Badge 
              color={openedCard.themeColor}
              variant="light"
              mb="md"
            >
              {openedCard.function}
            </Badge>
            <Text className="modal-description">
              {getCardDescription(openedCard.title)}
            </Text>
          </Container>
        </Modal>
      )}
    </>
  );

  function getCardDescription(title) {
    switch (title) {
      case "Invoice Module":
        return (
          <Container>
            <Text size="lg">
              This was my first interaction with the software development field. The project was
              challenging because it was the first time I programmed something different from what I was used to
              in school. The back-end was built with Laravel 8.x, PHP 8.1, SQL, and XML, while the
              front-end was developed using Laravel Blade, Bootstrap, JQuery, and HTML/CSS.
            </Text>
            <Text size="lg" className="mt-4">
              I created an invoice module for a large CRM platform, allowing customers to view their
              invoices and invoice lines, with the added functionality to download them as PDF files. The internship lasted for
              five months, and I had a great time working with the team.
            </Text>
            <Text size="lg" className="mt-4">
              This experience made me realize that working for a small company is more about social
              interaction and collaboration than solely focusing on performance. Of course, its still important to avoid
              underperforming.
            </Text>
          </Container>
        );
      case "HRM System":
        return (
          <Container>
            <Text size="lg">
              The year after my first internship, I returned to the same company, this time with a bit
              more experience. This time, I built an HRM system for the HR department where employees could
              request their days off or vacations. The system generated a PDF showing a list of their hours:
              hours before - hours requested - hours remaining. Each year, it automatically reset the hours back to
              200-something hours.
            </Text>
            <Text size="lg" className="mt-4">
              This was a simple widget added to the CRM dashboard. This project was also my first
              experience working with roles and permissions, which was a challenge for me.
            </Text>
            <Text size="lg" className="mt-4">
              The back-end was built with Laravel 8.x, PHP 8.2, SQL, and XML,
              while the front-end was developed using Laravel Blade, Bootstrap, JQuery, and HTML/CSS.
            </Text>
          </Container>
        );
      case "Insights Dashboard":
        return (
          <Container>
            <Text size="lg">
              During my third and final internship, which was my graduation internship, a classmate
              and I built an insights dashboard module. This module allowed customers to view analytics on their cash
              register transactions, orders, invoices, quotes, purchase orders, and warehouse stock. It
              displayed all this information in clear graphs and tables.
            </Text>
            <Text size="lg" className="mt-4">
              The purpose of this module was to create an additional layer on top of the analytics
              page for the company I interned with, so we could access identical statistics for each company and better understand how each
              was performing.
            </Text>
            <Text size="lg" className="mt-4">
              The back-end was developed using C#, .NET, and T-SQL, while the front-end was built with
              Vue.js, Bootstrap, and HTML/CSS.
            </Text>
          </Container>
        );
      case "Customer Portal":
        return (
          <Container>
            <Text size="lg">
              After finishing school, I got a job at the company where I completed my last internship.
              Shortly after, I worked on the Insights Dashboard module before being assigned a new project - the Customer
              Portal. The in-house Project Management System (PMS) was built with PHP 7.3, so I
              suggested using Laravel 11.x and PHP 8.3 for the new project. They agreed, and together we created the
              Customer Portal.
            </Text>
            <Text size="lg" className="mt-4">
              This was familiar territory for me, as we were taught Laravel in school, and both of my
              previous internships involved working with Laravel. It felt like reconnecting with an old friend - catching
              up on what is new, but still familiar.
            </Text>
            <Text size="lg" className="mt-4">
              This was also my first time taking on a larger share of the work, as I had more
              experience with the language/framework being used. While the other developer focused on addressing ongoing maintenance issues
              with the PMS, I handled much of the development for the Customer Portal. It was an exciting and enjoyable
              experience for me.
            </Text>
            <Text size="lg" className="mt-4">
              The back-end was built with PHP 8.3, Laravel 11.x, and SQL, while the front-end was
              developed using Bootstrap and HTML/CSS.
            </Text>
          </Container>
        );
      case "Portfolio Website":
        return (
          <Container>
            <Text size="lg">
              For a long time, I wanted to create something in React to gain a better understanding of
              front-end applications. So, I decided to create a portfolio website while learning React. As part
              of the learning process, I also wanted to understand how to deploy and host a website. I am familiar
              with GitHub Pages and have used it for several unfinished projects, but I wanted my own custom domain to
              make it more personal.
            </Text>
            <Text size="lg" className="mt-4">
              This project is built using React, Mantine, Bootstrap, and HTML/CSS, deployed on Netlify.
            </Text>
          </Container>
        );
      case "Java REST API":
        return (
          <Container>
            <Text size="lg">
              To expand my skill set beyond PHP and Laravel, I started learning Java by building a RESTful API. My
              previous experience with APIs and familiarity with back-end development made this a natural progression.
              While I initially found Java challenging due to its differences from PHP, I soon discovered the power
              and flexibility of Spring Boot for building APIs.
            </Text>
            <Text size="lg" className="mt-4">
              This project, named "Calzyr," began as an idea for a calendar package with API compatibility and has
              since evolved into my primary Java learning project. I wanted a project that I could keep
              building on and basically was never finished. With my previous experience in making/maintaining
              CRM system I thought "Why not make my own". And so it began to turn into a CRM system.
              It combines Java 23, Spring Boot, and MySQL, and serves as a foundation for exploring Java capabilities in modern back-end development.
            </Text>
          </Container>
        );
      case "CRM Back Office":
        return (
          <Container>
            <Text size="lg">
              For my CRM system, I wanted to have access to the data through a central dashboard. This is
              what I would consider the back office of my CRM - a place where I can manage customer data,
              subscriptions, and provide customer support.
            </Text>
            <Text size="lg" className="mt-4">
              This project is still in development and will be built using C# and ASP.NET. I deliberately
              chose ASP.NET to diversify my skill set and enable future Microsoft service integrations.
            </Text>
          </Container>
        );
      case "Forge Back-end System":
        return (
          <Container>
            <Text size="lg">
              This card goes a little more in-depth than the Java REST API card by focusing on the architectural and qualitative approach behind this project.
            </Text>
            <Text size="lg" className="mt-4">
              Forge CRM (formerly named Calzyr) is an ongoing personal project intended as a sandbox to practice writing maintainable, secure, and scalable Java code.
              It is not built for commercial use, but rather to grow alongside my development skills.
            </Text>
            <Text size="lg" className="mt-4">
              The backend follows a modular monolith architecture built with Java, Spring Boot, JPA, and Flyway for database migrations. Its structured using a layered approach:
            </Text>
          </Container>
        );
      case "Aurora Front-end System":
        return (
          <Container>
            <Text size="lg">
              Aurora is the front-end counterpart to the Forge back-end system. This project focuses on creating a modern, responsive user interface for the CRM system.
            </Text>
            <Text size="lg" className="mt-4">
              Built with React, TypeScript, and modern CSS, Aurora provides a clean and intuitive interface for managing customer relationships, tracking interactions, and visualizing data.
            </Text>
          </Container>
        );
      default:
        return <Text>No description available.</Text>;
    }
  }
}

export default CardProjects;
