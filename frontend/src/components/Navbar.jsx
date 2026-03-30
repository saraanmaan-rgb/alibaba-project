import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/store';
import { ShoppingCart, Search, User, Heart, MessageSquare, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { cart, token, logout } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate('/');
    }
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="bg-white border-b border-brand-border">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between gap-8">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-10 h-10 bg-brand-blue rounded flex items-center justify-center">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <span className="text-2xl font-bold text-brand-blue tracking-tight">Brand</span>
        </Link>
        
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl hidden md:flex">
          <form onSubmit={handleSearch} className="flex w-full border-2 border-brand-blue rounded-lg overflow-hidden h-[42px]">
            <input
              type="text"
              placeholder="Search"
              className="w-full text-brand-dark px-4 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select className="px-3 border-l border-brand-blue bg-white text-sm text-brand-dark h-full outline-none min-w-[120px] cursor-pointer hover:bg-gray-50">
              <option>All category</option>
            </select>
            <button type="submit" className="bg-brand-blue text-white px-6 font-medium text-sm hover:bg-blue-700 transition">
              Search
            </button>
          </form>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center gap-1 cursor-pointer text-brand-lightgray hover:text-brand-blue" onClick={() => token ? navigate('/admin') : navigate('/admin/login')}>
            <User className="w-5 h-5" />
            <span className="text-xs">Profile</span>
          </div>
          
          <div className="flex flex-col items-center gap-1 cursor-pointer text-brand-lightgray hover:text-brand-blue hidden sm:flex">
            <MessageSquare className="w-5 h-5" />
            <span className="text-xs">Message</span>
          </div>

          <div className="flex flex-col items-center gap-1 cursor-pointer text-brand-lightgray hover:text-brand-blue hidden sm:flex">
            <Heart className="w-5 h-5" />
            <span className="text-xs">Orders</span>
          </div>
          
          <Link to="/cart" className="flex flex-col items-center gap-1 cursor-pointer text-brand-lightgray hover:text-brand-blue relative">
            <ShoppingCart className="w-5 h-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-brand-blue text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
            <span className="text-xs">My cart</span>
          </Link>
          
          {token && (
            <button onClick={() => { logout(); navigate('/'); }} className="text-xs text-red-500 font-medium ml-2">
              Logout
            </button>
          )}
        </div>
      </div>
      
      {/* Secondary Nav / Categories row (Desktop) */}
      <div className="hidden md:block border-t border-brand-border">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 font-medium text-brand-dark hover:text-brand-blue">
               <Menu className="w-5 h-5" /> All category
            </button>
            <div className="flex items-center gap-6 text-brand-gray text-sm font-medium">
              <Link to="/" className="hover:text-brand-blue">Hot offers</Link>
              <Link to="/" className="hover:text-brand-blue">Gift boxes</Link>
              <Link to="/" className="hover:text-brand-blue">Projects</Link>
              <Link to="/" className="hover:text-brand-blue">Menu item</Link>
              <Link to="/" className="flex items-center gap-1 hover:text-brand-blue">Help <span className="text-[10px]">▼</span></Link>
            </div>
          </div>
          <div className="flex items-center gap-4 text-brand-dark text-sm font-medium">
            <span>English, USD ▼</span>
            <span>Ship to 🇩🇪 ▼</span>
          </div>
        </div>
      </div>
    </header>
  );
}
