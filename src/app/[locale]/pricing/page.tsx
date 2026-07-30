'use client';

import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = async (priceId: string) => {
    setLoading(priceId);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      });
      const { url } = await res.json();
      if (url) window.location.href = url;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Επέλεξε το πακέτο σου</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border rounded-xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Βασικό</h2>
          <p className="text-4xl font-bold my-4">9€ <span className="text-base font-normal">/μήνα</span></p>
          <ul className="list-disc ml-5 mb-6">
            <li>Παρακολούθηση έως 3 συνδρομές</li>
            <li>Ειδοποιήσεις για αυξήσεις</li>
          </ul>
          <button
            onClick={() => handleCheckout(process.env.NEXT_PUBLIC_STRIPE_PRICE_9_EUR!)}
            disabled={loading === process.env.NEXT_PUBLIC_STRIPE_PRICE_9_EUR}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading === process.env.NEXT_PUBLIC_STRIPE_PRICE_9_EUR ? 'Ανακατεύθυνση...' : 'Αγορά τώρα'}
          </button>
        </div>
        <div className="border rounded-xl p-6 shadow-sm border-blue-500">
          <h2 className="text-2xl font-bold">Pro</h2>
          <p className="text-4xl font-bold my-4">19€ <span className="text-base font-normal">/μήνα</span></p>
          <ul className="list-disc ml-5 mb-6">
            <li>Απεριόριστες συνδρομές</li>
            <li>Προηγμένες αναλύσεις</li>
            <li>Προτεραιότητα υποστήριξης</li>
          </ul>
          <button
            onClick={() => handleCheckout(process.env.NEXT_PUBLIC_STRIPE_PRICE_19_EUR!)}
            disabled={loading === process.env.NEXT_PUBLIC_STRIPE_PRICE_19_EUR}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading === process.env.NEXT_PUBLIC_STRIPE_PRICE_19_EUR ? 'Ανακατεύθυνση...' : 'Αγορά τώρα'}
          </button>
        </div>
      </div>
    </div>
  );
}