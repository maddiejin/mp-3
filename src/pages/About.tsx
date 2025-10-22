import React from 'react';
import styled, {keyframes} from 'styled-components';

// --- Keyframes Animations --
const floatUp = keyframes`
    from {
        opacity: 0;
        transform: translateY(20px); /* Start slightly below and transparent */
    }
    to {
        opacity: 1;
        transform: translateY(0); /* End at original position and fully visible */
    }
`;

// --- Styled Components ---

const AboutWrapper = styled.div`
  padding: 2rem;
  font-family: 'Georgia', serif;
`;

const PageTitle = styled.h2`
    opacity: 0; /* Initial state for animation */
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  border-bottom: 2px solid #eee;
  padding-bottom: 1rem;
  font-family: 'Playball', cursive;
  color: #2d622fff;
  animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
  animation-delay: 0.1s; /* Slight delay for staggered effect */
`;

const AboutSection = styled.section`
opacity: 0; /* Initial state for animation */
  display: flex;
  align-items: center;
  gap: 2rem;
  margin: 0 auto 4rem auto;
  max-width: 900px;
  flex-wrap: wrap; /* Wraps image on top for mobile */
    animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
    animation-delay: 0.3s; /* Slight delay for staggered effect */
`;

const ProfileImageContainer = styled.div`
  flex: 1;
  min-width: 250px;
  
`;

const ProfileImage = styled.div`
  width: 100%;
  padding-top: 100%; /* Creates a square aspect ratio */
  background-color: #e0e0e0; 
  border-radius: 8px;
  background-image: url('/pfp.jpeg');
  background-size: cover;
  background-position: center;
`;

const BioContainer = styled.div`
  flex: 2;
  min-width: 300px;
  p {
    line-height: 1.7;
    color: #444;
    margin-bottom: 1rem;
  }
`;

const ContactSection = styled.section`
    opacity: 0; /* Initial state for animation */
  text-align: center;
  padding: 2rem;
  background-color: #f9f9f9;
  border-radius: 8px;
  animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
    animation-delay: 0.5s; /* Slight delay for staggered effect */

`;

const ContactTitle = styled.h3`
  font-size: 1.8rem;
  font-family: 'Playball', cursive;
  color: #2d622fff;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: #666;
  max-width: 500px;
  margin: 0 auto 2rem auto;
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
`;

const SocialLink = styled.a`
  font-size: 1rem;
  font-weight: bold;
  color: #2d622fff;
  text-decoration: none;
  padding: 0.75rem 1.5rem;

  text-decoration: none; /* Remove the default underline */
  position: relative; /* Required for the pseudo-element to be positioned correctly */
  padding-bottom: 4px; /* Add some space for the underline */

  /* Add custom underline */
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: #2d622fff;
    transform: scaleX(0); 
    transform-origin: center; /* The animation will grow from the center */
    transition: transform 0.3s ease-out;
  }

  &:hover::after {
    transform: scaleX(1); /* On hover, scale the underline to its full width */
  }
`;

// --- Component ---

const About: React.FC = () => {
  return (
    <AboutWrapper>
      <PageTitle>About Me</PageTitle>

      <AboutSection>
        <ProfileImageContainer>
          <ProfileImage />
        </ProfileImageContainer>
        <BioContainer>
          <p>
            My journey into all things tech began, as many things do, with an encouraging home environment. I come from a family of software engineers, and was fortunate enough to be surrounded by coding discussions and problem-solving from an early age. I learned my first programming language at 10; the rest was history. This early exposure sparked a curiosity that has only grown over the years.
          </p>
          <p>
            I thrive in collaborative environments and believe that the best products are built by teams that value communication and creativity. When I’m not at my keyboard, you can usually find me exploring new coffee shops, reading a book, or relaxing at home with my two cats.
          </p>
        </BioContainer>
      </AboutSection>
      
      <ContactSection>
        <ContactTitle>Let's Connect</ContactTitle>
        <Subtitle>
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious team.
        </Subtitle>
        <SocialLinks>
          <SocialLink href="mailto:mjin623@bu.edu">Email Me</SocialLink>
          <SocialLink href="https://www.linkedin.com/in/madelynj" target="_blank" rel="noopener noreferrer">LinkedIn</SocialLink>
          <SocialLink href="https://github.com/maddiejin" target="_blank" rel="noopener noreferrer">GitHub</SocialLink>
        </SocialLinks>
      </ContactSection>
      
    </AboutWrapper>
  );
};

export default About;