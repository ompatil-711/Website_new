import React from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import Home from './home/Home';

createRoot(document.getElementById('root')).render(<React.StrictMode><MotionConfig reducedMotion="never"><Home /></MotionConfig></React.StrictMode>);
