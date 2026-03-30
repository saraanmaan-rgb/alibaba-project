import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export default function ProductListItem({ product }) {
  return (
    <div className="bg-white border border-brand-border rounded p-4 flex flex-col md:flex-row gap-6 hover:shadow-md transition relative">
       {/* Heart Icon positioned top right */}
       <div className="absolute right-4 top-4 border border-brand-border rounded p-1.5 text-brand-blue hover:bg-blue-50 cursor-pointer hidden md:block">
          <Heart size={20} />
       </div>

       <div className="w-full md:w-[200px] h-[200px] flex items-center justify-center shrink-0">
          <img src={product.image_url} alt={product.name} className="max-h-full max-w-full object-contain mix-blend-multiply" />
       </div>
       
       <div className="flex-1 flex flex-col pt-2 pr-12">
          <h3 className="text-lg font-bold text-brand-dark mb-2 hover:text-brand-blue transition cursor-pointer leading-tight">
             {product.name}
          </h3>
          
          <div className="flex items-center gap-3 mb-2">
             <span className="text-[20px] font-bold text-brand-dark">${product.price.toFixed(2)}</span>
             {product.original_price && (
                <span className="text-brand-lightgray line-through text-[14px]">
                   ${product.original_price.toFixed(2)}
                </span>
             )}
          </div>
          
          <div className="flex items-center gap-2 mb-3">
            <div className="flex text-[#FF9017]">
               {[...Array(5)].map((_, j) => (
                 <span key={j} className={j < Math.floor(product.rating || 4) ? "text-[#FF9017]" : "text-gray-300"}>★</span>
               ))}
            </div>
            <span className="text-[#FF9017] font-bold text-[14px]">{product.rating || 7.5}</span>
            <span className="w-1 h-1 rounded-full bg-brand-lightgray"></span>
            <span className="text-brand-lightgray text-[14px]">{product.orders || 154} orders</span>
            <span className="w-1 h-1 rounded-full bg-brand-lightgray"></span>
            <span className="text-[#00B517] text-[14px] font-medium">Free Shipping</span>
          </div>

          <p className="text-[15px] text-brand-gray mb-3 line-clamp-2 max-w-2xl leading-relaxed">
            {product.description || 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.'}
          </p>

          <Link to={`/product/${product.id || 1}`} className="text-brand-blue font-medium mt-auto text-[15px] hover:underline w-max">
             View details
          </Link>
       </div>
    </div>
  );
}
