import React, { useEffect, useState } from 'react';
import { useSolaVessel } from '../store/SolaVesselContext';

export const BagDrawer: React.FC = () => {
  const {
    bagOpen,
    setBagOpen,
    bag,
    bagSubtotal,
    walletCredits,
    updateBagQty,
    removeBagItem,
    placeOrder,
    navigate,
  } = useSolaVessel();

  const [checkingOut, setCheckingOut] = useState(false);
  const [applyWallet, setApplyWallet] = useState(true);
  const [customerName, setCustomerName] = useState('Aarav Sharma');
  const [customerEmail, setCustomerEmail] = useState('aarav.sharma@solavessel.in');
  const [address, setAddress] = useState(
    '14 Indiranagar 100 Feet Rd, HAL 2nd Stage, Bengaluru, Karnataka 560038'
  );
  const [phone, setPhone] = useState('+91 98450 31204');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');

  useEffect(() => {
    if (!bagOpen) {
      setCheckingOut(false);
    }
  }, [bagOpen]);

  useEffect(() => {
    if (!bagOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBagOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [bagOpen, setBagOpen]);

  if (!bagOpen) return null;

  const usableWallet = applyWallet ? Math.min(walletCredits, bagSubtotal) : 0;
  const totalDue = Math.max(0, bagSubtotal - usableWallet);
  const projectedPoints =
    bagSubtotal > 0 ? Math.max(15, Math.round((bagSubtotal * 45) / 165)) : bag.length > 0 ? 10 : 0;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (bag.length === 0) return;
    placeOrder({
      customerName,
      customerEmail,
      address,
      phone,
      paymentMethod,
      applyWallet,
    });
    setCheckingOut(false);
  };

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div
        aria-hidden="true"
        onClick={() => setBagOpen(false)}
        className="fixed inset-0 bg-light-on-background/30 transition-opacity duration-surface-enter"
      />
      <aside
        id="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className="relative z-50 w-full max-w-sm h-full bg-light-surface-container-lowest border-l border-light-outline-variant flex flex-col justify-between p-gutter-lg overflow-y-auto"
      >
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between pb-gutter-md border-b border-light-outline-variant">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {checkingOut ? 'Checkout' : 'Your bag'}
            </h2>
            <button
              type="button"
              aria-label="Close shopping bag"
              onClick={() => setBagOpen(false)}
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {!checkingOut ? (
            bag.length === 0 ? (
              <div className="py-gutter-md flex flex-col gap-gutter-md">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Your bag is empty. Add a 500 ml bottle, 1 L bottle, or paper coffee cup pack to start.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('storefront', { scrollToId: 'vessels' })}
                  className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline cursor-pointer"
                >
                  <span>Browse core collection</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            ) : (
              <ul className="flex flex-col divide-y divide-light-outline-variant">
                {bag.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-gutter-sm py-gutter-md"
                  >
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-gutter-xs">
                        <p className="font-title text-title-md text-light-on-surface">{item.name}</p>
                        <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {item.isReward ? 'Reward item · Free' : `₹${item.price} each`}
                        </p>
                      </div>
                      <span className="font-mono text-mono-md text-light-on-surface font-bold tabular-nums shrink-0">
                        ₹{item.qty * item.price}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-gutter-sm">
                      <div className="inline-flex items-center border border-light-outline-variant rounded bg-light-surface">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => updateBagQty(item.id, -1)}
                          className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span className="w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => updateBagQty(item.id, 1)}
                          className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeBagItem(item.id)}
                        className="font-label text-label-sm text-light-on-surface-variant hover:text-light-secondary transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="flex flex-col gap-gutter-md">
              <button
                type="button"
                onClick={() => setCheckingOut(false)}
                className="self-start inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to bag</span>
              </button>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">Full name</span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="px-gutter-sm py-2 rounded border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">Email</span>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="px-gutter-sm py-2 rounded border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">Phone</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-gutter-sm py-2 rounded border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">Delivery address</span>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="px-gutter-sm py-2 rounded border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">Payment method</span>
                <div className="grid grid-cols-3 gap-gutter-xs">
                  {(['UPI', 'Card', 'COD'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 rounded border font-label text-label-md transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {walletCredits > 0 && bagSubtotal > 0 && (
                <label className="flex items-start gap-gutter-sm p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyWallet}
                    onChange={(e) => setApplyWallet(e.target.checked)}
                    className="mt-0.5 accent-light-primary"
                  />
                  <span className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface">
                      Apply Eco-Rewards wallet
                    </span>
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">
                      -₹{Math.min(walletCredits, bagSubtotal)} of ₹{walletCredits} available
                    </span>
                  </span>
                </label>
              )}
            </form>
          )}
        </div>

        <div className="pt-gutter-md mt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
          {bag.length > 0 && (
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  ₹{bagSubtotal}
                </span>
              </div>
              {checkingOut && usableWallet > 0 && (
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Wallet applied
                  </span>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    -₹{usableWallet}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between pt-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">
                  {checkingOut ? 'Total due' : 'Subtotal'}
                </span>
                <span className="font-mono text-title-lg text-light-on-surface font-bold tabular-nums">
                  ₹{checkingOut ? totalDue : bagSubtotal}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-primary tabular-nums">
                Earns +{projectedPoints} Eco Points on dispatch
              </p>
            </div>
          )}

          {bag.length === 0 ? (
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-light-on-surface">Subtotal</span>
                <span className="font-mono text-title-lg text-light-on-surface font-bold tabular-nums">
                  ₹0
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigate('storefront', { scrollToId: 'vessels' })}
                className="w-full py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                Browse vessels
              </button>
            </div>
          ) : !checkingOut ? (
            <button
              type="button"
              onClick={() => setCheckingOut(true)}
              className="w-full py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
            >
              Proceed to checkout
            </button>
          ) : (
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
            >
              Place order — ₹{totalDue}
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
