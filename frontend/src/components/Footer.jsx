import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-brand-border pt-12 pb-6 font-inter mt-auto">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-brand-blue rounded flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <span className="text-2xl font-bold text-brand-blue tracking-tight">Brand</span>
            </Link>
            <p className="text-sm text-brand-gray mb-6">
              Best information about the company goes here but now dummy text is.
            </p>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">f</div>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">tw</div>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">in</div>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">ig</div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-4">About</h4>
            <ul className="space-y-3 text-sm text-brand-gray">
              <li><Link to="/" className="hover:text-brand-blue">About Us</Link></li>
              <li><Link to="/" className="hover:text-brand-blue">Find store</Link></li>
              <li><Link to="/" className="hover:text-brand-blue">Categories</Link></li>
              <li><Link to="/" className="hover:text-brand-blue">Blogs</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-4">Partnership</h4>
            <ul className="space-y-3 text-sm text-brand-gray">
              <li><Link to="/" className="hover:text-brand-blue">About Us</Link></li>
              <li><Link to="/" className="hover:text-brand-blue">Find store</Link></li>
              <li><Link to="/" className="hover:text-brand-blue">Categories</Link></li>
              <li><Link to="/" className="hover:text-brand-blue">Blogs</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-4">Information</h4>
            <ul className="space-y-3 text-sm text-brand-gray">
              <li><Link to="/" className="hover:text-brand-blue">Help Center</Link></li>
              <li><Link to="/" className="hover:text-brand-blue">Money Refund</Link></li>
              <li><Link to="/" className="hover:text-brand-blue">Shipping</Link></li>
              <li><Link to="/" className="hover:text-brand-blue">Contact us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-4">For users</h4>
            <ul className="space-y-3 text-sm text-brand-gray">
              <li><Link to="/admin/login" className="hover:text-brand-blue">Login</Link></li>
              <li><Link to="/admin/login" className="hover:text-brand-blue">Register</Link></li>
              <li><Link to="/admin" className="hover:text-brand-blue">Settings</Link></li>
              <li><Link to="/cart" className="hover:text-brand-blue">My Orders</Link></li>
            </ul>
          </div>

        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-brand-border pt-6 text-sm text-brand-gray">
           <p>© 2026 Ecommerce.</p>
           <div className="flex gap-4 mt-4 md:mt-0 items-center">
              <span>English 🇺🇸 ▼</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
