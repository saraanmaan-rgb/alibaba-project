import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ProductListItem from '../components/ProductListItem';
import FilterSidebar from '../components/FilterSidebar';
import ViewToggle from '../components/ViewToggle';

const hardcodedProducts = [
  { id: 1, name: 'Canon Cmera EOS 2000, Black 10x zoom', price: 998.00, original_price: 1128.00, image_url: '/images/Screenshot 2026-03-19 120854.png' },
  { id: 2, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, image_url: '/images/Screenshot 2026-03-19 120908.png' },
  { id: 3, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, image_url: '/images/Screenshot 2026-03-19 120923.png' },
  { id: 4, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, image_url: '/images/Screenshot 2026-03-19 120937.png' },
  { id: 5, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, original_price: 1128.00, image_url: '/images/Item (8).png' },
  { id: 6, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, image_url: '/images/Item (9).png' }
];

export default function ProductListPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  
  const viewMode = searchParams.get('view') === 'list' ? 'list' : 'grid';

  const handleViewChange = (mode) => {
    searchParams.set('view', mode);
    navigate({ search: searchParams.toString() });
  };

  return (
    <div className="bg-brand-graybg min-h-screen py-4 font-inter text-brand-dark">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
         
         {/* Breadcrumbs */}
         <div className="flex items-center gap-2 text-brand-lightgray text-[14px] mb-4">
            <Link to="/" className="hover:text-brand-blue">Home</Link>
            <ChevronRight size={14} />
            <span className="cursor-pointer hover:text-brand-blue">Clothings</span>
            <ChevronRight size={14} />
            <span className="cursor-pointer hover:text-brand-blue">Men's wear</span>
            <ChevronRight size={14} />
            <span className="text-brand-gray cursor-pointer">Summer clothing</span>
         </div>

         <div className="flex flex-col lg:flex-row gap-6">
            
            <FilterSidebar />

            <div className="flex-1">
               {/* Top Control Bar */}
               <div className="bg-white border border-brand-border p-3 rounded mb-4 flex flex-col md:flex-row items-center justify-between shadow-sm">
                  <div className="text-brand-dark text-[15px]">
                     <span className="font-bold">12,911 items in </span>
                     <span className="font-bold">Mobile accessory</span>
                  </div>
                  <div className="flex items-center gap-4 mt-3 md:mt-0">
                     <label className="flex items-center gap-2 cursor-pointer text-[15px] text-brand-dark">
                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-brand-lightgray text-brand-blue focus:ring-brand-blue" />
                        Verified only
                     </label>
                     <select className="border border-brand-border rounded px-3 py-1.5 text-[15px] text-brand-dark focus:outline-none focus:border-brand-blue bg-white">
                        <option>Featured</option>
                        <option>Newest</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                     </select>
                     <ViewToggle currentView={viewMode} onViewChange={handleViewChange} />
                  </div>
               </div>

               {/* Product Grid */}
               <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" : "flex flex-col gap-4"}>
                  {hardcodedProducts.map(product => (
                    viewMode === 'grid' ? (
                       <ProductCard key={product.id} product={product} />
                    ) : (
                       <ProductListItem key={product.id} product={product} />
                    )
                  ))}
               </div>
               
               {/* Pagination */}
               <div className="mt-8 flex justify-end">
                   <div className="flex items-center gap-2">
                       <select className="border border-brand-border rounded px-3 py-1.5 text-[15px] text-brand-dark focus:outline-none focus:border-brand-blue bg-white mr-4">
                          <option>Show 10</option>
                          <option>Show 20</option>
                          <option>Show 50</option>
                       </select>
                       <div className="flex border border-brand-border rounded bg-white overflow-hidden shadow-sm">
                          <button className="px-3 py-1.5 border-r border-brand-border text-brand-dark hover:bg-gray-50 bg-white cursor-pointer"><ChevronRight className="rotate-180" size={18} /></button>
                          <button className="px-4 py-1.5 border-r border-brand-border bg-gray-100 text-brand-dark font-medium cursor-pointer cursor-default">1</button>
                          <button className="px-4 py-1.5 border-r border-brand-border text-brand-dark hover:bg-gray-50 font-medium cursor-pointer">2</button>
                          <button className="px-4 py-1.5 border-r border-brand-border text-brand-dark hover:bg-gray-50 font-medium cursor-pointer">3</button>
                          <button className="px-3 py-1.5 text-brand-dark hover:bg-gray-50 font-medium bg-white cursor-pointer"><ChevronRight size={18} /></button>
                       </div>
                   </div>
               </div>

            </div>
         </div>
      </div>
    </div>
  );
}
