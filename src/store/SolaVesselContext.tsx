import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { IMAGES, VESSELS } from '../data/catalog';
import type {
  ActivityEntry,
  AppRoute,
  BagItem,
  OrderRecord,
  RewardItem,
  VesselKey,
} from '../types';

const STORAGE_KEY = 'solavessel_state_v1';

const INITIAL_ORDER: OrderRecord = {
  id: '#SV-2026-4082',
  placedAt: 'Dec 19, 08:30 IST',
  estimatedArrival: 'Dec 21–22, 2026',
  customerName: 'Aarav Sharma',
  customerEmail: 'aarav.sharma@solavessel.in',
  address: '14 Indiranagar 100 Feet Rd, HAL 2nd Stage, Bengaluru, Karnataka 560038',
  phone: '+91 98450 31204',
  paymentMethod: 'UPI',
  courierPartner: 'GreenMile EV Logistics',
  waybill: 'GM-BLR-904182',
  parcelMaterial: '100% recycled kraft box',
  items: [
    {
      vesselKey: '500ml',
      name: '500 ml Daily Field Bottle',
      subtitle: 'Recyclable paper pulp · Natural bamboo cap',
      qty: 2,
      unitPrice: 30,
      image: IMAGES.bottle500ml,
      alt: '500 ml Daily Field Bottle in natural oat paper pulp with bamboo cap',
    },
    {
      vesselKey: '1l',
      name: '1 L All-Day Studio Bottle',
      subtitle: 'Sugarcane-lined pulp · Leakproof bamboo seal',
      qty: 1,
      unitPrice: 60,
      image: IMAGES.bottle1l,
      alt: '1 L All-Day Studio Bottle in forest green and natural paper pulp',
    },
    {
      vesselKey: 'cups',
      name: 'Paper Coffee Cups (6-pack)',
      subtitle: 'Double-walled FSC pulp · PFAS-free',
      qty: 1,
      unitPrice: 45,
      image: IMAGES.paperCoffeeCups,
      alt: 'Reusable double-walled paper coffee cups 6-pack',
    },
  ],
  subtotal: 165,
  walletApplied: 30,
  totalPaid: 135,
  pointsEarned: 45,
  itemsAvoidedEstimate: 180,
};

const INITIAL_ACTIVITY: ActivityEntry[] = [
  {
    id: 'act-1',
    title: 'Website order #SV-2026-4082 credited to wallet',
    meta: '19 Dec 2026 · SolaVessel Storefront',
    deltaLabel: '+45 pts',
    tone: 'primary',
  },
  {
    id: 'act-2',
    title: 'Returned 500 ml bottle for repulping',
    meta: '12 Dec 2026 · Indiranagar Drop-off',
    deltaLabel: '+₹30',
    tone: 'primary',
  },
  {
    id: 'act-3',
    title: 'Logged 5 morning coffee cup reuses',
    meta: '10 Dec 2026 · 12 oz Pulp Cups',
    deltaLabel: '+50 pts',
    tone: 'primary',
  },
  {
    id: 'act-4',
    title: 'Returned 1 L bottle for repulping',
    meta: '28 Nov 2026 · Curbside Paper Bin',
    deltaLabel: '+₹30',
    tone: 'primary',
  },
];

interface PersistedState {
  bag: BagItem[];
  points: number;
  avoided: number;
  walletCredits: number;
  activity: ActivityEntry[];
  orders: OrderRecord[];
  latestOrderId: string;
}

