import { Container, Title, Text, List, ThemeIcon, rem } from "@mantine/core";
import { IconSchool, IconCertificate, IconBrandGithub } from "@tabler/icons-react";
import classes from "./HonoursOverview.module.css";

export function HonoursOverview() {
  return (
    <Container size="md" py="xl">
      <Title order={1} mb="xl">
        Honours & School Projects
      </Title>
      
      <Text size="lg" mb="xl">
        This section contains projects and achievements related to my education at Hogeschool Utrecht.
        These include honours program projects, personal development initiatives, and other school-related work.
      </Text>

      <List
        mb="xl"
        spacing="lg"
        size="lg"
        center
        icon={
          <ThemeIcon color="teal" size={24} radius="sm">
            <IconSchool style={{ width: rem(16), height: rem(16) }} />
          </ThemeIcon>
        }
      >
        <List.Item>
          <Text component="a" href="/honours/personal_leadership" className={classes.link}>
            <strong>Personal Leadership Journey</strong> - A deep dive into Covey's 7 Habits of Highly Effective People
          </Text>
          <Text size="sm" c="dimmed">
            Honours Program - HBO-ICT Software Development
          </Text>
        </List.Item>
        
        <List.Item>
          <Text>
            <strong>Honours Program Certificate</strong> - Completed additional honours curriculum
          </Text>
          <Text size="sm" c="dimmed">
            Focus on personal development and leadership skills
          </Text>
        </List.Item>

        <List.Item>
          <Text>
            <strong>Software Development Projects</strong> - Various school assignments and group projects
          </Text>
          <Text size="sm" c="dimmed">
            Including Laravel, Java, and full-stack development projects
          </Text>
        </List.Item>
      </List>

      <Text size="sm" c="dimmed" ta="center" mt="xl">
        More school-related projects and achievements will be added here as they are completed.
      </Text>
    </Container>
  );
}

export default HonoursOverview;
