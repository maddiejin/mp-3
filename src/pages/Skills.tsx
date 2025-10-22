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

const SkillsWrapper = styled.div`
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

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const SkillCategory = styled.div`
    opacity: 0; /* Initial state for animation */
  padding: 1.5rem;
  background-color: #f9f9f9;
  border-radius: 8px;
    animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */

`;

const CategoryTitle = styled.h3`
  font-size: 1.3rem;
  color: #333333;
  border-bottom: 1px solid #ddd;
  padding-bottom: 0.5rem;
  margin-top: 0;
`;

const SkillList = styled.ul`
  list-style-type: none;
  padding: 0;
`;

const SkillItem = styled.li`
  margin-bottom: 0.5rem;
  color: #444;
`;


// --- Component ---

const Skills: React.FC = () => {
  return (
    <SkillsWrapper>
      <PageTitle>Technical Skills</PageTitle>
      <SkillsGrid>

        <SkillCategory style={{animationDelay: '0.3s'}}>
          <CategoryTitle>Programming Languages</CategoryTitle>
          <SkillList>
            <SkillItem>JavaScript (ES6+)</SkillItem>
            <SkillItem>TypeScript</SkillItem>
            <SkillItem>Java</SkillItem>
            <SkillItem>Python</SkillItem>
            <SkillItem>SQL</SkillItem>
            <SkillItem>HTML & CSS</SkillItem>
            <SkillItem>SOQL</SkillItem>
          </SkillList>
        </SkillCategory>

        <SkillCategory style={{animationDelay: '0.5s'}}>
          <CategoryTitle>Frameworks & Libraries</CategoryTitle>
          <SkillList>
            <SkillItem>React</SkillItem>
            <SkillItem>Spring Boot</SkillItem>
            <SkillItem>Pandas</SkillItem>
            <SkillItem>NumPy/SciPy</SkillItem>
          </SkillList>
        </SkillCategory>
        
        <SkillCategory style={{animationDelay: '0.7s'}}>
          <CategoryTitle>Databases</CategoryTitle>
          <SkillList>
            <SkillItem>MySQL</SkillItem>
            <SkillItem>AWS Athena</SkillItem>
            <SkillItem>MongoDB</SkillItem>
            <SkillItem>PostgreSQL</SkillItem>
            <SkillItem>SQLite</SkillItem>
          </SkillList>
        </SkillCategory>

        <SkillCategory style={{animationDelay: '0.9s'}}>
          <CategoryTitle>DevOps & Tools</CategoryTitle>
          <SkillList>
            <SkillItem>Docker</SkillItem>
            <SkillItem>Kubernetes</SkillItem>
            <SkillItem>Git & GitHub</SkillItem>
            <SkillItem>Jenkins</SkillItem>
            <SkillItem>CI/CD</SkillItem>
            <SkillItem>Gradle</SkillItem>
          </SkillList>
        </SkillCategory>
        
        <SkillCategory style={{animationDelay: '1.1s'}}>
          <CategoryTitle>Development & Testing</CategoryTitle>
          <SkillList>
            <SkillItem>Jira</SkillItem>
            <SkillItem>Playwright</SkillItem>
            <SkillItem>Retool</SkillItem>
            <SkillItem>Postman</SkillItem>
            <SkillItem>VS-Code</SkillItem>
            <SkillItem>Cursor</SkillItem>
          </SkillList>
        </SkillCategory>

        <SkillCategory style={{animationDelay: '1.3s'}}>
          <CategoryTitle>Spoken/Signed Languages</CategoryTitle>
          <SkillList>
            <SkillItem>English (Native)</SkillItem>
            <SkillItem>Mandarin (Fluent)</SkillItem>
            <SkillItem>ASL (Professional)</SkillItem>
          </SkillList>
        </SkillCategory>

      </SkillsGrid>
    </SkillsWrapper>
  );
};

export default Skills;