const DEFAULT_PERSISTED: PersistedState = {
  bag: [],
  points: 525,
  avoided: 142,
  walletCredits: 120,
  activity: INITIAL_ACTIVITY,
  orders: [INITIAL_ORDER],
  latestOrderId: INITIAL_ORDER.id,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      bag: Array.isArray(parsed.bag) ? parsed.bag : DEFAULT_PERSISTED.bag,
      points: typeof parsed.points === 'number' ? parsed.points : DEFAULT_PERSISTED.points,
      avoided: typeof parsed.avoided === 'number' ? parsed.avoided : DEFAULT_PERSISTED.avoided,
      walletCredits:
        typeof parsed.walletCredits === 'number'
          ? parsed.walletCredits
          : DEFAULT_PERSISTED.walletCredits,
      activity:
        Array.isArray(parsed.activity) && parsed.activity.length > 0
          ? parsed.activity
          : DEFAULT_PERSISTED.activity,
      orders:
        Array.isArray(parsed.orders) && parsed.orders.length > 0
          ? parsed.orders
          : DEFAULT_PERSISTED.orders,
      latestOrderId:
        typeof parsed.latestOrderId === 'string'
          ? parsed.latestOrderId
          : DEFAULT_PERSISTED.latestOrderId,
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export interface CheckoutInput {
  customerName: string;
  customerEmail: string;
  address: string;
  phone: string;
  paymentMethod: string;
  applyWallet: boolean;
}

interface SolaVesselContextValue {
  route: AppRoute;
  selectedVessel: VesselKey;
  bagOpen: boolean;
  bag: BagItem[];
  bagCount: number;
  bagSubtotal: number;
  points: number;
  avoided: number;
  walletCredits: number;
  activity: ActivityEntry[];
  orders: OrderRecord[];
  activeOrder: OrderRecord;
  previousPointsBeforeOrder: number;
  navigate: (route: AppRoute, options?: { vessel?: VesselKey; scrollToId?: string; orderId?: string }) => void;
  setSelectedVessel: (vessel: VesselKey) => void;
  setBagOpen: (open: boolean) => void;
  addToBag: (item: Omit<BagItem, 'qty'>, qty?: number, openDrawer?: boolean) => void;
  updateBagQty: (id: string, delta: number) => void;
  removeBagItem: (id: string) => void;
  clearBag: () => void;
  placeOrder: (input: CheckoutInput) => OrderRecord;
  logRefill: () => void;
  creditWebsiteOrder: () => void;
  redeemReward: (reward: RewardItem) => boolean;
}

const SolaVesselContext = createContext<SolaVesselContextValue | null>(null);

export const SolaVesselProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persisted, setPersisted] = useState<PersistedState>(loadInitialState);
  const [route, setRoute] = useState<AppRoute>('storefront');
  const [selectedVessel, setSelectedVessel] = useState<VesselKey>('500ml');
  const [bagOpen, setBagOpen] = useState(false);
  const [activeOrderId, setActiveOrderId] = useState<string>(persisted.latestOrderId);
  const [previousPointsBeforeOrder, setPreviousPointsBeforeOrder] = useState<number>(480);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  const bagCount = useMemo(
    () => persisted.bag.reduce((sum, item) => sum + item.qty, 0),
    [persisted.bag]
  );

  const bagSubtotal = useMemo(
    () => persisted.bag.reduce((sum, item) => sum + item.qty * item.price, 0),
    [persisted.bag]
  );

  const activeOrder = useMemo(() => {
    return (
      persisted.orders.find((o) => o.id === activeOrderId) ??
      persisted.orders[0] ??
      INITIAL_ORDER
    );
  }, [persisted.orders, activeOrderId]);

  const navigate = (
    nextRoute: AppRoute,
    options?: { vessel?: VesselKey; scrollToId?: string; orderId?: string }
  ) => {
    if (options?.vessel) {
      setSelectedVessel(options.vessel);
    }
    if (options?.orderId) {
      setActiveOrderId(options.orderId);
    }
    setRoute(nextRoute);
    setBagOpen(false);

    if (options?.scrollToId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(options.scrollToId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addToBag = (item: Omit<BagItem, 'qty'>, qty = 1, openDrawer = true) => {
    setPersisted((prev) => {
      const existing = prev.bag.find((b) => b.id === item.id);
      const nextBag = existing
        ? prev.bag.map((b) => (b.id === item.id ? { ...b, qty: b.qty + qty } : b))
        : [...prev.bag, { ...item, qty }];
      return { ...prev, bag: nextBag };
    });
    if (openDrawer) {
      setBagOpen(true);
    }
  };

  const updateBagQty = (id: string, delta: number) => {
    setPersisted((prev) => ({
      ...prev,
      bag: prev.bag
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    }));
  };

  const removeBagItem = (id: string) => {
    setPersisted((prev) => ({
      ...prev,
      bag: prev.bag.filter((item) => item.id !== id),
    }));
  };

  const clearBag = () => {
    setPersisted((prev) => ({ ...prev, bag: [] }));
  };

  const placeOrder = (input: CheckoutInput): OrderRecord => {
    const orderNum = 4083 + Math.floor(Math.random() * 890);
    const id = `#SV-2026-${orderNum}`;
    const subtotal = persisted.bag.reduce((sum, item) => sum + item.qty * item.price, 0);
    const walletApplied = input.applyWallet
      ? Math.min(persisted.walletCredits, subtotal)
      : 0;
    const totalPaid = Math.max(0, subtotal - walletApplied);
    const pointsEarned =
      subtotal > 0 ? Math.max(15, Math.round((subtotal * 45) / 165)) : 10;
    const totalUnits = persisted.bag.reduce((sum, item) => sum + item.qty, 0);
    const itemsAvoidedEstimate = Math.max(45, totalUnits * 45);

    const newOrder: OrderRecord = {
      id,
      placedAt: new Date().toLocaleString('en-IN', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }) + ' IST',
      estimatedArrival: 'Dec 22–24, 2026',
      customerName: input.customerName.trim() || 'Aarav Sharma',
      customerEmail: input.customerEmail.trim() || 'aarav.sharma@solavessel.in',
      address:
        input.address.trim() ||
        '14 Indiranagar 100 Feet Rd, HAL 2nd Stage, Bengaluru, Karnataka 560038',
      phone: input.phone.trim() || '+91 98450 31204',
      paymentMethod: input.paymentMethod || 'UPI',
      courierPartner: 'GreenMile EV Logistics',
      waybill: `GM-BLR-${Math.floor(100000 + Math.random() * 899999)}`,
      parcelMaterial: '100% recycled kraft box',
      items: persisted.bag.map((b) => {
        const vessel = VESSELS[b.vesselKey];
        return {
          vesselKey: b.vesselKey,
          name: b.name,
          subtitle: b.subtitle ?? vessel.subtitleShort,
          qty: b.qty,
          unitPrice: b.price,
          image: b.image ?? vessel.image,
          alt: vessel.alt,
        };
      }),
      subtotal,
      walletApplied,
      totalPaid,
      pointsEarned,
      itemsAvoidedEstimate,
    };

    const prevPts = persisted.points;
    setPreviousPointsBeforeOrder(prevPts);

    setPersisted((prev) => ({
      ...prev,
      bag: [],
      points: prev.points + pointsEarned,
      walletCredits: Math.max(0, prev.walletCredits - walletApplied),
      orders: [newOrder, ...prev.orders],
      latestOrderId: newOrder.id,
      activity: [
        {
          id: `act-${Date.now()}`,
          title: `Website order ${newOrder.id} credited to wallet`,
          meta: 'Just now · SolaVessel Storefront',
          deltaLabel: `+${pointsEarned} pts`,
          tone: 'primary',
        },
        ...prev.activity,
      ],
    }));

    setActiveOrderId(newOrder.id);
    setBagOpen(false);
    setRoute('order-confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return newOrder;
  };

  const logRefill = () => {
    setPersisted((prev) => ({
      ...prev,
      points: prev.points + 10,
      avoided: prev.avoided + 1,
      activity: [
        {
          id: `act-${Date.now()}`,
          title: 'Logged daily bottle refill',
          meta: 'Just now · Reusable Vessel',
          deltaLabel: '+10 pts',
          tone: 'primary',
        },
        ...prev.activity,
      ],
    }));
  };

  const creditWebsiteOrder = () => {
    setPersisted((prev) => ({
      ...prev,
      points: prev.points + 45,
      activity: [
        {
          id: `act-${Date.now()}`,
          title: 'Website purchase credited to wallet',
          meta: 'Just now · SolaVessel Storefront',
          deltaLabel: '+45 pts',
          tone: 'primary',
        },
        ...prev.activity,
      ],
    }));
  };

  const redeemReward = (reward: RewardItem): boolean => {
    if (persisted.points < reward.cost) return false;

    setPersisted((prev) => {
      if (prev.points < reward.cost) return prev;
      const nextPoints = prev.points - reward.cost;
      const nextCredits = reward.creditAmount
        ? prev.walletCredits + reward.creditAmount
        : prev.walletCredits;

      let nextBag = prev.bag;
      if (!reward.creditAmount && reward.vesselKey) {
        const rewardBagId = `reward-${reward.id}`;
        const existing = prev.bag.find((b) => b.id === rewardBagId);
        nextBag = existing
          ? prev.bag.map((b) =>
              b.id === rewardBagId ? { ...b, qty: b.qty + 1 } : b
            )
          : [
              ...prev.bag,
              {
                id: rewardBagId,
                vesselKey: reward.vesselKey,
                name: `${reward.title} (Reward)`,
                price: 0,
                qty: 1,
                isReward: true,
                subtitle: 'Eco-Rewards redemption',
                image: reward.image,
              },
            ];
      }

      return {
        ...prev,
        points: nextPoints,
        walletCredits: nextCredits,
        bag: nextBag,
        activity: [
          {
            id: `act-${Date.now()}`,
            title: `Redeemed ${reward.title}`,
            meta: 'Just now',
            deltaLabel: `-${reward.cost} pts`,
            tone: 'secondary',
          },
          ...prev.activity,
        ],
      };
    });

    if (!reward.creditAmount) {
      setBagOpen(true);
    }

    return true;
  };

  const value: SolaVesselContextValue = {
    route,
    selectedVessel,
    bagOpen,
    bag: persisted.bag,
    bagCount,
    bagSubtotal,
    points: persisted.points,
    avoided: persisted.avoided,
    walletCredits: persisted.walletCredits,
    activity: persisted.activity,
    orders: persisted.orders,
    activeOrder,
    previousPointsBeforeOrder,
    navigate,
    setSelectedVessel,
    setBagOpen,
    addToBag,
    updateBagQty,
    removeBagItem,
    clearBag,
    placeOrder,
    logRefill,
    creditWebsiteOrder,
    redeemReward,
  };

  return (
    <SolaVesselContext.Provider value={value}>{children}</SolaVesselContext.Provider>
  );
};

export function useSolaVessel() {
  const ctx = useContext(SolaVesselContext);
  if (!ctx) {
    throw new Error('useSolaVessel must be used within SolaVesselProvider');
  }
  return ctx;
}
