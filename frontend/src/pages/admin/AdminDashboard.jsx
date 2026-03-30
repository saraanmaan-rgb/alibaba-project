import { useState, useEffect } from 'react';
import axios from 'axios';
import { useStore } from '../../store/store';
import { Navigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Tag, DollarSign, Image, Package, CheckCircle, ArrowLeft } from 'lucide-react';

export default function AdminDashboard() {
  const { token, logout } = useStore();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image_url: 'https://picsum.photos/400/400',
    stock: ''
  });

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/products');
      setProducts(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchProducts();
  }, [token]);

  if (!token) return <Navigate to="/admin/login" />;

  const getAuthHeaders = () => ({
    headers: { Authorization: `Bearer ${token}` }
  });

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`http://localhost:5001/api/products/${id}`, getAuthHeaders());
      fetchProducts();
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) logout();
      alert('Error deleting product');
    }
  };

  const handleEdit = (product) => {
    setFormData(product);
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5001/api/products/${editingId}`, formData, getAuthHeaders());
      } else {
        await axios.post('http://localhost:5001/api/products', formData, getAuthHeaders());
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({
        name: '', description: '', price: '', category: '', image_url: 'https://picsum.photos/400/400', stock: ''
      });
      fetchProducts();
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) logout();
      alert('Error saving product');
    }
  };

  return (
    <div className="bg-[#F7FAFC] min-h-screen py-8 font-inter">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-brand-dark">Admin Dashboard</h1>
            <p className="text-sm text-brand-gray mt-1">Manage standard products for your catalog.</p>
          </div>
          {!showForm && (
            <button 
              onClick={() => {
                setEditingId(null);
                setFormData({name: '', description: '', price: '', category: '', image_url: 'https://picsum.photos/400/400?random=' + Math.random(), stock: ''});
                setShowForm(true);
              }}
              className="bg-brand-blue hover:bg-blue-700 text-white px-5 py-2.5 rounded font-medium flex items-center transition"
            >
              <Plus size={18} className="mr-2" /> Publish product
            </button>
          )}
        </div>

        {showForm && (
          <div className="bg-white p-8 rounded border border-brand-border mb-8 shadow-sm">
            <div className="flex items-center gap-4 border-b border-brand-border pb-4 mb-6">
               <button onClick={() => setShowForm(false)} className="text-brand-lightgray hover:text-brand-blue transition">
                 <ArrowLeft size={20} />
               </button>
              <h2 className="text-xl font-bold text-brand-dark">
                {editingId ? 'Edit details' : 'Publish new product'}
              </h2>
            </div>
            
            <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-2">Product Name</label>
                  <input required type="text" className="w-full px-4 py-3 border border-brand-border rounded focus:outline-none focus:border-brand-blue text-sm" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Wireless Headphones" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-2">Category (e.g. Electronics)</label>
                  <div className="relative">
                     <Tag className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                     <input required type="text" className="w-full pl-10 pr-4 py-3 border border-brand-border rounded focus:outline-none focus:border-brand-blue text-sm" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-2">Price ($)</label>
                  <div className="relative">
                     <DollarSign className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                     <input required type="number" step="0.01" className="w-full pl-10 pr-4 py-3 border border-brand-border rounded focus:outline-none focus:border-brand-blue text-sm" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-2">Stock Inventory Quantity</label>
                  <div className="relative">
                     <Package className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                     <input required type="number" className="w-full pl-10 pr-4 py-3 border border-brand-border rounded focus:outline-none focus:border-brand-blue text-sm" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-brand-dark mb-2">Image URL</label>
                  <div className="relative">
                     <Image className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                     <input required type="text" className="w-full pl-10 pr-4 py-3 border border-brand-border rounded focus:outline-none focus:border-brand-blue text-sm" value={formData.image_url} onChange={e => setFormData({...formData, image_url: e.target.value})} />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-brand-dark mb-2">Detailed Description</label>
                  <textarea required className="w-full px-4 py-3 border border-brand-border rounded focus:outline-none focus:border-brand-blue text-sm h-32 resize-none" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Write a few sentences about the item..." />
                </div>
              </div>
              
              <div className="pt-4 flex gap-4 border-t border-brand-border">
                <button type="submit" className="px-6 py-2.5 bg-brand-blue text-white font-medium rounded hover:bg-blue-700 transition">
                  {editingId ? 'Modify Product' : 'Send to catalog'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 border border-brand-border text-brand-dark font-medium rounded hover:bg-gray-50 transition">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="text-brand-gray text-center py-20 text-sm">Loading marketplace data...</div>
        ) : (
          <div className="bg-white border flex flex-col border-brand-border rounded shadow-sm">
            <div className="px-6 py-4 flex items-center justify-between border-b border-brand-border">
               <h3 className="font-bold text-brand-dark">Active Items List</h3>
               <span className="text-sm bg-[#E3F2FD] text-brand-blue px-3 py-1 rounded font-medium">{products.length} Items</span>
            </div>
            <ul className="divide-y divide-brand-border p-0 m-0">
               {products.map(product => (
                 <li key={product.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition group">
                    <div className="flex items-center gap-4">
                       <div className="w-16 h-16 bg-gray-50 border border-brand-border rounded flex-shrink-0">
                         <img src={product.image_url} className="w-full h-full object-contain p-1 mix-blend-multiply" />
                       </div>
                       <div>
                         <h4 className="font-bold text-brand-dark mb-1">{product.name}</h4>
                         <p className="text-sm text-brand-lightgray line-clamp-1 max-w-lg mb-1">{product.description}</p>
                         <p className="text-sm font-bold text-brand-dark">${product.price.toFixed(2)}</p>
                       </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                       <div className="text-sm flex flex-col items-end">
                          <span className={`${product.stock > 0 ? 'text-[#00B517]' : 'text-red-500'} font-medium`}>{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                          <span className="text-brand-lightgray text-xs">{product.category}</span>
                       </div>
                       <div className="flex items-center border border-brand-border rounded text-brand-gray overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleEdit(product)} className="p-2 hover:bg-gray-100 transition border-r border-brand-border"><Edit2 size={16}/></button>
                          <button onClick={() => handleDelete(product.id)} className="p-2 hover:bg-red-50 hover:text-red-500 transition"><Trash2 size={16}/></button>
                       </div>
                    </div>
                 </li>
               ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
