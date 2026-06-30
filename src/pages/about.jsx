import { Anchor, Button, Container, Image, Text, Title, Group, Paper } from '@mantine/core';
import { getAge } from "./landingspage.jsx";
import { Col, Row } from "react-bootstrap";
import { useMediaQuery } from "@mantine/hooks";
import { Linkedin } from "../assets/svg/linkedin.jsx";
import { Github } from "../assets/svg/github.jsx";
import "./about.css";

import laptopMan from '../assets/img/laptop-man.webp';
import trainTrack from '../assets/img/train-track.webp';
import star from '../assets/img/star.webp';
import bullsEye from '../assets/img/bullseye.webp';
import house from '../assets/img/house.webp';
import sparkles from '../assets/img/sparkles.webp';
import phone from '../assets/img/phone.webp';

const funFacts = [
  { fact: "Honey never spoils. Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and still edible." },
  { fact: "Octopuses have three hearts, and two of them stop beating when they swim." },
  { fact: "Bananas are berries, but strawberries are not." },
  { fact: "The shortest war in history was between Britain and Zanzibar on August 27, 1896. Zanzibar surrendered after 38 minutes." },
  { fact: "Wombat poop is cube-shaped to help it stay in place and mark territory." },
  { fact: "Sharks existed before trees. They have been around for over 400 million years." },
  { fact: "The inventor of the Pringles can, Fred Baur, had his ashes stored in one after he passed away." },
  { fact: "There is a species of jellyfish that can revert its cells back to an earlier state, making it essentially immortal." },
  { fact: "The Eiffel Tower can grow more than six inches during the summer due to the expansion of its metal in the heat." },
  { fact: "Sloths can hold their breath longer than dolphins, up to 40 minutes." },
];

export function AboutPage() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)].fact;

  const sections = [
    {
      title: "About me",
      icon: laptopMan,
      content: (
        <>
          <Text className="section-text">
            Hi, I am Jesse ({getAge('2003-05-14')}).
            I work as a Software Developer at NBIP, where I focus on
            back-end development using PHP. Click <Anchor href="/cv">here</Anchor> for my resume.
          </Text>
        </>
      )
    },
    {
      title: "My journey",
      icon: trainTrack,
      content: (
        <>
          <Text className="section-text">
            I studied Software Development at Landstede MBO for four years, which led me to the world of
            software development. At LogicTrade/Bloemert SSC, one of my main projects has been building a
            customer portal from scratch, a challenging yet rewarding experience.
          </Text>
          <Text className="section-text mt-3">
            My next challenge was at Hogeschool Utrecht, where I studied Software Development in a dual program,
            attending school two days a week and spending the other three days working at NBIP.
          </Text>
        </>
      )
    },
    {
      title: "A glimpse into my personality",
      icon: star,
      content: (
        <>
          <Text className="section-text">
            I am a bit of a "kat uit de boom kijken" type. I like to observe my surroundings and
            get a feel for things before I dive in. I may come off as reserved at first, but I am more
            comfortable once I get to know people.
          </Text>
          <Text className="section-text mt-3">
            Fun fact: I know a lot of random stuff, so do not be surprised if I throw in a few unexpected
            facts during a lunch walk. e.g. {randomFact}
          </Text>
        </>
      )
    },
    {
      title: "Beyond work",
      icon: bullsEye,
      content: (
        <>
          <Text className="section-text">
            Outside of work, I spend a lot of time throwing weights around at the gym, keeping up with
            software development, or hanging out with my girlfriend.
          </Text>
          <Text className="section-text mt-3">
            In my downtime, I enjoy TV shows with a fiction twist - stuff like Dexter or The Walking
            Dead - where the impossible feels just plausible enough.
          </Text>
        </>
      )
    },
    {
      title: "Values and aspirations",
      icon: house,
      content: (
        <>
          <Text className="section-text">
            Honesty and respect are important to me. I believe in listening to others and valuing their
            perspectives, no matter their position.
          </Text>
          <Text className="section-text mt-3">
            Right now, my focus is on my role at NBIP and earning my Bachelor degree. Looking further
            ahead, I want to become an Embedded Software Engineer in the aerospace industry, a field
            that brings together my fascination with physics, astronomy, and rocketry.
          </Text>
        </>
      )
    },
    {
      title: "A few more things",
      icon: sparkles,
      content: (
        <>
          <Text className="section-text">
            One of my favorite quotes is from Dylan Thomas: "Do not go gentle into that good
            night." Which I got from the movie Interstellar. When inspecting the quote further it stayed with me
            as a reminder to keep pushing forward, no matter the circumstances.
          </Text>
          <Text className="section-text mt-3">
            Life has not always been easy, but I believe in rolling with the punches. When I was younger,
            I faced challenges like my parents divorce and the loss of my dad to lung cancer,
            but they did not define me. They have shaped my outlook, but I have learned to keep going.
          </Text>
        </>
      )
    },
    {
      title: "Let's connect",
      icon: phone,
      content: (
        <>
          <Text className="section-text">
            If you have gotten this far, you probably have a better idea of who I am. I am always open to
            new opportunities and connections - whether it is for work or just a casual chat.
          </Text>
          
          <Paper 
            withBorder 
            shadow="sm" 
            radius="md" 
            p="lg" 
            mt="xl" 
            className="connect-paper"
          >
            <Group gap="md" justify="center">
              <Button
                variant="filled"
                color="#0072B1"
                component="a"
                href="https://www.linkedin.com/in/jesse-de-koe?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rightSection={<Linkedin color="white" />}
                size={isMobile ? "compact" : "md"}
                className="connect-button"
              >
                Let's Connect
              </Button>
              
              <Button
                variant="filled"
                color="#24292e"
                component="a"
                href="https://github.com/Jessedk03"
                target="_blank"
                rightSection={<Github color="white" />}
                size={isMobile ? "compact" : "md"}
                className="connect-button"
              >
                Follow Me
              </Button>
            </Group>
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
              className="nav-link active"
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
        </>
      )
    }
  ];

  return (
    <Container className="about-page" py="xl">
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
            className="nav-link active"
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

      <Row>
        <Col xs={12} lg={10} xl={9} className="mx-auto">
          {sections.map((section, index) => (
            <Paper 
              key={section.title}
              withBorder 
              shadow="sm" 
              radius="lg" 
              p="lg"
              mb="xl"
              className="section-paper"
            >
              <Group gap="sm" align="flex-start" mb="md">
                <Image 
                  src={section.icon} 
                  width={24} 
                  height={24} 
                  alt="" 
                  className="section-icon"
                />
                <Title order={3} className="section-title">
                  {section.title}
                </Title>
              </Group>
              
              {section.content}
            </Paper>
          ))}
        </Col>
      </Row>
    </Container>
  );
}
