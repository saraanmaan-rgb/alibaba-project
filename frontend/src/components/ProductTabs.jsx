import React, { useState } from 'react';
import { Check } from 'lucide-react';

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState('Description');

  const tabs = ['Description', 'Reviews', 'Shipping', 'About seller'];

  return (
    <div className="flex-1 bg-white border border-brand-border rounded shadow-sm">
       {/* Tab Headers */}
       <div className="flex border-b border-brand-border px-4 overflow-x-auto">
          {tabs.map(tab => (
            <div 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-4 font-medium text-[15px] cursor-pointer whitespace-nowrap transition-colors ${
                activeTab === tab 
                  ? 'border-b-2 border-brand-blue text-brand-blue' 
                  : 'text-brand-lightgray hover:text-brand-dark'
              }`}
            >
              {tab}
            </div>
          ))}
       </div>

       {/* Tab Content */}
       <div className="p-6 text-brand-gray text-[15px] leading-relaxed">
          {activeTab === 'Description' && (
            <>
              <p className="mb-4">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
              
              <div className="border border-brand-border rounded mb-6">
                 <div className="grid grid-cols-2 lg:grid-cols-2 divide-x divide-y divide-brand-border h-max">
                    <div className="bg-gray-50 px-4 py-2 text-brand-lightgray">Model</div>
                    <div className="px-4 py-2 text-brand-dark">#8786867</div>
                    
                    <div className="bg-gray-50 px-4 py-2 text-brand-lightgray border-t-0 lg:border-t-brand-border">Style</div>
                    <div className="px-4 py-2 text-brand-dark">Classic style</div>
                    
                    <div className="bg-gray-50 px-4 py-2 text-brand-lightgray">Certificate</div>
                    <div className="px-4 py-2 text-brand-dark">ISO-898921212</div>
                    
                    <div className="bg-gray-50 px-4 py-2 text-brand-lightgray">Size</div>
                    <div className="px-4 py-2 text-brand-dark">34mm x 450mm x 19mm</div>
                    
                    <div className="bg-gray-50 px-4 py-2 text-brand-lightgray">Memory</div>
                    <div className="px-4 py-2 text-brand-dark">36GB RAM</div>
                 </div>
              </div>

              <ul className="space-y-2 mb-4">
                 <li className="flex items-center gap-2 text-brand-dark"><Check size={18} className="text-brand-lightgray"/> Some great feature name here</li>
                 <li className="flex items-center gap-2 text-brand-dark"><Check size={18} className="text-brand-lightgray"/> Lorem ipsum dolor sit amet, consectetur</li>
                 <li className="flex items-center gap-2 text-brand-dark"><Check size={18} className="text-brand-lightgray"/> Duis aute irure dolor in reprehenderit</li>
                 <li className="flex items-center gap-2 text-brand-dark"><Check size={18} className="text-brand-lightgray"/> Some great feature name here</li>
              </ul>
            </>
          )}

          {activeTab !== 'Description' && (
             <div className="py-10 text-center text-brand-lightgray">
                {activeTab} content would be displayed here.
             </div>
          )}
       </div>
    </div>
  );
}
