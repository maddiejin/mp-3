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

const ExperienceWrapper = styled.div`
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

const JobSection = styled.section`
    opacity: 0; /* Initial state for animation */
  margin-bottom: 3rem;
  padding: 1.5rem;
  background-color: #f9f9f9;
  border-radius: 8px;
    animation: ${floatUp} 0.6s ease-out forwards; /* Apply floatUp animation */
`;

const JobHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  flex-wrap: wrap; 
`;

const JobTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

const CompanyInfo = styled.p`
  font-size: 1.1rem;
  color: #555;
  margin: 0.25rem 0 0 0;
`;

const Dates = styled.p`
  font-style: italic;
  color: #666;
  text-align: right;
  flex-shrink: 0; 
  padding-left: 1rem;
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


// --- Component ---

const Experience: React.FC = () => {
  return (
    <ExperienceWrapper>
      <PageTitle>Work Experience</PageTitle>

      {/* --- Chewy --- */}
      <JobSection style={{animationDelay: '0.3s'}}>
        <JobHeader>
          <div>
            <JobTitle>Full-Stack Software Engineering Intern</JobTitle>
            <CompanyInfo>Chewy - Boston, MA</CompanyInfo>
          </div>
          <Dates>06/2025 - 08/2025</Dates>
        </JobHeader>
        <DescriptionList>
          <DescriptionItem>Owned the full life cycle of a compliance-driven feature for the Pet Insurance team, enabling users to download provider-specific sample policies prior to purchase.</DescriptionItem>
          <DescriptionItem>Designed and implemented a scalable REST API with safe rollout via feature flags, vendor flexibility, and maintainable architecture.</DescriptionItem>
          <DescriptionItem>Built custom, reusable React components and hooks to handle complex state management and accessibility for multi-layer modal workflows.</DescriptionItem>
          <DescriptionItem>Collaborated cross-functionally with product, design, and UX engineering to refine user flows and resolve edge cases.</DescriptionItem>
          <DescriptionItem>Conducted end-to-end testing using Playwright and Jenkins; triaged UAT bugs and documented architecture for future maintainers.</DescriptionItem>
        </DescriptionList>
      </JobSection>
      
      {/* --- Spark! --- */}
      <JobSection style={{animationDelay: '0.5s'}}>
        <JobHeader>
          <div>
            <JobTitle>Project Manager</JobTitle>
            <CompanyInfo>Boston University Spark! - Boston, MA</CompanyInfo>
          </div>
          <Dates>09/2024 - Present</Dates>
        </JobHeader>
        <DescriptionList>
          <DescriptionItem>Led six cross-functional teams of software engineers and designers in delivering socially conscious AI and web applications from concept to launch.</DescriptionItem>
          <DescriptionItem>Oversaw agile workflows using Jira and Kanban, driving on-time delivery and clear sprint prioritization.</DescriptionItem>
          <DescriptionItem>Navigated students through the use of advanced tech stacks including Next.js, Firebase, Supabase, Astro, and Clerk.</DescriptionItem>
          <DescriptionItem>Directed development of an e-waste calculator and a proof-of-concept AI model, along with other projects, aligning technical execution with stakeholder goals.</DescriptionItem>
        </DescriptionList>
      </JobSection>
      
      {/* --- Minds Matter Bay Area --- */}
      <JobSection style={{animationDelay: '0.7s'}}>
        <JobHeader>
          <div>
            <JobTitle>Software Engineering Intern</JobTitle>
            <CompanyInfo>Minds Matter Bay Area – San Francisco, CA</CompanyInfo>
          </div>
          <Dates>05/2024 – 09/2024</Dates>
        </JobHeader>
        <DescriptionList>
          <DescriptionItem>Built Retool-based internal tools to automate attendance tracking and onboarding, improving site efficiency and scalability.</DescriptionItem>
          <DescriptionItem>Designed and optimized database schemas for operational data, using SOQL and SQL to improve query performance.</DescriptionItem>
          <DescriptionItem>Created dynamic reporting dashboards, enabling data-driven decision-making for leadership.</DescriptionItem>
        </DescriptionList>
      </JobSection>

    </ExperienceWrapper>
  );
};

export default Experience;