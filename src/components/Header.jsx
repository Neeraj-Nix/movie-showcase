import React from 'react';

const Header = ({ title = "Movie Showcase" }) => {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>{title}</h1>
      <nav style={styles.nav}>
        <a href="#" style={styles.link}>Home</a>
        <a href="#movies-section" style={styles.link}>Movies</a>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '70px',
    background: 'linear-gradient(135deg, rgba(100,108,255,0.12) 0%, rgba(72,61,139,0.2) 100%)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 2rem',
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: '700',
    margin: 0,
    background: 'linear-gradient(to right, #fff, #a5a5a5)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  nav: { display: 'flex', gap: '1.5rem' },
  link: { 
    color: '#fff', 
    textDecoration: 'none', 
    opacity: 0.8, 
    fontWeight: 500,
    transition: 'opacity 0.2s'
  },
};

export default Header;