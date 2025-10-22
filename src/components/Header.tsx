import React from 'react';
import styled from 'styled-components';

const HeaderWrapper = styled.header`
  padding: 1.5rem 2rem; 
  background-color: #2d622fff;
  color: #f9f9f9; 
  display: flex;
  
  /* Responsive alignment */
  @media (max-width: 750px) {
    justify-content: center;
    text-align: center;
  }
  @media (min-width: 751px) {
    justify-content: flex-start;
  }
`;

const Title = styled.h1`
  margin: 0;
  font-size: 2.5rem;
  font-family: 'Playball', cursive;
  font-weight: 400;
  line-height: 1;
`;

const Subtitle = styled.p`
  margin: 0.25rem 0 0 2px;
  font-family: 'Georgia', serif;
  font-size: 0.9rem;
  letter-spacing: 1px; 
  opacity: 0.8; 
`;


const Header: React.FC = () => {
  return (
    <HeaderWrapper>
      <div> {/* Wrapper div to group title and subtitle */}
        <Title>Madelyn Jin</Title> 
        <Subtitle>Online Resume</Subtitle> 
      </div>
    </HeaderWrapper>
  );
};

export default Header;