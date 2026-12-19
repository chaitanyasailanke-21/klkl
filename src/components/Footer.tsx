import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm flex-wrap">
          <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
            eco
          </span>
          <span className="font-headline text-title-md text-light-on-surface">SolaVessel</span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            · Paper pulp, bamboo &amp; sugarcane drinkware
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md font-mono text-mono-md text-light-on-surface-variant">
          <span>FSC Pulp</span>
          <span>PFAS-Free</span>
          <span>Curbside Recyclable</span>
        </div>
      </div>
    </footer>
  );
};
