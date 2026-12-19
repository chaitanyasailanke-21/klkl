export type AppRoute = 'storefront' | 'product-detail' | 'order-confirmation' | 'rewards';

export type VesselKey = '500ml' | '1l' | 'cups';

export type MaterialTabKey = 'pulp' | 'bamboo' | 'sugarcane';

export type ImpactHorizonKey = '1m' | '6m' | '1y';

export type RewardFilterKey = 'all' | 'vessel' | 'credit';

export interface VesselProduct {
  key: VesselKey;
  title: string;
  detailName: string;
  shortName: string;
  capacityLabel: string;
  originTag: string;
  metaLine: string;
  specLine: string;
  price: number;
  image: string;
  alt: string;
  cardDescription: string;
  detailDescription: string;
  reuseRating: string;
  endOfLifeShort: string;
  dims: string;
  lining: string;
  care: string;
  eol: string;
  subtitleShort: string;
  composition: {
    pulp: number;
    bambooCane: number;
    waxCork: number;
  };
  impactPerMonth: {
    avoided: number;
    plasticKg: number;
    carbonPct: number;
  };
  activeWashes?: {
    done: number;
    total: number;
  };
  packOptions?: Array<{
    size: 6 | 12;
    label: string;
    price: number;
    name: string;
  }>;
}

export interface BagItem {
  id: string;
  vesselKey: VesselKey;
  name: string;
  price: number;
  qty: number;
  isReward?: boolean;
  subtitle?: string;
  image?: string;
}

export interface OrderItem {
  vesselKey: VesselKey;
  name: string;
  subtitle: string;
  qty: number;
  unitPrice: number;
  image: string;
  alt: string;
}

export interface OrderRecord {
  id: string;
  placedAt: string;
  estimatedArrival: string;
  customerName: string;
  customerEmail: string;
  address: string;
  phone: string;
  paymentMethod: string;
  courierPartner: string;
  waybill: string;
  parcelMaterial: string;
  items: OrderItem[];
  subtotal: number;
  walletApplied: number;
  totalPaid: number;
  pointsEarned: number;
  itemsAvoidedEstimate: number;
}

export interface ActivityEntry {
  id: string;
  title: string;
  meta: string;
  deltaLabel: string;
  tone: 'primary' | 'secondary';
}

export interface RewardItem {
  id: string;
  category: 'vessel' | 'credit';
  title: string;
  tag: string;
  description: string;
  cost: number;
  creditAmount?: number;
  vesselKey?: VesselKey;
  image?: string;
  alt?: string;
  icon?: string;
}
