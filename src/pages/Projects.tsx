import React from 'react';
import styled, {keyframes} from 'styled-components';
import Calculator from '../components/Calculator';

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
const ProjectsWrapper = styled.div`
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

const ProjectSection = styled.section`
     opacity: 0; /* Initial state for animation */
  margin-bottom: 3rem;
  padding: 2rem;
  background-color: #f9f9f9; 
  border-radius: 8px;
    animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
`;

const ProjectHeader = styled.div`
  margin-bottom: 1rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.5rem 0;
`;

const TechStack = styled.p`
  font-style: italic;
  color: #666;
  margin: 0;
`;

const DescriptionList = styled.ul`
  list-style-type: disc;
  padding-left: 20px;
  line-height: 1.6;
`;

const DescriptionItem = styled.li`
  margin-bottom: 0.75rem;
  color: #444;
`;

const LinkContainer = styled.div`
  margin-top: 1rem;
  a {
    margin-right: 1rem;
    font-weight: bold;
    color: #2d622fff;
    text-decoration: none; /* Remove default underline */
    position: relative; /* Required for positioning the pseudo-element */
    padding-bottom: 4px; /* Add space for the underline */

    /* New animated underline */
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: #2d622fff;
      transform: scaleX(0); /* Start scaled to 0 (invisible) */
      transform-origin: center; /* Animation grows from the center */
      transition: transform 0.3s ease-out;
    }

    /* On hover, scale the underline to its full width */
    &:hover::after {
      transform: scaleX(1);
    }
  }
`;

// --- Component ---

const Projects: React.FC = () => {
  return (
    <ProjectsWrapper>
      <PageTitle>Projects</PageTitle>

      {/* --- Small Nail Salon Business Website --- */}
      <ProjectSection style={{animationDelay: '0.3s'}}>
        <ProjectHeader>
          <ProjectTitle>Nail Salon Website</ProjectTitle>
          <TechStack>Tech Stack: React, TypeScript, Node.js, Express, PostgreSQL</TechStack>
        </ProjectHeader>
        <DescriptionList>
          <DescriptionItem>Developed a full-stack web application for Dani's Dream Nails, a small business on campus.</DescriptionItem>
          <DescriptionItem>Implemented an appointment booking system and security deposit i-frame.</DescriptionItem>
          <DescriptionItem>Designed a responsive and accessible user interface with reusable React components for product listings and detail pages.</DescriptionItem>
        </DescriptionList>
        <LinkContainer>
          <a href="https://github.com/maddiejin/danis-dream-nails" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
        </LinkContainer>
      </ProjectSection>

      {/* --- Resume --- */}
      <ProjectSection style={{animationDelay: '0.5s'}}>
        <ProjectHeader>
          <ProjectTitle>Interactive Personal Resume</ProjectTitle>
          <TechStack>Tech Stack: React, TypeScript, Styled-Components, Vercel</TechStack>
        </ProjectHeader>
        <DescriptionList>
          <DescriptionItem>Built and deployed this personal resume website from scratch to showcase my skills in modern front-end development.</DescriptionItem>
          <DescriptionItem>Created a component-based architecture for maintainability and scalability, ensuring a DRY (Don't Repeat Yourself) codebase.</DescriptionItem>
          <DescriptionItem>Implemented responsive design principles using media queries to provide an optimal viewing experience on all devices.</DescriptionItem>
        </DescriptionList>
        <LinkContainer>
          <a href="https://github.com/maddiejin/mp-3" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
        </LinkContainer>
      </ProjectSection>

      {/* --- JavaScript Calculator Project --- */}
      <ProjectSection style={{animationDelay: '0.7s'}}>
        <ProjectHeader>
          <ProjectTitle>JavaScript Calculator</ProjectTitle>
          <TechStack>Tech Stack: React, TypeScript, Styled-Components</TechStack>
        </ProjectHeader>
        <DescriptionList>
          <DescriptionItem>A simple, functional calculator built as a requirement for this web development project.</DescriptionItem>
          <DescriptionItem>Uses React Hooks (`useState`) for state management and styled-components for conditional styling of the output.</DescriptionItem>
        </DescriptionList>
        <Calculator />
      </ProjectSection>

    </ProjectsWrapper>
  );
};

export default Projects;