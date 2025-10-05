import React, { useState } from 'react';
import { X, Zap, CreditCard, Crown } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAuthStore } from '../store/authStore';

interface PurchaseCreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PurchaseCreditsModal({ isOpen, onClose }: PurchaseCreditsModalProps) {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [selectedOption, setSelectedOption] = useState<'credits' | 'pro' | null>(null);
  const { purchaseCredits, upgradeToPro } = usePaymentContext();
  const { updateCredits, upgradeTier } = useAuthStore();

  if (!isOpen) return null;

  const handlePurchase = async (type: 'credits' | 'pro') => {
    setIsPurchasing(true);
    setSelectedOption(type);
    
    try {
      if (type === 'credits') {
        await purchaseCredits('$2.50');
        updateCredits(10); // Add 10 credits
      } else {
        await upgradeToPro();
        upgradeTier('pro');
      }
      onClose();
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsPurchasing(false);
      setSelectedOption(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface border border-border rounded-lg max-w-md w-full p-6 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Get More Credits</h2>
          <button
            onClick={onClose}
            className="p-2 text-textMuted hover:text-text rounded-lg hover:bg-bg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Options */}
        <div className="space-y-4">
          {/* Quick Credits */}
          <div className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">10 Generations</h3>
                  <p className="text-sm text-textMuted">$2.50 • $0.25 each</p>
                </div>
              </div>
              <button
                onClick={() => handlePurchase('credits')}
                disabled={isPurchasing}
                className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center space-x-2"
              >
                {isPurchasing && selectedOption === 'credits' ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <CreditCard className="w-4 h-4" />
                )}
                <span>Buy Now</span>
              </button>
            </div>
            <p className="text-xs text-textMuted">Perfect for experimenting with ideas</p>
          </div>

          {/* Pro Subscription */}
          <div className="border border-accent/30 rounded-lg p-4 bg-accent/5 hover:border-accent/50 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Crown className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold">Pro Unlimited</h3>
                  <p className="text-sm text-textMuted">$9/month • Cancel anytime</p>
                </div>
              </div>
              <button
                onClick={() => handlePurchase('pro')}
                disabled={isPurchasing}
                className="px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center space-x-2"
              >
                {isPurchasing && selectedOption === 'pro' ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Crown className="w-4 h-4" />
                )}
                <span>Upgrade</span>
              </button>
            </div>
            <div className="text-xs text-textMuted space-y-1">
              <p>✓ Unlimited generations</p>
              <p>✓ AI mastering included</p>
              <p>✓ Priority processing</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-border">
          <p className="text-xs text-textMuted text-center">
            Payments processed securely via blockchain
          </p>
        </div>
      </div>
    </div>
  );
}