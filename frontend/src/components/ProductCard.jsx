import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded border border-brand-border p-4 hover:shadow-md transition cursor-pointer flex flex-col h-full min-h-[280px]"
    >
      <div className="h-40 mb-3 flex items-center justify-center p-2">
        <img
          src={product.image_url}
          alt={product.name}
          className="max-h-full max-w-full object-contain mix-blend-multiply"
        />
      </div>
      <div className="mt-auto">
        <div className="font-bold text-brand-dark mb-1">
          From USD {product.price.toFixed(2)}
        </div>
        <div className="text-sm text-brand-lightgray line-clamp-2 leading-snug">
          {product.description || product.name}
        </div>
      </div>
    </div>
  );
}
