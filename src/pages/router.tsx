import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { SiteLayout } from '@/layouts/SiteLayout';
import { ErrorPage } from './ErrorPage';
import { HomePage } from './HomePage';
import { NotFoundPage } from './NotFoundPage';

const BrowsePage = lazy(() => import('./BrowsePage'));
const GamesPage = lazy(() => import('./GamesPage'));
const GamePage = lazy(() => import('./GamePage'));
const ProductPage = lazy(() => import('./ProductPage'));
const CartPage = lazy(() => import('./CartPage'));
const CheckoutPage = lazy(() => import('./CheckoutPage'));
const LoginPage = lazy(() => import('./LoginPage'));
const RegisterPage = lazy(() => import('./RegisterPage'));
const AccountLayout = lazy(() => import('@/layouts/AccountLayout'));
const AccountPage = lazy(() => import('./account/AccountPage'));
const OrdersPage = lazy(() => import('./account/OrdersPage'));
const OrderPage = lazy(() => import('./account/OrderPage'));
const SupportPage = lazy(() => import('./SupportPage'));
const ContactPage = lazy(() => import('./ContactPage'));
const AboutPage = lazy(() => import('./AboutPage'));
const FaqPage = lazy(() => import('./FaqPage'));
const PolicyPage = lazy(() => import('./PolicyPage'));
const AdminLayout = lazy(() => import('@/layouts/AdminLayout'));
const AdminOverview = lazy(() => import('./admin/OverviewPage'));
const AdminProducts = lazy(() => import('./admin/ProductsPage'));
const AdminOrders = lazy(() => import('./admin/OrdersPage'));
const AdminCategories = lazy(() => import('./admin/CategoriesPage'));
const AdminGames = lazy(() => import('./admin/GamesPage'));
const AdminCustomers = lazy(() => import('./admin/CustomersPage'));
const AdminPromotions = lazy(() => import('./admin/PromotionsPage'));
const AdminAnalytics = lazy(() => import('./admin/AnalyticsPage'));

const base = import.meta.env.BASE_URL;

// Static hosts add a trailing slash to deep links. Drop it so active links match.
if (location.pathname !== base && location.pathname.endsWith('/')) {
  history.replaceState(history.state, '', location.pathname.replace(/\/+$/, '') + location.search + location.hash);
}

export const router = createBrowserRouter(
  [
    {
      element: <SiteLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          errorElement: <ErrorPage />,
          children: [
            { index: true, element: <HomePage /> },
            { path: 'browse', element: <BrowsePage /> },
            { path: 'games', element: <GamesPage /> },
            { path: 'games/:slug', element: <GamePage /> },
            { path: 'product/:slug', element: <ProductPage /> },
            { path: 'cart', element: <CartPage /> },
            { path: 'checkout', element: <CheckoutPage /> },
            { path: 'login', element: <LoginPage /> },
            { path: 'register', element: <RegisterPage /> },
            {
              path: 'account',
              element: <AccountLayout />,
              children: [
                { index: true, element: <AccountPage /> },
                { path: 'orders', element: <OrdersPage /> },
                { path: 'orders/:id', element: <OrderPage /> },
              ],
            },
            { path: 'support', element: <SupportPage /> },
            { path: 'contact', element: <ContactPage /> },
            { path: 'about', element: <AboutPage /> },
            { path: 'faq', element: <FaqPage /> },
            { path: 'privacy', element: <PolicyPage id="privacy" /> },
            { path: 'terms', element: <PolicyPage id="terms" /> },
            { path: 'refunds', element: <PolicyPage id="refunds" /> },
            { path: 'rules', element: <PolicyPage id="rules" /> },
            { path: '*', element: <NotFoundPage /> },
          ],
        },
      ],
    },
    {
      path: 'admin',
      element: <AdminLayout />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <AdminOverview /> },
        { path: 'products', element: <AdminProducts /> },
        { path: 'orders', element: <AdminOrders /> },
        { path: 'categories', element: <AdminCategories /> },
        { path: 'games', element: <AdminGames /> },
        { path: 'customers', element: <AdminCustomers /> },
        { path: 'promotions', element: <AdminPromotions /> },
        { path: 'analytics', element: <AdminAnalytics /> },
      ],
    },
  ],
  { basename: base },
);
