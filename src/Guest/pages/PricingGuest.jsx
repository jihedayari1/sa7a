// guest/pages/PricingPage.js
import React from 'react';
import PricingGuest from '../components/PricingGuest';
import NavBar from '../components/NavBar';
export default function GuestPricingPage() {
  return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-cyan-900">
         
          <PricingGuest />
    </div>
  );
}