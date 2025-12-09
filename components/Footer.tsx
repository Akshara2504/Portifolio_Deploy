import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-slate-950 text-center border-t border-slate-800">
      <div className="container mx-auto px-6">
        <p className="text-slate-500 mb-2">
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
        </p>
        <p className="text-xs text-slate-600">
            Designed with React, Tailwind & Passion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;