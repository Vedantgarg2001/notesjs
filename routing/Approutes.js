import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from '../Home';
import About from '../About';

// Lazy-load Contact
const Contact = lazy(() => import('../Contact'));

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route
        path="/contact"
        element={
          <Suspense fallback={<div>Loading Contact Page...</div>}>
            <Contact />
          </Suspense>
        }
      />
    </Routes>
  );
};

export default AppRoutes;

