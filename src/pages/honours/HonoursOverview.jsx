import { Container, Title, Text, List, ThemeIcon, rem, Paper, Group } from "@mantine/core";
import { IconSchool, IconCertificate, IconBrandGithub, IconBook, IconTarget } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";
import "./HonoursOverview.css";

export function HonoursOverview() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  
  const honoursItems = [
    {
      icon: <IconBook style={{ width: rem(20), height: rem(20) }} />,
      title: "Personal Leadership Journey",
      description: "A deep dive into Covey's 7 Habits of Highly Effective People",
      link: "/honours/personal_leadership",
      category: "Honours Program"
    },
    {
      icon: <IconCertificate style={{ width: rem(20), height: rem(20) }} />,
      title: "Honours Program Certificate",
      description: "Completed additional honours curriculum with focus on personal development",
      link: null,
      category: "Certificate"
    },
    {
      icon: <IconSchool style={{ width: rem(20), height: rem(20) }} />,
      title: "Software Development Projects",
      description: "Various school assignments and group projects",
      link: null,
      category: "School Projects"
    },
    {
      icon: <IconTarget style={{ width: rem(20), height: rem(20) }} />,
      title: "Professional Growth",
      description: "Continuous learning and skill development",
      link: null,
      category: "Development"
    }
  ];

  return (
    <Container className="honours-page" py="xl">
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
            className="nav-link"
            fw={600}
          >
            CV
          </Text>
          <Text 
            component="a" 
            href="/honours" 
            className="nav-link active"
            fw={600}
          >
            Honours
          </Text>
        </Group>
      </Paper>

      <Paper 
        withBorder 
        shadow="sm" 
        radius="lg" 
        p="xl"
        mb="xl"
        className="honours-header"
      >
        <Title order={1} className="honours-title" mb="md">
          Honours & School Projects
        </Title>
        
        <Text size="lg" className="honours-description">
          This section contains projects and achievements related to my education at Hogeschool Utrecht.
          These include honours program projects, personal development initiatives, and other school-related work.
        </Text>
      </Paper>

      <List spacing="lg" size="lg">
        {honoursItems.map((item, index) => (
          <Paper 
            key={item.title}
            withBorder 
            shadow="sm" 
            radius="lg" 
            p="lg"
            className="honours-item"
            component={item.link ? "a" : "div"}
            href={item.link || undefined}
            onClick={item.link ? undefined : () => {}}
            style={{ 
              cursor: item.link ? "pointer" : "default",
              textDecoration: "none",
              color: "inherit"
            }}
          >
            <Group gap="md" align="flex-start">
              <ThemeIcon 
                color="cyan" 
                size={40} 
                radius="md"
                variant="light"
              >
                {item.icon}
              </ThemeIcon>
              
              <div style={{ flex: 1 }}>
                <Group gap="xs" align="flex-start">
                  <Title order={4} className="honours-item-title">
                    {item.title}
                  </Title>
                  <Text size="xs" c="dimmed" className="honours-item-category">
                    {item.category}
                  </Text>
                </Group>
                
                <Text size="sm" className="honours-item-description">
                  {item.description}
                </Text>
              </div>
              
              {item.link && (
                <ThemeIcon 
                  color="cyan" 
                  size={32} 
                  radius="sm"
                  className="honours-item-arrow"
                >
                  →
                </ThemeIcon>
              )}
            </Group>
          </Paper>
        ))}
      </List>

      <Text size="sm" c="dimmed" ta="center" mt="xl">
        More school-related projects and achievements will be added here as they are completed.
      </Text>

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
          className="nav-link"
          fw={600}
        >
          CV
        </Text>
        <Text 
          component="a" 
          href="/honours" 
          className="nav-link active"
          fw={600}
        >
          Honours
        </Text>
      </Group>
    </Container>
  );
}

export default HonoursOverview;
