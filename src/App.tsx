import React from 'react';
import { BagDrawer } from './components/BagDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { RewardsDashboardPage } from './pages/RewardsDashboardPage';
import { StorefrontPage } from './pages/StorefrontPage';
import { SolaVesselProvider, useSolaVessel } from './store/SolaVesselContext';

const AppShell: React.FC = () => {
  const { route } = useSolaVessel();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header />
      {route === 'storefront' && <StorefrontPage />}
      {route === 'product-detail' && <ProductDetailPage />}
      {route === 'order-confirmation' && <OrderConfirmationPage />}
      {route === 'rewards' && <RewardsDashboardPage />}
      <Footer />
      <BagDrawer />
    </div>
  );
};

export default function App() {
  return (
    <SolaVesselProvider>
      <AppShell />
    </SolaVesselProvider>
  );
}
