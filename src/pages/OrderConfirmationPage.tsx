import React, { useState } from 'react';
import { useSolaVessel } from '../store/SolaVesselContext';
import { ResilientImage } from '../components/ResilientImage';

export const OrderConfirmationPage: React.FC = () => {
  const { activeOrder, orders, points, previousPointsBeforeOrder, navigate } = useSolaVessel();
  const [copied, setCopied] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);

  const handleCopyOrder = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(activeOrder.id).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalUnits = activeOrder.items.reduce((sum, item) => sum + item.qty, 0);
  const firstName = activeOrder.customerName.split(' ')[0] || 'Aarav';
  const showDynamicPointsNote = activeOrder.id === '#SV-2026-4082' && orders.length === 1;

  return (
    <main id="confirmation-top" className="flex-1">
      {/* Confirmation Hero Banner */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1 rounded bg-light-surface-variant text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm"
              >
                <span
                  className="material-symbols-outlined material-symbols-filled text-body-sm text-light-primary"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span>Order confirmed</span>
              </span>

              <button
                type="button"
                onClick={handleCopyOrder}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
              >
                <span className="font-mono text-mono-md tabular-nums">{activeOrder.id}</span>
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span className="font-label text-label-sm">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Thank you, {firstName}. Your plastic-free vessels are queued for dispatch.
            </h1>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              A confirmation receipt has been sent to {activeOrder.customerEmail}. Your order ships
              in 100% curbside-recyclable kraft packaging with zero plastic tape or bubble wrap.
            </p>

            {orders.length > 1 && (
              <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Recent orders:
                </span>
                {orders.slice(0, 4).map((o) => {
                  const active = o.id === activeOrder.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => navigate('order-confirmation', { orderId: o.id })}
                      className={`px-gutter-sm py-1 rounded font-mono text-mono-md tabular-nums border transition-colors cursor-pointer ${
                        active
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {o.id}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => navigate('rewards')}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                eco
              </span>
              <span>View Eco-Rewards (+{activeOrder.pointsEarned} pts)</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('storefront')}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap cursor-pointer"
            >
              Continue shopping
            </button>
          </div>
        </div>
      </section>

      {/* Main Confirmation Grid */}
      <section className="max-w-7xl mx-auto px-page-margin py-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Fulfillment Timeline + Order Items (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
            {/* Fulfillment Progress Card */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Dispatch &amp; delivery status
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    Estimated arrival: {activeOrder.estimatedArrival} · Zero-Plastic Bicycle &amp; EV
                    Courier
                  </p>
                </div>
                <button
                  type="button"
                  aria-expanded={trackingOpen}
                  aria-controls="tracking-details"
                  onClick={() => setTrackingOpen((open) => !open)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    local_shipping
                  </span>
                  <span>{trackingOpen ? 'Hide courier details' : 'Show courier details'}</span>
                </button>
              </div>

              {/* 4-Step Horizontal Progress */}
              <ol className="grid grid-cols-1 sm:grid-cols-4 gap-gutter-md">
                <li className="flex flex-col gap-gutter-xs p-gutter-md rounded bg-light-surface-container-low border border-light-primary">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">
                      Step 1
                    </span>
                    <span
                      className="material-symbols-outlined material-symbols-filled text-title-md text-light-primary"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                  </div>
                  <span className="font-label text-label-lg text-light-on-surface">
                    Order placed
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {activeOrder.placedAt}
                  </span>
                </li>

                <li className="flex flex-col gap-gutter-xs p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      Step 2
                    </span>
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary"
                      aria-hidden="true"
                    >
                      inventory_2
                    </span>
                  </div>
                  <span className="font-label text-label-lg text-light-on-surface">
                    Kraft packing
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    In progress
                  </span>
                </li>

                <li className="flex flex-col gap-gutter-xs p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      Step 3
                    </span>
                    <span
                      className="material-symbols-outlined text-title-md text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      local_shipping
                    </span>
                  </div>
                  <span className="font-label text-label-lg text-light-on-surface-variant">
                    EV transit
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Bengaluru Hub
                  </span>
                </li>

                <li className="flex flex-col gap-gutter-xs p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      Step 4
                    </span>
                    <span
                      className="material-symbols-outlined text-title-md text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      eco
                    </span>
                  </div>
                  <span className="font-label text-label-lg text-light-on-surface-variant">
                    Delivered
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    Est. {activeOrder.estimatedArrival.replace(', 2026', '')}
                  </span>
                </li>
              </ol>

              {/* Collapsible Courier Details */}
              {trackingOpen && (
                <div
                  id="tracking-details"
                  className="pt-gutter-md border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Courier partner
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      {activeOrder.courierPartner}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Waybill reference
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      {activeOrder.waybill}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Parcel material
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      {activeOrder.parcelMaterial}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Ordered Items List */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between pb-gutter-md border-b border-light-outline-variant">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Items in this order
                </h2>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  {totalUnits} {totalUnits === 1 ? 'unit' : 'units'}
                </span>
              </div>

              <ul className="divide-y divide-light-outline-variant">
                {activeOrder.items.map((item, idx) => (
                  <li
                    key={`${item.name}-${idx}`}
                    className="py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                  >
                    <div className="flex items-center gap-gutter-md">
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        fallbackLabel={item.vesselKey}
                        className="w-20 h-20 object-cover rounded border border-light-outline-variant bg-light-surface-container-low shrink-0"
                      />
                      <div className="flex flex-col gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => navigate('product-detail', { vessel: item.vesselKey })}
                          className="font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change text-left cursor-pointer"
                        >
                          {item.name}
                        </button>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {item.subtitle}
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          Qty {item.qty} × ₹{item.unitPrice}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-gutter-md">
                      <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                        ₹{item.qty * item.unitPrice}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Payment Summary, Delivery Address & Eco-Impact (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
            {/* Payment Summary Card */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface pb-gutter-sm border-b border-light-outline-variant">
                Payment summary
              </h2>

              <dl className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Items subtotal
                  </dt>
                  <dd className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    ₹{activeOrder.subtotal}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Eco-Rewards wallet applied
                  </dt>
                  <dd className="font-mono text-mono-md text-light-primary tabular-nums">
                    -₹{activeOrder.walletApplied}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Zero-plastic courier
                  </dt>
                  <dd className="font-mono text-mono-md text-light-primary">Free</dd>
                </div>
                <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                  <dt className="font-title text-title-md text-light-on-surface">
                    Total paid ({activeOrder.paymentMethod})
                  </dt>
                  <dd className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    ₹{activeOrder.totalPaid}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Delivery & Contact Card */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface pb-gutter-sm border-b border-light-outline-variant">
                Delivery details
              </h2>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-light-on-surface">
                  {activeOrder.customerName}
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {activeOrder.address}
                </p>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  {activeOrder.phone}
                </span>
              </div>
            </div>

            {/* Eco-Impact Earned Card */}
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Order eco-impact
                </h2>
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  recycling
                </span>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <span className="font-headline text-display-lg text-light-primary tabular-nums">
                  +{activeOrder.pointsEarned}
                </span>
                <span className="font-mono text-mono-md text-light-on-surface-variant">
                  Eco Points earned
                </span>
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {showDynamicPointsNote
                  ? 'Credited automatically to your customer wallet from this website purchase. Your balance rises from 480 to 525 pts — unlocking a free 250 ml recyclable bottle on your Rewards dashboard.'
                  : `Credited automatically to your customer wallet from this website purchase. Your balance rose from ${previousPointsBeforeOrder} to ${points} pts.`}
              </p>

              <ul className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
                <li className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                  <span
                    className="material-symbols-outlined text-body-md text-light-primary"
                    aria-hidden="true"
                  >
                    water_drop
                  </span>
                  <span className="tabular-nums">
                    ~{activeOrder.itemsAvoidedEstimate} single-use bottles &amp; cups avoided over 6
                    months
                  </span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                  <span
                    className="material-symbols-outlined text-body-md text-light-primary"
                    aria-hidden="true"
                  >
                    eco
                  </span>
                  <span>Curbside-recyclable kraft parcel &amp; soy-ink receipt</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
