import { Anchor, Code, Container, Paper, Text, Title, Group, Divider } from '@mantine/core';
import { Col, Row } from "react-bootstrap";
import { useMediaQuery } from "@mantine/hooks";
import "./cv.css";

export function CVPage() {
  const isMobile = useMediaQuery("(max-width: 767px)");

  const projects = [
    {
      title: "Customer Portal (Bloemert SSC)",
      description: (
        <Text className="cv-text">
          Created a Customer Portal for Bloemert ICT so their customers could log in
          to view their subscriptions, invoices, and most importantly, their tickets. They could
          also manage their employees by adding or removing them from the portal as needed. This
          allows Bloemert ICT's customers to self-manage their accounts, reducing
          administrative overhead. The project was implemented using Laravel and PHP.
        </Text>
      )
    },
    {
      title: "Insights Dashboard (LogicTrade)",
      description: (
        <Text className="cv-text">
          Created an analytics module using C# and .NET. This was my graduation internship
          project, and after being hired, I was able to finalize it. The purpose of this project
          was to provide LogicTrade and their customers with a comprehensive module for business
          insights.
        </Text>
      )
    },
    {
      title: "HRM System (Digi-Process)",
      description: (
        <Text className="cv-text">
          Integrated an HRM system into an existing CRM system, enabling HR to track
          employees leave days and view remaining balances. The system also allowed exporting this data in
          PDF format.
        </Text>
      )
    },
    {
      title: "Invoice Module (Digi-Process)",
      description: (
        <Text className="cv-text">
          Created an invoice module for an existing CRM system, where customers could view
          detailed invoice lines and print their invoices.
        </Text>
      )
    }
  ];

  const experiences = [
    {
      role: "Software Developer",
      company: "NBIP",
      period: "09-2025 - present"
    },
    {
      role: "Software Developer",
      company: "Bloemert SSC (Bloemert Group)",
      period: "12-2024 - 03-2025"
    },
    {
      role: "Software Developer",
      company: "LogicTrade (Bloemert Group)",
      period: "07-2024 - 12-2024"
    },
    {
      role: "Software Developer Intern",
      company: "LogicTrade",
      period: "03-2024 - 07-2024"
    },
    {
      role: "Software Developer Intern",
      company: "Digi-Process",
      period: "02-2023 - 06-2023"
    },
    {
      role: "Software Developer Intern",
      company: "Digi-Process",
      period: "02-2022 - 06-2022"
    }
  ];

  const educations = [
    {
      degree: "Bachelor of Science in Software Development",
      institution: "Hogeschool Utrecht",
      period: "09-2025 - present"
    },
    {
      degree: "Software Development (Level 4)",
      institution: "Landstede MBO",
      period: "10-2020 - 06-2024"
    }
  ];

  const skills = {
    languages: "PHP, C#, Java, Javascript, MySQL",
    frameworks: "Laravel, ASP.NET, Spring Boot, React, Vue.js",
    tools: "Git, SQL Server, Linux",
    softSkills: "Problem-solving, Communication, Teamwork, Multidisciplinary Teamwork"
  };

  return (
    <Container className="cv-page" py="xl">
      {/* Navigation Links */}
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
            className="nav-link active"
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

      <Row>
        <Col xs={12} lg={10} xl={9} className="mx-auto">
          {/* Header */}
          <Paper 
            withBorder 
            shadow="sm" 
            radius="lg" 
            p="xl"
            mb="xl"
            className="cv-header"
          >
            <Title order={1} className="cv-title">
              My CV
            </Title>
            <Text className="cv-subtitle">
              Click <Anchor href="https://pitch.com/v/jesse-de-koe-cv-42tffa" target="_blank">
                here
              </Anchor> to see my CV in a less 'boring' way. This does bring you to another page.
              {isMobile && <Code className="mt-2" block>Tip: try to have your device in landscape mode</Code>}
            </Text>
          </Paper>

          {/* Projects Section */}
          <Paper 
            withBorder 
            shadow="sm" 
            radius="lg" 
            p="lg"
            mb="xl"
            className="cv-section"
          >
            <Title order={2} className="section-title" mb="lg">
              Projects
            </Title>
            
            {projects.map((project, index) => (
              <div key={project.title} className="cv-project">
                <Title order={4} className="project-title">
                  {project.title}
                </Title>
                {project.description}
                {index < projects.length - 1 && <Divider my="md" className="cv-divider" />}
              </div>
            ))}
          </Paper>

          {/* Experience Section */}
          <Paper 
            withBorder 
            shadow="sm" 
            radius="lg" 
            p="lg"
            mb="xl"
            className="cv-section"
          >
            <Title order={2} className="section-title" mb="lg">
              Work Experience
            </Title>
            
            {experiences.map((exp, index) => (
              <div key={`${exp.role}-${exp.company}`} className="cv-experience">
                <Group gap="sm" align="flex-start">
                  <div>
                    <Text fw={600} className="experience-role">
                      {exp.role}
                    </Text>
                    <Text size="sm" c="dimmed" className="experience-company">
                      {exp.company}
                    </Text>
                  </div>
                  <Text size="sm" c="dimmed" className="experience-period">
                    {exp.period}
                  </Text>
                </Group>
                {index < experiences.length - 1 && <Divider my="md" className="cv-divider" />}
              </div>
            ))}
          </Paper>

          {/* Education Section */}
          <Paper 
            withBorder 
            shadow="sm" 
            radius="lg" 
            p="lg"
            mb="xl"
            className="cv-section"
          >
            <Title order={2} className="section-title" mb="lg">
              Education
            </Title>
            
            {educations.map((edu, index) => (
              <div key={edu.degree} className="cv-education">
                <Group gap="sm" align="flex-start">
                  <div>
                    <Text fw={600} className="education-degree">
                      {edu.degree}
                    </Text>
                    <Text size="sm" c="dimmed" className="education-institution">
                      {edu.institution}
                    </Text>
                  </div>
                  <Text size="sm" c="dimmed" className="education-period">
                    {edu.period}
                  </Text>
                </Group>
                {index < educations.length - 1 && <Divider my="md" className="cv-divider" />}
              </div>
            ))}
          </Paper>

          {/* Skills Section */}
          <Paper 
            withBorder 
            shadow="sm" 
            radius="lg" 
            p="lg"
            mb="xl"
            className="cv-section"
          >
            <Title order={2} className="section-title" mb="lg">
              Skills
            </Title>
            
            <Group gap="xl" align="flex-start">
              <div>
                <Text fw={600} className="skills-category">
                  Programming Languages
                </Text>
                <Text className="skills-items">{skills.languages}</Text>
              </div>
              
              <div>
                <Text fw={600} className="skills-category">
                  Frameworks
                </Text>
                <Text className="skills-items">{skills.frameworks}</Text>
              </div>
              
              <div>
                <Text fw={600} className="skills-category">
                  Tools
                </Text>
                <Text className="skills-items">{skills.tools}</Text>
              </div>
              
              <div>
                <Text fw={600} className="skills-category">
                  Soft Skills
                </Text>
                <Text className="skills-items">{skills.softSkills}</Text>
              </div>
            </Group>
          </Paper>

          {/* Miscellaneous Section */}
          <Paper 
            withBorder 
            shadow="sm" 
            radius="lg" 
            p="lg"
            mb="xl"
            className="cv-section"
          >
            <Title order={2} className="section-title" mb="lg">
              Miscellaneous
            </Title>
            <Text className="cv-text">Drivers License</Text>
          </Paper>

          {/* Contact Section */}
          <Paper 
            withBorder 
            shadow="sm" 
            radius="lg" 
            p="lg"
            className="cv-section"
          >
            <Title order={2} className="section-title" mb="lg">
              Contact Information
            </Title>
            <Text className="cv-text">
              LinkedIn:&thinsp;
              <Anchor href="https://linkedin.com/in/jesse-de-koe" target="_blank">
                linkedin.com/in/jesse-de-koe
              </Anchor>
            </Text>
          </Paper>

          {/* Navigation Links */}
          <Group gap="md" justify="center" mt="xl" className="page-nav">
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
              className="nav-link active"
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
        </Col>
      </Row>
    </Container>
  );
}
