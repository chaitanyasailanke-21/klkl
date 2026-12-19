import React, { useRef, useState } from 'react';
import { IMAGES, LIFECYCLE_STEPS, MATERIALS, VESSELS, VESSEL_ORDER } from '../data/catalog';
import { useSolaVessel } from '../store/SolaVesselContext';
import type { MaterialTabKey } from '../types';
import { ResilientImage } from '../components/ResilientImage';

export const StorefrontPage: React.FC = () => {
  const { addToBag, navigate } = useSolaVessel();
  const [cupPackSize, setCupPackSize] = useState<6 | 12>(6);
  const [activeMaterial, setActiveMaterial] = useState<MaterialTabKey>('pulp');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleMaterialKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIdx = (idx + 1) % MATERIALS.length;
      setActiveMaterial(MATERIALS[nextIdx].key);
      tabRefs.current[nextIdx]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIdx = (idx - 1 + MATERIALS.length) % MATERIALS.length;
      setActiveMaterial(MATERIALS[prevIdx].key);
      tabRefs.current[prevIdx]?.focus();
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentMaterial =
    MATERIALS.find((m) => m.key === activeMaterial) ?? MATERIALS[0];

  return (
    <main className="flex-1">
      {/* 2-Column Editorial Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1 rounded bg-light-surface-variant text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm"
            >
              <span
                className="material-symbols-outlined text-body-sm text-light-primary"
                aria-hidden="true"
              >
                recycling
              </span>
              <span>Paper pulp · Bamboo · Sugarcane</span>
            </span>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Plant-fiber vessels for daily hydration and morning coffee.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Molded from unbleached paper pulp, pressed bamboo, and sugarcane bagasse. Built to be
              washed and reused every day, then recycled curbside without plastic waste.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => scrollToSection('vessels')}
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer"
              >
                Shop daily vessels
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('comparison')}
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline hover:bg-light-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer"
              >
                Compare 500 ml vs 1 L
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-sm">
              <ResilientImage
                src={IMAGES.heroDailyKit}
                alt="500 ml and 1 L reusable plant-fiber water bottles beside reusable paper coffee cups on a warm oat surface"
                fallbackLabel="Zero-plastic daily kit"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
              <figcaption className="pt-gutter-sm px-gutter-xs flex items-center justify-between gap-gutter-md border-t border-light-outline-variant mt-gutter-sm">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  The 3-piece zero-plastic daily kit
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  500 ml · 1 L · 12 oz
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Side-by-Side Product Cards */}
      <section id="vessels" className="max-w-7xl mx-auto px-page-margin py-12 lg:py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Core collection
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Compare commuter and studio bottle capacities side by side, or stock up on reusable
              paper coffee cups.
            </p>
          </div>
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            3 vessels · 100% curbside recyclable
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-gutter-lg">
          {VESSEL_ORDER.map((key) => {
            const product = VESSELS[key];
            const isCups = key === 'cups';
            const selectedPack = isCups
              ? product.packOptions?.find((p) => p.size === cupPackSize) ?? product.packOptions![0]
              : null;
            const displayPrice = selectedPack ? selectedPack.price : product.price;
            const addName = selectedPack ? selectedPack.name : product.shortName;
            const addId = selectedPack ? `cups-${selectedPack.size}` : product.key;

            return (
              <article
                key={key}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md transition-transform duration-state-change hover:-translate-y-0.5"
              >
                <div className="flex flex-col gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => navigate('product-detail', { vessel: key })}
                    className="w-full aspect-[4/3] bg-light-surface-container rounded-sm overflow-hidden border border-light-outline-variant cursor-pointer block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    aria-label={`View details and eco-impact for ${product.title}`}
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.alt}
                      fallbackLabel={product.title}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <header className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => navigate('product-detail', { vessel: key })}
                        className="font-title text-title-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change text-left cursor-pointer"
                      >
                        {product.title}
                      </button>
                      <span className="px-gutter-sm py-1 rounded bg-light-surface-variant text-light-on-surface-variant font-mono text-mono-md tabular-nums shrink-0">
                        {product.capacityLabel}
                      </span>
                    </div>
                    <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {isCups
                        ? `Pack of ${cupPackSize} · Pulp & Sugarcane`
                        : product.metaLine}
                    </p>
                  </header>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {product.cardDescription}
                  </p>

                  {isCups ? (
                    <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Pack size
                      </span>
                      <div className="inline-flex rounded border border-light-outline-variant bg-light-surface-container p-0.5">
                        {product.packOptions?.map((opt) => {
                          const active = opt.size === cupPackSize;
                          return (
                            <button
                              key={opt.size}
                              type="button"
                              onClick={() => setCupPackSize(opt.size)}
                              className={`px-gutter-sm py-1 rounded-sm font-mono text-mono-md tabular-nums transition-colors duration-state-change cursor-pointer ${
                                active
                                  ? 'bg-light-surface-container-lowest text-light-on-surface'
                                  : 'text-light-on-surface-variant hover:text-light-on-surface'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <ul className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                      <li className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant">
                        <span>Reuse rating</span>
                        <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                          {product.reuseRating}
                        </span>
                      </li>
                      <li className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant">
                        <span>End of life</span>
                        <span className="font-mono text-mono-md text-light-on-surface">
                          {product.endOfLifeShort}
                        </span>
                      </li>
                    </ul>
                  )}
                </div>

                <footer className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-title-lg text-light-on-surface font-bold tabular-nums">
                    ₹{displayPrice}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      addToBag({
                        id: addId,
                        vesselKey: key,
                        name: addName,
                        price: displayPrice,
                        subtitle: product.subtitleShort,
                        image: product.image,
                      })
                    }
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      add_shopping_cart
                    </span>
                    <span>Add to bag</span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>

        {/* Side-by-Side Capacity Quick Comparison */}
        <div
          id="comparison"
          className="mt-gutter-xl bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-center"
        >
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Bottle size guide
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Both bottles share the same 42 mm wide mouth and leakproof cap.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('product-detail', { vessel: '500ml' })}
            className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded p-gutter-md flex items-center justify-between gap-gutter-md text-left transition-colors duration-state-change cursor-pointer"
          >
            <div>
              <p className="font-title text-title-md text-light-on-surface">500 ml Commuter</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Fits cupholders &amp; coat pockets
              </p>
            </div>
            <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0">
              195 × 68 mm
            </span>
          </button>
          <button
            type="button"
            onClick={() => navigate('product-detail', { vessel: '1l' })}
            className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded p-gutter-md flex items-center justify-between gap-gutter-md text-left transition-colors duration-state-change cursor-pointer"
          >
            <div>
              <p className="font-title text-title-md text-light-on-surface">1 L Studio</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Half the refills at your desk
              </p>
            </div>
            <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0">
              248 × 84 mm
            </span>
          </button>
        </div>
      </section>

      {/* Interactive Raw Materials Breakdown */}
      <section
        id="materials"
        className="border-t border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-page-margin py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Three plant fibers, zero synthetic resin.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Inspect each raw material we press into our bottles and coffee cups. Every layer is
              selected for high wet strength and clean curbside pulping.
            </p>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg">
            <div
              role="tablist"
              aria-label="Material origins"
              className="flex flex-wrap items-center gap-gutter-sm border-b border-light-outline-variant"
            >
              {MATERIALS.map((mat, idx) => {
                const selected = mat.key === activeMaterial;
                return (
                  <button
                    key={mat.key}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    id={`tab-${mat.key}`}
                    type="button"
                    aria-selected={selected}
                    aria-controls={`panel-${mat.key}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveMaterial(mat.key)}
                    onKeyDown={(e) => handleMaterialKeyDown(e, idx)}
                    className={`px-gutter-md py-3 border-b-2 font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'border-light-primary text-light-primary'
                        : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {mat.tabLabel}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${currentMaterial.key}`}
              aria-labelledby={`tab-${currentMaterial.key}`}
              tabIndex={0}
              className="pt-gutter-lg flex flex-col gap-gutter-md"
            >
              <h3 className="font-title text-title-lg text-light-on-surface">
                {currentMaterial.heading}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {currentMaterial.body}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                <div>
                  <span className="font-label text-label-sm text-light-on-surface-variant block">
                    {currentMaterial.stat1Label}
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface">
                    {currentMaterial.stat1Value}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm text-light-on-surface-variant block">
                    {currentMaterial.stat2Label}
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {currentMaterial.stat2Value}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Circularity Lifecycle Bar */}
      <section id="lifecycle" className="max-w-7xl mx-auto px-page-margin py-12 lg:py-section">
        <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Designed to return cleanly
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Every vessel is built for months of daily rinsing, then effortless recycling.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-light-outline-variant rounded bg-light-surface-container-lowest divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant">
          {LIFECYCLE_STEPS.map((step) => (
            <div key={step.title} className="p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary"
                aria-hidden="true"
              >
                {step.icon}
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">{step.title}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
