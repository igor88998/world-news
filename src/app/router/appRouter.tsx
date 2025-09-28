import { BrowserRouter, Route, Routes } from 'react-router-dom';

import React from 'react';

import { HomePage } from '@/pages/home';

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
};
