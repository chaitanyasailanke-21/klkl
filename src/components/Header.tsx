import React from 'react';
import { useSolaVessel } from '../store/SolaVesselContext';

export const Header: React.FC = () => {
  const { route, bagCount, bagOpen, setBagOpen, navigate } = useSolaVessel();

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
        <button
          type="button"
          onClick={() => navigate('storefront')}
          className="inline-flex items-center gap-gutter-sm text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span
            className="material-symbols-outlined text-title-lg text-light-primary"
            aria-hidden="true"
          >
            eco
          </span>
          <span className="font-headline text-headline-md text-light-on-surface">
            SolaVessel
          </span>
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          <button
            type="button"
            onClick={() => navigate('storefront')}
            className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
              route === 'storefront'
                ? 'text-light-primary border-b-2 border-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent'
            }`}
          >
            Vessels
          </button>
          <button
            type="button"
            onClick={() => navigate('product-detail')}
            className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
              route === 'product-detail'
                ? 'text-light-primary border-b-2 border-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent'
            }`}
          >
            Eco-impact
          </button>
          <button
            type="button"
            onClick={() => navigate('rewards')}
            className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
              route === 'rewards'
                ? 'text-light-primary border-b-2 border-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent'
            }`}
          >
            Rewards
          </button>
          <button
            type="button"
            onClick={() => navigate('order-confirmation')}
            className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
              route === 'order-confirmation'
                ? 'text-light-primary border-b-2 border-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent'
            }`}
          >
            Orders
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            aria-label="Open shopping bag"
            aria-expanded={bagOpen}
            aria-controls="bag-drawer"
            onClick={() => setBagOpen(!bagOpen)}
            className="relative inline-flex items-center gap-gutter-xs px-gutter-md h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_bag
            </span>
            <span className="font-label text-label-md">Bag</span>
            <span
              role="status"
              className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm tabular-nums"
            >
              {bagCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Row */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-between border-t border-light-outline-variant px-page-margin h-11 overflow-x-auto gap-gutter-md"
      >
        <button
          type="button"
          onClick={() => navigate('storefront')}
          className={`font-label text-label-md whitespace-nowrap shrink-0 h-full border-b-2 ${
            route === 'storefront'
              ? 'text-light-primary border-light-primary'
              : 'text-light-on-surface-variant border-transparent'
          }`}
        >
          Vessels
        </button>
        <button
          type="button"
          onClick={() => navigate('product-detail')}
          className={`font-label text-label-md whitespace-nowrap shrink-0 h-full border-b-2 ${
            route === 'product-detail'
              ? 'text-light-primary border-light-primary'
              : 'text-light-on-surface-variant border-transparent'
          }`}
        >
          Eco-impact
        </button>
        <button
          type="button"
          onClick={() => navigate('rewards')}
          className={`font-label text-label-md whitespace-nowrap shrink-0 h-full border-b-2 ${
            route === 'rewards'
              ? 'text-light-primary border-light-primary'
              : 'text-light-on-surface-variant border-transparent'
          }`}
        >
          Rewards
        </button>
        <button
          type="button"
          onClick={() => navigate('order-confirmation')}
          className={`font-label text-label-md whitespace-nowrap shrink-0 h-full border-b-2 ${
            route === 'order-confirmation'
              ? 'text-light-primary border-light-primary'
              : 'text-light-on-surface-variant border-transparent'
          }`}
        >
          Orders
        </button>
      </nav>
    </header>
  );
};
