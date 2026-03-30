import { useStore } from '../store/store';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, CreditCard, ChevronLeft, ShoppingCart } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useStore();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxes = total * 0.1;
  const grandTotal = total + taxes;

  if (cart.length === 0) {
    return (
      <div className="bg-[#F7FAFC] min-h-[80vh] flex flex-col items-center justify-center">
        <div className="text-center p-12 bg-white rounded-md border border-brand-border">
          <ShoppingCart className="w-16 h-16 text-brand-lightgray mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-brand-dark mb-2">Cart is empty</h2>
          <p className="text-brand-gray mb-8">You haven't added any items to your cart yet.</p>
          <Link to="/" className="inline-flex items-center px-6 py-3 font-medium rounded shadow-sm text-white bg-brand-blue hover:bg-blue-700 transition">
            <ChevronLeft className="w-5 h-5 mr-2" /> Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7FAFC] min-h-screen py-8 font-inter">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-brand-dark mb-6">Shopping cart ({cart.length})</h1>
        
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Cart Items */}
          <div className="flex-1 bg-white border border-brand-border rounded-md shadow-sm">
            <ul className="divide-y divide-brand-border px-6">
              {cart.map(item => (
                <li key={item.id} className="py-6 flex flex-col sm:flex-row">
                  <div className="w-20 h-20 bg-gray-50 border border-brand-border rounded-md p-1 mr-6 flex-shrink-0">
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  
                  <div className="flex-1 text-sm">
                    <h3 className="text-brand-dark font-medium leading-tight mb-2 max-w-sm">{item.description || item.name}</h3>
                    <p className="text-brand-lightgray mb-4">Size: medium, Color: blue,  Material: Plastic <br /> Seller: Artel Market</p>
                    
                    <div className="flex gap-4">
                      <button onClick={() => removeFromCart(item.id)} className="text-red-500 font-medium hover:underline p-1">
                        Remove
                      </button>
                      <button className="text-brand-blue font-medium hover:underline p-1 border-l border-brand-border pl-4">
                        Save for later
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end sm:ml-4 mt-4 sm:mt-0 min-w-[120px]">
                    <div className="text-brand-dark font-bold text-lg mb-4 text-right">
                       ${item.price.toFixed(2)}
                    </div>
                    
                    <div className="flex items-center border border-brand-border rounded">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1.5 text-brand-gray hover:bg-gray-100 transition"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center text-sm font-medium border-x border-brand-border py-1.5">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1.5 text-brand-gray hover:bg-gray-100 transition"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="px-6 py-4 flex justify-between border-t border-brand-border">
               <Link to="/" className="text-brand-blue font-medium flex items-center hover:bg-blue-50 px-4 py-2 rounded transition">
                  <ChevronLeft className="w-5 h-5" /> Back to shop
               </Link>
               <button onClick={clearCart} className="text-brand-blue border border-brand-border font-medium px-4 py-2 rounded hover:bg-gray-50 transition">
                  Remove all
               </button>
            </div>
          </div>
          
          {/* Checkout Card */}
          <div className="w-full lg:w-[320px] shrink-0">
            <div className="bg-white border border-brand-border rounded-md shadow-sm p-5 mb-4">
               <div className="mb-4">
                 <h3 className="font-medium text-brand-gray mb-3 text-sm">Have a coupon?</h3>
                 <div className="flex">
                    <input type="text" placeholder="Add coupon" className="flex-1 border border-brand-border rounded-l-md px-3 py-2 text-sm focus:outline-none" />
                    <button className="px-4 border border-l-0 border-brand-border rounded-r-md text-brand-blue font-medium hover:bg-gray-50 text-sm">Apply</button>
                 </div>
               </div>
            </div>
            
            <div className="bg-white border border-brand-border rounded-md shadow-sm p-5">
              <div className="space-y-3 text-sm text-brand-gray mb-4 border-b border-brand-border pb-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-brand-dark font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount:</span>
                  <span className="text-red-500 font-medium">-$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax:</span>
                  <span className="text-brand-dark font-medium">${taxes.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center mb-6">
                <span className="text-base font-bold text-brand-dark">Total:</span>
                <span className="text-2xl font-bold text-brand-dark">${grandTotal.toFixed(2)}</span>
              </div>
              
              <button 
                onClick={() => {
                  alert('Demo Checkout Successful!');
                  clearCart();
                }}
                className="w-full bg-[#00B517] hover:bg-[#009E14] text-white font-medium py-3 rounded-md shadow-sm transition text-lg"
              >
                Checkout
              </button>
              
              <div className="flex mt-4 justify-center gap-2">
                 <div className="w-10 h-6 bg-gray-100 rounded border border-gray-200"></div>
                 <div className="w-10 h-6 bg-gray-100 rounded border border-gray-200"></div>
                 <div className="w-10 h-6 bg-gray-100 rounded border border-gray-200"></div>
                 <div className="w-10 h-6 bg-gray-100 rounded border border-gray-200"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
