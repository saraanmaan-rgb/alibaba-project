import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

export default function FilterSidebar() {
  return (
    <div className="w-[240px] hidden lg:block border-t border-brand-border pt-4">
       {/* Categories */}
       <div className="mb-6 border-b border-brand-border pb-4">
         <div className="flex justify-between items-center mb-3 font-bold text-brand-dark text-[15px]">
            Category <ChevronDown size={18} className="text-brand-lightgray" />
         </div>
         <ul className="text-brand-gray space-y-3 text-[15px]">
            <li><Link to="#" className="hover:text-brand-blue">Mobile accessory</Link></li>
            <li><Link to="#" className="hover:text-brand-blue">Electronics</Link></li>
            <li><Link to="#" className="hover:text-brand-blue">Smartphones</Link></li>
            <li><Link to="#" className="hover:text-brand-blue">Modern tech</Link></li>
            <li><button className="text-brand-blue font-medium mt-1">See all</button></li>
         </ul>
       </div>

       {/* Brands */}
       <div className="mb-6 border-b border-brand-border pb-4">
         <div className="flex justify-between items-center mb-3 font-bold text-brand-dark text-[15px]">
            Brands <ChevronDown size={18} className="text-brand-lightgray" />
         </div>
         <div className="space-y-3">
           {['Samsung', 'Apple', 'Huawei', 'Pocco', 'Lenovo'].map((brand, i) => (
              <label key={i} className="flex items-center gap-3 text-[15px] text-brand-dark cursor-pointer">
                 <input type="checkbox" defaultChecked={i === 0 || i === 3} className="w-5 h-5 rounded border-brand-lightgray text-brand-blue focus:ring-brand-blue" />
                 <span>{brand}</span>
              </label>
           ))}
           <button className="text-brand-blue font-medium mt-2">See all</button>
         </div>
       </div>

       {/* Features */}
       <div className="mb-6 border-b border-brand-border pb-4">
         <div className="flex justify-between items-center mb-3 font-bold text-brand-dark text-[15px]">
            Features <ChevronDown size={18} className="text-brand-lightgray" />
         </div>
         <div className="space-y-3">
           {['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory'].map((feat, i) => (
              <label key={i} className="flex items-center gap-3 text-[15px] text-brand-dark cursor-pointer">
                 <input type="checkbox" defaultChecked={i === 0} className="w-5 h-5 rounded border-brand-lightgray text-brand-blue focus:ring-brand-blue" />
                 <span>{feat}</span>
              </label>
           ))}
           <button className="text-brand-blue font-medium mt-2">See all</button>
         </div>
       </div>

       {/* Price Range */}
       <div className="mb-6 border-b border-brand-border pb-4">
         <div className="flex justify-between items-center mb-3 font-bold text-brand-dark text-[15px]">
            Price range <ChevronDown size={18} className="text-brand-lightgray" />
         </div>
         <div className="mt-4 mb-3 h-1 bg-gray-200 rounded relative">
            <div className="absolute left-1/4 right-1/4 h-1 bg-brand-blue"></div>
            <div className="absolute left-1/4 -mt-2 w-5 h-5 rounded-full bg-white border border-gray-300 shadow"></div>
            <div className="absolute right-1/4 -mt-2 w-5 h-5 rounded-full bg-white border border-gray-300 shadow"></div>
         </div>
         <div className="flex items-center gap-2 mb-3">
            <div className="flex-1">
               <label className="text-[14px] text-brand-dark mb-1 block">Min</label>
               <input type="number" placeholder="0" className="w-full border border-brand-border rounded p-2 text-sm focus:outline-none focus:border-brand-blue" />
            </div>
            <div className="flex-1">
               <label className="text-[14px] text-brand-dark mb-1 block">Max</label>
               <input type="number" placeholder="999999" className="w-full border border-brand-border rounded p-2 text-sm focus:outline-none focus:border-brand-blue" />
            </div>
         </div>
         <button className="w-full py-2 bg-white border border-brand-border rounded text-brand-blue font-medium hover:bg-gray-50 transition shadow-sm">
            Apply
         </button>
       </div>
       
       {/* Condition */}
       <div className="mb-6 border-b border-brand-border pb-4">
         <div className="flex justify-between items-center mb-3 font-bold text-brand-dark text-[15px]">
            Condition <ChevronDown size={18} className="text-brand-lightgray" />
         </div>
         <div className="space-y-3">
           {['Any', 'Refurbished', 'Brand new', 'Old items'].map((cond, i) => (
              <label key={i} className="flex items-center gap-3 text-[15px] text-brand-dark cursor-pointer">
                 <input type="radio" name="condition" defaultChecked={i === 0} className="w-5 h-5 text-brand-blue focus:ring-brand-blue" />
                 <span>{cond}</span>
              </label>
           ))}
         </div>
       </div>

       {/* Ratings */}
       <div className="mb-6">
         <div className="flex justify-between items-center mb-3 font-bold text-brand-dark text-[15px]">
            Ratings <ChevronDown size={18} className="text-brand-lightgray" />
         </div>
         <div className="space-y-3">
            {[5, 4, 3, 2].map((rating, i) => (
              <label key={i} className="flex items-center gap-3 text-[15px] text-brand-dark cursor-pointer">
                 <input type="checkbox" className="w-5 h-5 rounded border-brand-lightgray text-brand-blue focus:ring-brand-blue" />
                 <div className="flex text-[#FF9017]">
                   {[...Array(5)].map((_, j) => (
                     <span key={j} className={j < rating ? "text-[#FF9017]" : "text-gray-300"}>★</span>
                   ))}
                 </div>
              </label>
            ))}
         </div>
       </div>
    </div>
  );
}
