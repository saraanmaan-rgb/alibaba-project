import React from 'react';
import { Grid, List } from 'lucide-react';

export default function ViewToggle({ currentView, onViewChange }) {
  return (
    <div className="flex border border-brand-border rounded bg-white hidden md:flex">
      <button 
        onClick={() => onViewChange('grid')} 
        className={`p-1.5 border-r border-brand-border transition ${currentView === 'grid' ? 'bg-gray-100 text-brand-dark' : 'text-brand-gray hover:bg-gray-50' }`}
      >
        <Grid size={20}/>
      </button>
      <button 
        onClick={() => onViewChange('list')} 
        className={`p-1.5 transition ${currentView === 'list' ? 'bg-gray-100 text-brand-dark' : 'text-brand-gray hover:bg-gray-50' }`}
      >
        <List size={20}/>
      </button>
    </div>
  );
}
