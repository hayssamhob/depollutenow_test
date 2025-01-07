import React from 'react';
import { Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { Layout } from './components/layout/layout';
import { BonusBanner } from './components/shared/bonus-banner';
import { AdminToggle } from './components/cms/AdminToggle';
import HomePage from './pages/home';
import { AuthForm } from './components/auth/auth-form';
import OnboardingPage from './pages/onboarding';
import ReferralPage from './pages/with/[username]';
import UserProfilePage from './pages/@/[username]';
import PNPPackagesPage from './pages/pnp/packages';
import CSROriginalPage from './pages/csr-original';
import YouTubePage from './pages/youtube';
import MeetingsPage from './pages/meetings';
import AdminDashboard from './pages/admin';
import PaymentSuccessPage from './pages/payment/success';
import TermsOfService from './components/legal/TermsOfService';
import DataPolicy from './components/legal/DataPolicy';
import Contact from './components/legal/Contact';
import OpportunityPage from './pages/opportunity';
import ResourcesPage from './pages/resources';
import CommunityPage from './pages/community';
import DashboardPage from './pages/dashboard';
import LandingPageEditor from './pages/landing-page-editor';
import Newsletter from './components/newsletter/Newsletter';
import { Toaster } from 'sonner';
import { BonusSidebar } from './components/layout/bonus-sidebar';
import { VoiceFlowChat } from './components/voiceflow/chat-widget';
import { Navbar } from './components/layout/navbar';
import Footer from './components/layout/footer';
import { UserProvider } from '@/lib/context/user-context';

function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <p className="text-base font-semibold text-indigo-600">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Page not found</h1>
        <p className="mt-6 text-base leading-7 text-gray-600">Sorry, we couldn't find the page you're looking for.</p>
        <div className="mt-10">
          <a href="/" className="text-sm font-semibold leading-7 text-indigo-600">
            <span aria-hidden="true">&larr;</span> Back to home
          </a>
        </div>
      </div>
    </div>
  );
}

function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <Toaster position="top-right" />
      <Routes>
        {/* Auth Layout Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<AuthForm mode="login" />} />
          <Route path="/register" element={<AuthForm mode="register" />} />
        </Route>

        {/* Main Layout Routes */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/with/:username" element={<ReferralPage />} />
          <Route path="/@:username" element={<UserProfilePage />} />
          <Route path="/pnp/packages" element={<PNPPackagesPage />} />
          <Route path="/csr-original" element={<CSROriginalPage />} />
          <Route path="/youtube" element={<YouTubePage />} />
          <Route path="/meetings" element={<MeetingsPage />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/payment/success" element={<PaymentSuccessPage />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/data-policy" element={<DataPolicy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/opportunity" element={<OpportunityPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/landing-page-editor" element={<LandingPageEditor />} />
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Global Components */}
      <BonusBanner />
      <BonusSidebar />
      <AdminToggle />
      <Newsletter />
      <VoiceFlowChat />
    </UserProvider>
  );
}