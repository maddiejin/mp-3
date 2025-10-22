import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Nav from './Nav';
import Footer from './Footer';
import styled from 'styled-components';

// Styled component for the main content area
const Main = styled.main`
  padding: 1rem;
  @media (min-width: 1001px) {
    width: 70%; 
  }
  @media (max-width: 1000px) {
    width: 100%; 
  }
`;

const AppWrapper = styled.div`
  display: flex;
  
  /* Default to a column layout */
  flex-direction: column; 
  
  /* For larger screens, switch to a row layout */
  @media (min-width: 751px) {
    flex-direction: row;
    min-height: calc(100vh - 160px); // Adjust 160px to match your header/footer height
  }
`;

const Layout: React.FC = () => {
  return (
    <>
      <Header />
      <AppWrapper>
        <Nav />
        <Main>
          <Outlet /> 
        </Main>
      </AppWrapper>
      <Footer />
    </>
  );
};

export default Layout;