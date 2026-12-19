import React, { useState } from 'react';
import { REWARDS_CATALOG } from '../data/catalog';
import { useSolaVessel } from '../store/SolaVesselContext';
import type { RewardFilterKey } from '../types';
import { ResilientImage } from '../components/ResilientImage';

const FILTER_OPTIONS: Array<{ key: RewardFilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'vessel', label: 'Vessels' },
  { key: 'credit', label: 'Credits' },
];

export const RewardsDashboardPage: React.FC = () => {
  const {
    points,
    avoided,
    walletCredits,
    activity,
    logRefill,
    creditWebsiteOrder,
    redeemReward,
  } = useSolaVessel();
  const [filter, setFilter] = useState<RewardFilterKey>('all');

  const progressPct = Math.min(100, Math.round((points / 500) * 100));
  const filteredRewards = REWARDS_CATALOG.filter(
    (item) => filter === 'all' || item.category === filter
  );
  const plasticSavedKg = ((avoided * 2.8) / 142).toFixed(1);

  return (
    <main id="rewards-top" className="flex-1">
      {/* Member Header & Primary Action */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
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
                <span>Refill Member · Since Oct 2025</span>
              </span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Aarav Sharma’s Eco-Rewards
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Earn Eco Points on every website purchase, bottle refill, and curbside return—credited
              directly to your customer wallet.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={creditWebsiteOrder}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-title-md text-light-primary"
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <span>Credit website order (+45 pts)</span>
            </button>
            <button
              type="button"
              onClick={logRefill}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                water_drop
              </span>
              <span>Log a refill (+10 pts)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Glanceable Top Metrics (3-Column Grid) */}
      <section className="max-w-7xl mx-auto px-page-margin py-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {/* Metric 1: Eco Points */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Customer wallet points
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-primary"
                aria-hidden="true"
              >
                eco
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-headline text-display-lg text-light-primary tabular-nums">
                {points}
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant">pts</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <div className="w-full h-2 bg-light-surface-container rounded-sm overflow-hidden">
                <div
                  className="h-full bg-light-primary transition-all duration-state-change"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {points >= 500
                  ? 'Unlocked: Free 250 ml Recyclable Bottle (500 pts)'
                  : `${500 - points} pts away from a free 250 ml Recyclable Bottle (500 pts)`}
              </span>
            </div>
          </div>

          {/* Metric 2: Bottles Avoided */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Single-use items avoided
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-primary"
                aria-hidden="true"
              >
                water_bottle
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-headline text-display-lg text-light-on-surface tabular-nums">
                {avoided}
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant">refills</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant text-balance tabular-nums">
              Prevented {plasticSavedKg} kg of single-use PET plastic and lined paper waste.
            </p>
          </div>

          {/* Metric 3: Recycling Credits */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Customer wallet balance
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary"
                aria-hidden="true"
              >
                redeem
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-headline text-display-lg text-light-secondary tabular-nums">
                ₹{walletCredits}
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant">wallet</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Credited from website purchases &amp; 4 returned paper pulp vessels.
            </p>
          </div>
        </div>
      </section>

      {/* Main Dashboard Split: Redeemable Rewards (Left) + Active Vessels & Return Log (Right) */}
      <section className="max-w-7xl mx-auto px-page-margin pb-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Redeemable Rewards */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Redeem Eco Points
            </h2>
            <div className="inline-flex items-center gap-gutter-xs p-1 rounded bg-light-surface-container border border-light-outline-variant self-start">
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setFilter(opt.key)}
                    className={`px-gutter-md py-1.5 rounded-sm font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                        : 'text-light-on-surface-variant hover:text-light-on-surface border border-transparent'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {filteredRewards.map((reward) => {
              const canAfford = points >= reward.cost;
              return (
                <article
                  key={reward.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                >
                  <div className="flex items-center gap-gutter-md">
                    {reward.image ? (
                      <ResilientImage
                        src={reward.image}
                        alt={reward.alt ?? reward.title}
                        fallbackLabel={reward.title}
                        className="w-20 h-16 object-cover rounded-sm border border-light-outline-variant shrink-0"
                      />
                    ) : (
                      <div className="w-20 h-16 rounded-sm bg-light-surface-container border border-light-outline-variant flex items-center justify-center shrink-0">
                        <span
                          className="material-symbols-outlined text-title-lg text-light-secondary"
                          aria-hidden="true"
                        >
                          {reward.icon ?? 'payments'}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {reward.title}
                        </h3>
                        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {reward.tag}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {reward.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-gutter-xs shrink-0">
                    <span className="font-mono text-mono-md text-light-primary font-bold tabular-nums">
                      {reward.cost} pts
                    </span>
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => redeemReward(reward)}
                      className={`px-gutter-md py-2 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                        canAfford
                          ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer'
                          : 'bg-light-surface-container-high text-light-on-surface-variant border border-light-outline-variant cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? 'Redeem' : `Need ${reward.cost - points} pts`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right: Active Vessels & Curbside Return Log */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          {/* Active Vessels */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Your active vessels
              </h2>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                3 registered
              </span>
            </div>

            <div className="flex flex-col divide-y divide-light-outline-variant">
              <div className="py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Daily Field Bottle (500 ml)
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    86 / 120 washes · ₹30
                  </p>
                </div>
                <span className="px-gutter-sm py-1 rounded bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm">
                  Active
                </span>
              </div>

              <div className="py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    All-Day Studio Bottle (1 L)
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    56 / 150 washes · ₹60
                  </p>
                </div>
                <span className="px-gutter-sm py-1 rounded bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm">
                  Active
                </span>
              </div>

              <div className="py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Paper Coffee Cups (12 oz)
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    24 / 40 washes · ₹45
                  </p>
                </div>
                <span className="px-gutter-sm py-1 rounded bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm">
                  Active
                </span>
              </div>
            </div>
          </div>

          {/* Curbside Return & Activity Log */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Recent eco activity
            </h2>
            <ul className="flex flex-col divide-y divide-light-outline-variant">
              {activity.map((entry) => (
                <li
                  key={entry.id}
                  className="py-gutter-sm flex items-center justify-between gap-gutter-sm"
                >
                  <div>
                    <p className="font-body text-body-md text-light-on-surface">{entry.title}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {entry.meta}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-mono-md font-bold tabular-nums shrink-0 ${
                      entry.tone === 'secondary' ? 'text-light-secondary' : 'text-light-primary'
                    }`}
                  >
                    {entry.deltaLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};
