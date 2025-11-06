// src/components/common/Navbar/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../../utils/constants';
import styles from './Navbar.module.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <img src="/mediashvark_logo.png" alt="MediaShvark Logo" />
      </div>
      <div className={styles.links}>
        <Link 
          to={ROUTES.VIDEOS} 
          className={location.pathname === ROUTES.VIDEOS ? styles.active : ''}
        >
          Long videos
        </Link>
        <Link 
          to={ROUTES.SHORTS} 
          className={location.pathname === ROUTES.SHORTS ? styles.active : ''}
        >
          Short videos
        </Link>
      </div>
      <div className={styles.username}>
        Username
      </div>
    </nav>
  );
};

export default Navbar;