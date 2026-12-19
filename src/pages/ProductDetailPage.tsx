import React, { useState } from 'react';
import { MANUFACTURING_STAGES, VESSELS, VESSEL_ORDER } from '../data/catalog';
import { useSolaVessel } from '../store/SolaVesselContext';
import type { ImpactHorizonKey, VesselKey } from '../types';
import { ResilientImage } from '../components/ResilientImage';

const HORIZON_MULTIPLIERS: Record<ImpactHorizonKey, { label: string; months: number }> = {
  '1m': { label: '1 Month', months: 1 },
  '6m': { label: '6 Months', months: 6 },
  '1y': { label: '1 Year', months: 12 },
};

const VESSEL_PILL_LABELS: Record<VesselKey, string> = {
  '500ml': '500 ml Bottle',
  '1l': '1 L Bottle',
  cups: 'Cups (6-pack)',
};

const VESSEL_THUMB_LABELS: Record<VesselKey, string> = {
  '500ml': '500 ml Bottle',
  '1l': '1 L Bottle',
  cups: '12 oz Cups',
};

export const ProductDetailPage: React.FC = () => {
  const { selectedVessel, setSelectedVessel, addToBag, navigate } = useSolaVessel();
  const [qty, setQty] = useState(1);
  const [horizon, setHorizon] = useState<ImpactHorizonKey>('1y');

  const vessel = VESSELS[selectedVessel];
  const mult = HORIZON_MULTIPLIERS[horizon].months;
  const avoidedTotal = vessel.impactPerMonth.avoided * mult;
  const plasticTotal = (vessel.impactPerMonth.plasticKg * mult).toFixed(1);
  const carbonPct = vessel.impactPerMonth.carbonPct;

  const handleAddToBag = () => {
    addToBag(
      {
        id: selectedVessel === 'cups' ? 'cups-6' : selectedVessel,
        vesselKey: selectedVessel,
        name: vessel.shortName,
        price: vessel.price,
        subtitle: vessel.subtitleShort,
        image: vessel.image,
      },
      qty
    );
  };

  return (
    <main className="flex-1">
      {/* Contextual Back Navigation */}
      <div className="max-w-7xl mx-auto px-page-margin pt-gutter-lg">
        <button
          type="button"
          onClick={() => navigate('storefront')}
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to all vessels</span>
        </button>
      </div>

      {/* Product Detail Split */}
      <section className="max-w-7xl mx-auto px-page-margin py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Product Gallery & Vessel Switcher */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-sm">
            <ResilientImage
              src={vessel.image}
              alt={vessel.alt}
              fallbackLabel={vessel.title}
              className="w-full aspect-[4/3] object-cover rounded-sm"
            />
          </figure>

          <div className="grid grid-cols-3 gap-gutter-sm">
            {VESSEL_ORDER.map((key) => {
              const item = VESSELS[key];
              const active = key === selectedVessel;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedVessel(key)}
                  className={`bg-light-surface-container-lowest border rounded p-gutter-xs flex flex-col gap-gutter-xs text-left transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'border-light-primary'
                      : 'border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={VESSEL_THUMB_LABELS[key]}
                    fallbackLabel={item.capacityLabel}
                    className="w-full aspect-[4/3] object-cover rounded-sm"
                  />
                  <span
                    className={`font-mono text-mono-md px-1 tabular-nums ${
                      active ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {VESSEL_THUMB_LABELS[key]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Product Specs & Purchase Controls */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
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
                <span>100% Curbside Recyclable</span>
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant">
                {vessel.originTag}
              </span>
            </div>

            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {vessel.detailName}
            </h1>

            <div className="flex flex-wrap items-baseline gap-gutter-md">
              <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
                ₹{vessel.price}
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                {vessel.specLine}
              </span>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty pt-gutter-xs">
              {vessel.detailDescription}
            </p>
          </div>

          {/* Variant Selector */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Select vessel</span>
            <div className="grid grid-cols-3 gap-gutter-sm">
              {VESSEL_ORDER.map((key) => {
                const active = key === selectedVessel;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedVessel(key)}
                    className={`px-gutter-sm sm:px-gutter-md py-2.5 rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    {VESSEL_PILL_LABELS[key]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Add to Bag */}
          <div className="flex items-center gap-gutter-md pt-gutter-xs">
            <div className="inline-flex items-center border border-light-outline-variant rounded bg-light-surface-container-lowest">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-11 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  remove
                </span>
              </button>
              <span className="w-10 text-center font-mono text-mono-md text-light-on-surface tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-11 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add_shopping_cart
              </span>
              <span>Add to bag — ₹{vessel.price * qty}</span>
            </button>
          </div>

          {/* 4-Cell Architectural Specs */}
          <div className="grid grid-cols-2 border border-light-outline-variant rounded bg-light-surface-container-lowest divide-x divide-y divide-light-outline-variant">
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Dimensions
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {vessel.dims}
              </span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">Lining</span>
              <span className="font-mono text-mono-md text-light-on-surface">{vessel.lining}</span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">Care</span>
              <span className="font-mono text-mono-md text-light-on-surface">{vessel.care}</span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                End of life
              </span>
              <span className="font-mono text-mono-md text-light-on-surface">{vessel.eol}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Eco-Impact Section */}
      <section
        id="eco-impact"
        className="border-t border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-page-margin py-12 lg:py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Measured eco-impact
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Estimated savings when replacing single-use plastic bottles or poly-lined disposable
                cups with one reusable plant-fiber vessel.
              </p>
            </div>

            {/* Timeframe Switcher */}
            <div className="inline-flex items-center gap-gutter-xs p-1 rounded bg-light-surface-container border border-light-outline-variant self-start">
              {(['1m', '6m', '1y'] as const).map((hKey) => {
                const active = horizon === hKey;
                return (
                  <button
                    key={hKey}
                    type="button"
                    onClick={() => setHorizon(hKey)}
                    className={`px-gutter-md py-1.5 rounded-sm font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                        : 'text-light-on-surface-variant hover:text-light-on-surface border border-transparent'
                    }`}
                  >
                    {HORIZON_MULTIPLIERS[hKey].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Single-use items avoided
              </span>
              <span className="font-headline text-display-lg text-light-primary tabular-nums">
                {avoidedTotal}
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Based on {vessel.impactPerMonth.avoided} refills or coffees per month.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Plastic waste prevented
              </span>
              <span className="font-headline text-display-lg text-light-primary tabular-nums">
                {plasticTotal} kg
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Zero PET bottles or polyethylene cup liners sent to landfill.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Carbon footprint reduction
              </span>
              <span className="font-headline text-display-lg text-light-secondary tabular-nums">
                {carbonPct}%
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Lower lifecycle CO₂e vs. virgin plastic or aluminum alternatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Material Composition & End-of-Life */}
      <section
        id="composition"
        className="max-w-7xl mx-auto px-page-margin py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Raw material breakdown
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Every gram is traceable to agricultural or post-consumer plant fiber, bound with steam
            pressure and plant-derived wax.
          </p>
        </div>

        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">
                  Unbleached Paper Pulp
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {vessel.composition.pulp}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-light-surface-container rounded-sm overflow-hidden">
                <div
                  className="h-full bg-light-primary transition-all duration-surface-enter"
                  style={{ width: `${vessel.composition.pulp}%` }}
                />
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Post-consumer &amp; FSC-certified pulp providing core wall thickness and
                repulpability.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">
                  Pressed Bamboo &amp; Sugarcane Bagasse
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {vessel.composition.bambooCane}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-light-surface-container rounded-sm overflow-hidden">
                <div
                  className="h-full bg-light-primary-container transition-all duration-surface-enter"
                  style={{ width: `${vessel.composition.bambooCane}%` }}
                />
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Long cane and bamboo fibers add rigidity, impact resistance, and thermal insulation.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">
                  Plant-Wax Barrier &amp; Natural Cork Seal
                </span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {vessel.composition.waxCork}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-light-surface-container rounded-sm overflow-hidden">
                <div
                  className="h-full bg-light-secondary transition-all duration-surface-enter"
                  style={{ width: `${vessel.composition.waxCork}%` }}
                />
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Carnauba and beeswax-free botanical barrier prevents moisture soak without synthetic
                plastics.
              </p>
            </div>
          </div>

          <div className="pt-gutter-md border-t border-light-outline-variant flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-title-lg text-light-primary mt-0.5"
              aria-hidden="true"
            >
              compost
            </span>
            <div>
              <p className="font-title text-title-md text-light-on-surface">
                End-of-life instructions
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Remove the natural cork gasket for home compost, then place the vessel body directly
                into your curbside paper recycling bin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: How Each Vessel Is Manufactured */}
      <section
        aria-labelledby="manufacturing-heading"
        className="border-t border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-page-margin py-12 lg:py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-mono text-mono-md text-light-primary">
                Zero-plastic production
              </span>
              <h2
                id="manufacturing-heading"
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
              >
                How each vessel is manufactured
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Every 500 ml bottle, 1 L bottle, and coffee cup is formed in four closed-loop stages
                using agricultural fibers and botanical wax—never petroleum resins.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded px-gutter-md py-gutter-sm">
              <div className="flex items-center gap-gutter-xs">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Water recycled:
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">94%</span>
              </div>
              <span className="text-light-outline-variant" aria-hidden="true">
                ·
              </span>
              <div className="flex items-center gap-gutter-xs">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Press temp:
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  185 °C
                </span>
              </div>
              <span className="text-light-outline-variant" aria-hidden="true">
                ·
              </span>
              <div className="flex items-center gap-gutter-xs">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  PFAS / Plastic:
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">0%</span>
              </div>
            </div>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {MANUFACTURING_STAGES.map((stage) => (
              <li
                key={stage.stage}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">
                      {stage.stage}
                    </span>
                    <span
                      className="material-symbols-outlined text-title-lg text-light-primary"
                      aria-hidden="true"
                    >
                      {stage.icon}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface">{stage.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {stage.description}
                  </p>
                </div>
                <span className="font-mono text-mono-md text-light-on-surface-variant pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                  {stage.spec}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
};
