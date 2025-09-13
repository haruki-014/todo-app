import React from 'react';
import './style.css';

interface HamburgerMenuProps {
  onToggle: () => void;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({
  onToggle
}) => {
  return (
    <button 
      className="hamburger-menu"
      onClick={onToggle}
      aria-label="メニューを開く"
    >
      <span className="hamburger-line"></span>
      <span className="hamburger-line"></span>
      <span className="hamburger-line"></span>
    </button>
  );
};

export default HamburgerMenu; 