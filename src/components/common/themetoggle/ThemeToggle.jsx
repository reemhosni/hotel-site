// src/components/ThemeToggle/ThemeToggle.jsx

import React from 'react';
import { useTheme } from '@/context/ThemeContext.jsx'; // Using the '@' alias is great!
import styles from './ThemeToggle.module.css';

const ThemeToggle = () => {
  // Use our custom hook to get the current theme and the toggle function
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={styles.toggleButton}
      aria-label="Toggle theme"
    >
      <div>
        {theme === 'light' ? '🌙' : '☀️'}
      </div>
    </button>
  );
};

export default ThemeToggle;
