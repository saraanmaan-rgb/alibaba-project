import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../store/store';
import { ChevronRight, Heart, Check, PlayCircle, Shield, Truck, ShoppingCart } from 'lucide-react';
import ImageGallery from '../components/ImageGallery';
import ProductTabs from '../components/ProductTabs';
import RelatedProducts from '../components/RelatedProducts';
import QuantitySelector from '../components/QuantitySelector';

const hardcodedProducts = [
  { id: 1, name: 'Canon Cmera EOS 2000, Black 10x zoom', price: 998.00, original_price: 1128.00, image_url: '/images/Screenshot 2026-03-19 120854.png' },
  { id: 2, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, image_url: '/images/Screenshot 2026-03-19 120908.png' },
  { id: 3, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, image_url: '/images/Screenshot 2026-03-19 120923.png' },
  { id: 4, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, image_url: '/images/Screenshot 2026-03-19 120937.png' },
  { id: 5, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, original_price: 1128.00, image_url: '/images/Item (8).png' },
  { id: 6, name: 'GoPro HERO6 4K Action Camera - Black', price: 998.00, image_url: '/images/Item (9).png' }
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useStore();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // Reset state on ID change
    setLoading(true);
    setProduct(null);
    setQuantity(1);

    // If the ID explicitly belongs to our hardcoded Figma GoPro/Canon list, render that locally
    const exactMatch = hardcodedProducts.find(p => p.id === parseInt(id));
    if (exactMatch) {
       setTimeout(() => {
          setProduct(exactMatch);
          setLoading(false);
       }, 500); // UI skeleton preview
       return;
    }

    // Otherwise, fetch from true dynamic backend
    axios.get(`http://localhost:5001/api/products`)
      .then(res => {
         setTimeout(() => {
            const found = res.data.find(p => p.id === parseInt(id)) || res.data[0];
            setProduct(found);
            setLoading(false);
         }, 800);
      })
      .catch((err) => {
         console.error(err);
         setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    // Inject the quantity selected into the product object sent to zustand
    addToCart({ ...product, selectedQuantity: quantity });
    alert(`Added ${quantity} of ${product.name} to your cart!`);
  };

  if (loading) {
    return (
      <div className="bg-brand-graybg min-h-screen py-8 font-inter">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
           <div className="animate-pulse bg-gray-200 h-6 w-1/3 rounded mb-8"></div>
           <div className="bg-white rounded p-6 shadow-sm flex flex-col lg:flex-row gap-6 mb-6">
              <div className="w-full lg:w-[380px] h-[380px] bg-gray-200 rounded shrink-0 animate-pulse"></div>
              <div className="flex-1 space-y-4">
                 <div className="h-4 w-1/4 bg-gray-200 rounded animate-pulse"></div>
                 <div className="h-8 w-3/4 bg-gray-200 rounded animate-pulse"></div>
                 <div className="h-16 w-full bg-gray-200 rounded animate-pulse"></div>
                 <div className="space-y-2 pt-4">
                    <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-2/3 bg-gray-200 rounded animate-pulse"></div>
                 </div>
              </div>
              <div className="w-full lg:w-[280px] h-[300px] bg-gray-200 rounded shrink-0 animate-pulse"></div>
           </div>
        </div>
      </div>
    );
  }

  if (!product) return <div className="min-h-screen bg-brand-graybg pt-10 text-center font-inter font-medium">Product not found.</div>;

  return (
    <div className="bg-brand-graybg min-h-screen py-4 font-inter text-brand-dark pb-16">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
         
         {/* Breadcrumbs */}
         <div className="flex items-center gap-2 text-brand-lightgray text-[15px] mb-4">
            <Link to="/" className="hover:text-brand-blue transition">Home</Link>
            <ChevronRight size={16} />
            <Link to="/products" className="hover:text-brand-blue transition">Clothings</Link>
            <ChevronRight size={16} />
            <Link to="/products" className="hover:text-brand-blue transition">Men's wear</Link>
            <ChevronRight size={16} />
            <span className="text-brand-gray">Summer clothing</span>
         </div>

         <div className="bg-white border border-brand-border rounded p-4 mb-5 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-6">
                
                <ImageGallery 
                   mainImage={product.image_url} 
                   images={[product.image_url, product.image_url, product.image_url, product.image_url, product.image_url, product.image_url]} 
                />

                {/* Product Info Middle */}
                <div className="flex-1 lg:max-w-[500px]">
                   <div className="text-[#00B517] font-medium text-[15px] flex items-center mb-1">
                      <Check size={20} className="mr-1 hover:scale-110 transition"/> In stock
                   </div>
                   <h1 className="text-xl font-bold text-brand-dark mb-2 leading-snug tracking-tight">
                      {product.name}
                   </h1>
                   
                   <div className="flex items-center gap-3 mb-4 text-[14px]">
                      <div className="flex text-[#FF9017]">
                         ★★★★<span className="text-gray-300">★</span>
                      </div>
                      <span className="text-[#FF9017] font-bold">9.3</span>
                      <span className="w-1 h-1 rounded-full bg-brand-lightgray"></span>
                      <span className="text-brand-gray flex items-center gap-1">
                         <PlayCircle size={16} className="text-brand-lightgray" /> 32 reviews
                      </span>
                      <span className="w-1 h-1 rounded-full bg-brand-lightgray"></span>
                      <span className="text-brand-gray flex items-center gap-1">
                         <Check size={16} className="text-brand-lightgray" /> 154 sold
                      </span>
                   </div>

                   <div className="bg-[#FFF0DF] rounded flex mb-4 py-3 divide-x divide-red-200/50 shadow-inner">
                      <div className="px-5 text-brand-red">
                         <div className="text-lg font-bold">${product.price.toFixed(2)}</div>
                         <div className="text-[13px] text-brand-gray">50-100 pcs</div>
                      </div>
                      <div className="px-5 text-brand-dark">
                         <div className="text-lg font-bold">${(product.price * 0.9).toFixed(2)}</div>
                         <div className="text-[13px] text-brand-gray">100-700 pcs</div>
                      </div>
                      <div className="px-5 text-brand-dark">
                         <div className="text-lg font-bold">${(product.price * 0.8).toFixed(2)}</div>
                         <div className="text-[13px] text-brand-gray">700+ pcs</div>
                      </div>
                   </div>

                   <div className="space-y-3 pt-4 border-t border-brand-border text-[15px]">
                      <div className="grid grid-cols-3 gap-2 border-b border-brand-border pb-3 hover:bg-gray-50 transition px-2">
                         <span className="text-brand-lightgray">Price:</span>
                         <span className="text-brand-dark col-span-2">Negotiable</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 border-b border-brand-border pb-3 hover:bg-gray-50 transition px-2">
                         <span className="text-brand-lightgray">Type:</span>
                         <span className="text-brand-dark col-span-2">Classic shoes</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 border-b border-brand-border pb-3 hover:bg-gray-50 transition px-2">
                         <span className="text-brand-lightgray">Material:</span>
                         <span className="text-brand-dark col-span-2">Plastic material</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 border-b border-brand-border pb-3 hover:bg-gray-50 transition px-2">
                         <span className="text-brand-lightgray">Design:</span>
                         <span className="text-brand-dark col-span-2">Modern nice</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 border-b border-brand-border pb-3 hover:bg-gray-50 transition px-2">
                         <span className="text-brand-lightgray">Customization:</span>
                         <span className="text-brand-dark col-span-2 leading-snug">Customized logo and<br/>design custom packages</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 border-b border-brand-border pb-3 hover:bg-gray-50 transition px-2">
                         <span className="text-brand-lightgray">Protection:</span>
                         <span className="text-brand-dark col-span-2">Refund Policy</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 hover:bg-gray-50 transition px-2 py-1">
                         <span className="text-brand-lightgray">Warranty:</span>
                         <span className="text-brand-dark col-span-2">2 years full warranty</span>
                      </div>
                   </div>
                </div>

                {/* Supplier & Cart Box */}
                <div className="w-full lg:w-[280px] shrink-0 border border-brand-border rounded p-4 self-start shadow-sm flex flex-col items-center text-center bg-white hover:shadow-md transition duration-300">
                   <div className="flex items-center gap-4 w-full mb-4">
                      <div className="w-14 h-14 bg-[#C6F0E7] text-[#00B517] font-bold text-2xl rounded flex items-center justify-center shrink-0">R</div>
                      <h3 className="text-[15px] font-medium text-brand-dark text-left leading-snug">Supplier<br />Guanjoi Trading LLC</h3>
                   </div>
                   
                   <div className="w-full py-3 border-t border-brand-border text-left space-y-3 mb-2">
                      <div className="flex items-center gap-3 text-brand-lightgray text-[15px] hover:text-brand-dark transition"><img src="https://flagsapi.com/DE/flat/16.png" alt="DE"/> Germany, Berlin</div>
                      <div className="flex items-center gap-3 text-brand-lightgray text-[15px] hover:text-brand-dark transition"><Shield size={18} className="text-[#00B517]" /> Verified Seller</div>
                      <div className="flex items-center gap-3 text-brand-lightgray text-[15px] hover:text-brand-dark transition"><Truck size={18} className="text-brand-lightgray" /> Worldwide shipping</div>
                   </div>

                   {/* Add to Cart / Quantity - Specific Override from B2B layout */}
                   <div className="w-full pt-4 border-t border-brand-border">
                      <QuantitySelector quantity={quantity} onChange={setQuantity} />
                      
                      <button 
                        onClick={handleAddToCart} 
                        className="w-full text-white bg-brand-orange font-medium py-2.5 rounded mb-3 hover:opacity-90 transition shadow-sm flex items-center justify-center gap-2 transform active:scale-95"
                      >
                        <ShoppingCart size={18}/> Add to Cart
                      </button>
                   </div>

                   <button className="w-full text-white bg-brand-blue font-medium py-2.5 rounded mb-2 hover:bg-blue-700 transition shadow-sm transform active:scale-95">
                      Send inquiry
                   </button>
                   <button className="w-full text-brand-blue bg-white border border-brand-border font-medium py-2 rounded mb-4 hover:bg-gray-50 transition transform active:scale-95">
                      Seller's profile
                   </button>
                   <button className="flex items-center justify-center w-full text-brand-blue text-[15px] font-medium gap-2 hover:bg-blue-50 py-2 rounded transition">
                      <Heart size={18}/> Save for later
                   </button>
                </div>

            </div>
         </div>

         <ProductTabs />
         <RelatedProducts />

         <div className="mt-5 rounded bg-brand-blue flex flex-col items-start justify-center text-white h-[100px] px-8 relative overflow-hidden shadow-sm hover:opacity-95 transition cursor-pointer">
            <div className="absolute right-0 top-0 h-full w-1/3 bg-[#1155C2]" style={{clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)'}}></div>
            <div className="relative z-10">
               <h2 className="text-[20px] font-bold mb-1 tracking-tight">Super discount on more than 100 USD</h2>
               <p className="text-[14px] text-blue-100">Have you ever finally just write dummy info</p>
            </div>
         </div>

      </div>
    </div>
  );
}
