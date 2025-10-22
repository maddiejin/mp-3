import React from 'react';
import styled from 'styled-components';

const FooterWrapper = styled.footer`
  text-align: center;
  padding: 1rem;
  background-color: #333;
  color: white;
  width: 100%;
`;

const Footer: React.FC = () => {
  return (
    <FooterWrapper>
      {/* Copyright statement with logo and credits link */}
      <p>&copy; 2025 Madelyn Jin - <a href="#" style={{ color: 'white' }}>Credits</a></p>
    </FooterWrapper>
  );
};

export default Footer;