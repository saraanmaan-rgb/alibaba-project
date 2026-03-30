import React from 'react';
import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({ quantity, onChange }) {
  const handleDecrement = () => {
    if (quantity > 1) onChange(quantity - 1);
  };

  const handleIncrement = () => {
    onChange(quantity + 1);
  };

  return (
    <div className="flex items-center gap-2 mb-4 w-full">
      <span className="text-[14px] text-brand-dark w-16">Quantity:</span>
      <div className="flex items-center border border-brand-border rounded h-9 bg-white">
        <button 
          onClick={handleDecrement}
          className="w-10 h-full flex items-center justify-center text-brand-gray hover:bg-gray-50 border-r border-brand-border"
          disabled={quantity <= 1}
        >
          <Minus size={16} />
        </button>
        <div className="w-12 h-full flex items-center justify-center text-[15px] font-medium text-brand-dark">
          {quantity}
        </div>
        <button 
          onClick={handleIncrement}
          className="w-10 h-full flex items-center justify-center text-brand-gray hover:bg-gray-50 border-l border-brand-border"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
