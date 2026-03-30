import { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CountdownTimer from '../components/CountdownTimer';
import { User, Shield, Package, ArrowRight, Search, Menu, Mail } from 'lucide-react';
import heroBannerImage from '../assets/banner.png';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5001/api/products')
      .then(res => { setProducts(res.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  return (
    <div className="bg-brand-graybg min-h-screen pb-0 font-inter text-brand-dark">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
        
        {/* TOP BANNER / SIDEBAR SECTION */}
        <div className="bg-white border border-brand-border rounded p-4 mb-5 flex flex-col lg:flex-row gap-4 h-[400px]">
          {/* Left Categories Sidebar */}
          <div className="w-[250px] shrink-0 font-medium text-brand-gray text-sm space-y-2 flex flex-col justify-start overflow-hidden hidden lg:flex">
             {['Automobiles', 'Clothes and wear', 'Home interiors', 'Computer and tech', 'Tools, equipments', 'Sports and outdoor', 'Animal and pets', 'Machinery tools', 'More category'].map((cat, i) => (
               <Link key={i} to={`/?category=${encodeURIComponent(cat)}`} className={`block px-3 py-2 rounded transition ${i === 0 ? 'bg-[#E5F1FF] text-brand-dark font-medium' : 'hover:bg-blue-50 hover:text-brand-dark'}`}>
                 {cat}
               </Link>
             ))}
          </div>

          {/* Center Hero Banner */}
          <div className="flex-1 rounded-[6px] overflow-hidden relative" style={{ backgroundImage: `url(${heroBannerImage})`, backgroundColor: '#E0E8F0', backgroundSize: 'cover', backgroundPosition: 'center' }}>
             {/* Image contains baked-in text and button */}
          </div>

          {/* Right Info Cards */}
          <div className="w-[200px] shrink-0 flex flex-col gap-3">
            <div className="bg-[#E3F2FD] rounded p-3 text-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-[#8CDEFF] rounded-full flex items-center justify-center text-white shrink-0">
                  <User size={20} className="text-brand-blue" />
                </div>
                <div className="font-medium text-brand-dark leading-snug">Hi, user<br />let's get stated</div>
              </div>
              <button className="w-full bg-brand-blue text-white font-medium py-1.5 rounded-md mb-2 hover:bg-blue-700 transition">Join now</button>
              <button className="w-full bg-white text-brand-blue font-medium py-1.5 rounded-md border border-brand-border hover:bg-gray-50 transition">Log in</button>
            </div>
            
            <div className="bg-[#F38332] text-white rounded p-3 flex items-start gap-2 h-full">
              <span className="text-sm leading-snug">Get US $10 off with a new supplier</span>
            </div>
            <div className="bg-[#55BDC3] text-white rounded p-3 flex items-start gap-2 h-full">
               <span className="text-sm leading-snug">Send quotes with supplier preferences</span>
            </div>
          </div>
        </div>
        
        {/* DEALS AND OFFERS BLOCK */}
        <div className="bg-white border border-brand-border rounded flex flex-col md:flex-row mb-5 overflow-hidden">
           <div className="p-5 border-r border-brand-border w-[280px] shrink-0">
              <h3 className="text-xl font-bold text-brand-dark mb-1">Deals and offers</h3>
              <p className="text-brand-gray text-sm mb-4">Hygiene equipments</p>
              <CountdownTimer />
           </div>
           
           <div className="flex-1 grid grid-cols-2 md:grid-cols-5 divide-x divide-y md:divide-y-0 divide-brand-border">
              {[
                '/images/Screenshot 2026-03-19 120854.png',
                '/images/Screenshot 2026-03-19 120908.png',
                '/images/Screenshot 2026-03-19 120923.png',
                '/images/Screenshot 2026-03-19 120937.png',
                '/images/Screenshot 2026-03-29 114203.png'
              ].map((src, i) => (
                 <Link to="/products" key={i} className="p-4 flex flex-col items-center justify-center group cursor-pointer hover:bg-gray-50 min-h-[160px]">
                    <img src={src} className="w-full max-h-48 object-contain mix-blend-multiply transition group-hover:-translate-y-1" alt="Deal" />
                 </Link>
              ))}
           </div>
        </div>

        {/* HOME AND OUTDOOR BLOCK */}
        <div className="bg-white border border-brand-border rounded flex flex-col md:flex-row mb-5 h-auto md:h-[260px] overflow-hidden">
           <div className="w-full md:w-[280px] shrink-0 relative bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/homeout/300/400')", backgroundColor: '#F4D3BA'}}>
             <div className="absolute inset-0 bg-[#E5D2A6]/50"></div>
             <div className="relative z-10 p-5">
               <h3 className="text-xl font-bold text-brand-dark mb-4 max-w-[120px]">Home and outdoor</h3>
               <button className="bg-white text-brand-dark font-medium px-4 py-2 rounded hover:bg-gray-50 transition w-max text-sm shadow-sm">Source now</button>
             </div>
           </div>
           <div className="flex-1 grid grid-cols-2 md:grid-cols-4 grid-rows-4 md:grid-rows-2 divide-x divide-y divide-brand-border">
              {[
                '/images/Item.png',
                '/images/Item (1).png',
                '/images/Item (2).png',
                '/images/Item (3).png',
                '/images/Item (4).png',
                '/images/Item (5).png',
                '/images/Item (6).png',
                '/images/Item (7).png',
              ].map((src, i) => (
                <Link to="/products" key={i} className="flex justify-center items-center group cursor-pointer hover:bg-gray-50 bg-white">
                  <img src={src} className="w-[180px] h-full object-contain mix-blend-multiply transform group-hover:scale-[1.02] transition" alt="Home item" />
                </Link>
              ))}
           </div>
        </div>

        {/* CONSUMER ELECTRONICS BLOCK */}
        <div className="bg-white border border-brand-border rounded flex flex-col md:flex-row mb-5 h-auto md:h-[260px] overflow-hidden">
           <div className="w-full md:w-[280px] shrink-0 relative bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/electronics/300/400')", backgroundColor: '#E2EAF1'}}>
             <div className="relative z-10 p-5">
               <h3 className="text-xl font-bold text-brand-dark mb-4 max-w-[150px]">Consumer electronics and gadgets</h3>
               <button className="bg-white text-brand-dark font-medium px-4 py-2 rounded hover:bg-gray-50 transition w-max text-sm shadow-sm">Source now</button>
             </div>
           </div>
           <div className="flex-1 grid grid-cols-2 md:grid-cols-4 grid-rows-4 md:grid-rows-2 divide-x divide-y divide-brand-border">
              {[
                '/images/Item (8).png',
                '/images/Item (9).png',
                '/images/Item (10).png',
                '/images/Item (11).png',
                '/images/Item (12).png',
                '/images/Item (13).png',
                '/images/Item (14).png',
                '/images/Item (15).png',
              ].map((src, i) => (
                <Link to="/products" key={i} className="flex justify-center items-center group cursor-pointer hover:bg-gray-50 bg-white">
                  <img src={src} className="w-[180px] h-full object-contain mix-blend-multiply transform group-hover:scale-[1.02] transition" alt="Electronics item" />
                </Link>
              ))}
           </div>
        </div>

        {/* BANNER BLOCK */}
        <div className="rounded border border-brand-border mb-5 flex relative bg-gradient-to-r from-[#2181DA] to-[#145CB3]">
           <div className="p-8 flex-1 text-white relative z-10 flex items-center justify-between w-full">
              <div>
                 <h2 className="text-2xl font-bold mb-1">An easy way to send <br />requests to all suppliers</h2>
                 <p className="text-sm text-blue-100 hidden md:block">Lorem ipsum dolor sit amet, consectetur adipisicing <br />elit, sed do eiusmod tempor incididunt.</p>
              </div>
              <div className="bg-white rounded p-4 shadow-lg w-[320px] shrink-0 transform translate-y-8 hidden lg:block border border-brand-border pb-6">
                 <h3 className="font-bold text-brand-dark mb-3 text-lg">Send quote to suppliers</h3>
                 <input type="text" placeholder="What item you need?" className="w-full border border-brand-border rounded p-2 text-sm mb-2" />
                 <textarea placeholder="Type more details" className="w-full border border-brand-border rounded p-2 text-sm mb-2 h-16 resize-none" />
                 <div className="flex gap-2 mb-3">
                   <input type="text" placeholder="Quantity" className="w-2/3 border border-brand-border rounded p-2 text-sm" />
                   <select className="w-1/3 border border-brand-border rounded p-2 text-sm bg-white"><option>Pcs</option></select>
                 </div>
                 <button className="bg-brand-blue text-white font-medium py-2 px-4 rounded hover:bg-blue-700 transition">Send inquiry</button>
              </div>
           </div>
        </div>

        {/* RECOMMENDED ITEMS */}
        <Link to="/products" className="block mb-5 mt-8 overflow-hidden rounded cursor-pointer hover:opacity-95 transition">
           <img src="/images/Section-recommend (1).png" alt="Recommended items block" className="w-full h-auto object-contain" />
        </Link>
        
        {/* EXTRA SERVICES */}
        <div className="mb-5">
           <h2 className="text-xl font-bold text-brand-dark mb-4">Our extra services</h2>
           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {['Source from Industry Hubs', 'Customize Your Products', 'Fast, reliable shipping by ocean or air', 'Product monitoring and inspection'].map((title, i) => (
                 <div key={i} className="bg-white rounded border border-brand-border overflow-hidden group cursor-pointer">
                    <div className="h-28 bg-gray-200 relative overflow-hidden">
                       <img src={`https://picsum.photos/seed/ex${i}/300/150`} className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-80" />
                       <div className="absolute right-4 -bottom-6 w-12 h-12 rounded-full border-2 border-white bg-[#D1E7FF] flex items-center justify-center z-10 transition group-hover:bg-brand-blue group-hover:text-white text-brand-dark">
                          <Search size={20} className={i === 0 ? "fill-brand-dark group-hover:fill-white" : ""} />
                       </div>
                    </div>
                    <div className="p-4 pt-6 text-brand-dark font-medium leading-snug w-[140px] text-[15px]">{title}</div>
                 </div>
              ))}
           </div>
        </div>

        {/* REGIONS */}
        <div className="mb-8">
           <h2 className="text-xl font-bold text-brand-dark mb-4">Suppliers by region</h2>
           <div className="grid grid-cols-2 md:grid-cols-5 gap-y-4 gap-x-2">
              {['Arabic Emirates', 'Australia', 'United States', 'Russia', 'Italy', 'Denmark', 'France', 'Arabic Emirates', 'China', 'Great Britain'].map((country, i) => (
                 <div key={i} className="flex items-center gap-3 group cursor-pointer">
                    <img src={`https://flagsapi.com/${['AE', 'AU', 'US', 'RU', 'IT', 'DK', 'FR', 'AE', 'CN', 'GB'][i]}/flat/32.png`} className="w-7 h-5 object-cover" />
                    <div>
                       <div className="text-brand-dark text-[15px] group-hover:text-brand-blue">{country}</div>
                       <div className="text-brand-lightgray text-[11px]">shopname.ae</div>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </div>
      
      {/* NEWSLETTER */}
      <div className="bg-[#EFF2F4] py-10 flex flex-col items-center justify-center text-center mt-8">
         <h2 className="text-xl font-bold text-brand-dark mb-1">Subscribe on our newsletter</h2>
         <p className="text-brand-lightgray text-[15px] mb-6">Get daily news on upcoming offers from many suppliers all over the world</p>
         <div className="flex w-full max-w-sm gap-2">
            <div className="relative flex-1">
               <Mail className="absolute left-3 top-2.5 text-gray-400" size={20} />
               <input type="email" placeholder="Email" className="w-full border border-brand-border rounded pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-brand-blue" />
            </div>
            <button className="bg-brand-blue text-white px-5 rounded font-medium hover:bg-blue-700 transition">Subscribe</button>
         </div>
      </div>
    </div>
  );
}
