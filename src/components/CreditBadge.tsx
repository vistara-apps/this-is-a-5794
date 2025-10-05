import React, { useState } from 'react';
import { Zap, Plus } from 'lucide-react';
import { PurchaseCreditsModal } from './PurchaseCreditsModal';

interface CreditBadgeProps {
  credits: number;
  tier: 'free' | 'pro' | 'creator';
}

export function CreditBadge({ credits, tier }: CreditBadgeProps) {
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  const isLow = tier === 'free' && credits < 5;
  const isUnlimited = tier === 'pro' || tier === 'creator';

  return (
    <>
      <div
        className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border transition-all cursor-pointer hover:shadow-glow ${
          isLow
            ? 'bg-orange-500/10 border-orange-500/30 text-orange-400'
            : isUnlimited
            ? 'bg-success/10 border-success/30 text-success'
            : 'bg-primary/10 border-primary/30 text-primary'
        }`}
        onClick={() => !isUnlimited && setShowPurchaseModal(true)}
      >
        <Zap className="w-4 h-4" />
        <span className="text-sm font-medium">
          {isUnlimited ? 'Unlimited' : credits}
        </span>
        {!isUnlimited && (
          <Plus className="w-3 h-3 opacity-60" />
        )}
      </div>

      <PurchaseCreditsModal
        isOpen={showPurchaseModal}
        onClose={() => setShowPurchaseModal(false)}
      />
    </>
  );
}