import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const NavWrapper = styled.nav`
  background: #f4f4f4;
  padding: 1rem;

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
  }

  li a {
    text-decoration: none;
    color: #333;
    padding: 0.5rem 1rem;
    display: block;
    font: 1.6rem Georgia, sans-serif;
    color: #2d622fff;
  }

  // Responsive layout for navigation
  @media (max-width: 750px) {
    width: 100%; // Occupy 100% width on small screens 
    ul {
      flex-direction: row; // Horizontal layout
      justify-content: space-around;
    }
  }
  @media (min-width: 751px) {
    width: 30%; // Should not exceed 30% width on large screens 
    ul {
      flex-direction: column; // Vertical layout 
    }
  }
`;

const Nav: React.FC = () => {
  return (
    <NavWrapper>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/education">Education</Link></li>
        <li><Link to="/experience">Experience</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        
      </ul>
    </NavWrapper>
  );
};

export default Nav;