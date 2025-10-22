// In src/pages/Education.tsx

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

const EducationWrapper = styled.div`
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

const SchoolSection = styled.section`
  opacity: 0;
  margin-bottom: 3rem;
  padding: 1.5rem;
  background-color: #f9f9f9;
  border-radius: 8px;
  animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
  animation-delay: 0.3s;  /* Slight delay for staggered effect */
`;

const SchoolHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  flex-wrap: wrap; // Allows wrapping on small screens
`;

const SchoolName = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
`;

const Dates = styled.p`
  font-style: italic;
  color: #666;
`;

const DegreeInfo = styled.p`
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const DetailsList = styled.ul`
  list-style-type: none;
  padding-left: 0;
  margin-bottom: 1.5rem;
`;

const DetailItem = styled.li`
  margin-bottom: 0.5rem;
  strong {
    margin-right: 0.5em;
  }
`;

const SubSection = styled.div`
  h4 {
    font-size: 1.1rem;
    color: #444;
    border-bottom: 1px solid #ddd;
    padding-bottom: 0.25rem;
    margin-bottom: 0.75rem;
  }
  ul {
    list-style-type: disc;
    padding-left: 20px;
  }
`;

const Education: React.FC = () => {
  return (
    <EducationWrapper>
      <PageTitle>Educational Background</PageTitle>

      <SchoolSection>
        <SchoolHeader>
          <SchoolName>Boston University</SchoolName>
          <Dates>Boston, MA | Jan 2023 – May 2026</Dates>
        </SchoolHeader>
        <DegreeInfo>
          B.A., Computer Science
        </DegreeInfo>
        
        <DetailsList>
          <DetailItem><strong>GPA:</strong> 3.4</DetailItem>
          <DetailItem><strong>Minor:</strong> Linguistics</DetailItem>
        </DetailsList>

        <SubSection>
          <h4>Relevant Coursework</h4>
          <ul>
            <li>CAS CS 411 – Software Engineering</li>
            <li>CAS CS 460 – Database Management Systems</li>
            <li>CAS CS 412 – Full Stack Web Development</li>
            <li>CAS CS 440 – Introduction to AI</li>
          </ul>
        </SubSection>

        <SubSection>
          <h4>Honors & Awards</h4>
          <ul>
            <li>Dean’s List (Spring 2023, Spring 2024)</li>
            <li>Dean’s Circle (Fall 2023)</li>
          </ul>
        </SubSection>
      </SchoolSection>

    </EducationWrapper>
  );
};

export default Education;