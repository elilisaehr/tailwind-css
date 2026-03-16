// index.jsx — Entry point. Connects React to the #root div in index.html.

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const savedTheme = localStorage.getItem('theme'); // "dark" | "light" | null
const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches;
const initialTheme = savedTheme ?? (prefersDark ? 'dark' : 'light');

if (initialTheme === 'dark') {
    document.documentElement.dataset.theme = 'dark';
} else {
    document.documentElement.removeAttribute('data-theme');
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
