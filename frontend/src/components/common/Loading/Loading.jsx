// src/components/common/Loading/Loading.jsx
import React from 'react';
import styles from './Loading.module.css';

const Loading = ({ 
  text = "Loading..." 
}) => {
  return (
    <div className={styles.loading}>
      <div className={styles.spinner}></div>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );
};

export default Loading;