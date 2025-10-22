import React from 'react';
import styled, {keyframes} from 'styled-components';

// --- Animations ---
const floatUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// --- Styled Components ---

const HomeWrapper = styled.div`
  padding: 2rem;
  font-family: 'Georgia', serif; 
`;

const IntroSection = styled.section`
  text-align: center;
  margin-bottom: 3rem;
`;

const ProfileImage = styled.img`
    opacity: 0; /* Initial state for animation */
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ddd;
  transition: box-shadow 0.3s ease;
  &:hover {
    box-shadow: 0 0 15px rgba(45, 98, 47, 0.6);
  }
  margin-bottom: 1rem;
  background-image: url('/notion-pfp.png');
  background-size: cover;
  background-position: center;
    animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
    animation-delay: 0.1s; /* Slight delay for staggered effect */

`;

const Title = styled.h2`
    opacity: 0; /* Initial state for animation */
  font-size: 3rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #2d622fff;
  font-family: 'Playball', cursive;
    animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
    animation-delay: 0.3s; /* Slight delay for staggered effect */
`;

const Subtitle = styled.p`
    opacity: 0; /* Initial state for animation */
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
    animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
    animation-delay: 0.3s; /* Slight delay for staggered effect */
`;

const ContentSection = styled.section`
    opacity: 0; /* Initial state for animation */
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
    animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
    animation-delay: 0.5s; /* Slight delay for staggered effect */
`;

const Paragraph = styled.p`
  font-size: 1rem;
  color: #333;
  margin-bottom: 1rem;
`;

// --- Component ---

const Home: React.FC = () => {
  return (
    <HomeWrapper>
      <IntroSection>
        <ProfileImage/>
        <Title>Madelyn's Online Resume</Title>
        <Subtitle>
          A dedicated and creative developer passionate about building excellent software.
        </Subtitle>
      </IntroSection>

      <ContentSection>
        <Paragraph>
          Hello! My name is Madelyn, and I am a senior at Boston University pursuing a Bachelor's in Computer Science. I specialize in front-end development with a strong focus on creating intuitive and dynamic user experiences, using technologies like React and TypeScript.
        </Paragraph>
        <Paragraph>
          This website serves as a resume and live account of my professional journey. Here you will find detailed information about my educational background, work experience, and personal projects. Please feel free to navigate through the sections to learn more about my skills and qualifications.
        </Paragraph>
      </ContentSection>
    </HomeWrapper>
  );
};

export default Home;