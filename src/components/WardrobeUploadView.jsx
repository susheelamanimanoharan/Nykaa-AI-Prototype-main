import React from 'react';
import { Edit2, Plus, X } from 'lucide-react';

const categoryTabs = ["All", "Tops", "Bottoms", "Ethnic", "Dresses", "Accessories"];

const WardrobeUploadView = ({ onNavigate, wardrobeItems }) => {

  const emptyTilesCount = 9 - (wardrobeItems.length % 9); // just for grid demonstration
  
  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: '90px', backgroundColor: 'var(--bg-white)', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px' }}>
        <h2 className="serif-heading" style={{ fontSize: '20px' }}>My Wardrobe</h2>
        <Edit2 size={20} color="var(--text-black)" />
      </div>

      {/* 3x3 Upload Grid */}
      <div style={{ padding: '0 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)', gap: '10px' }}>
          
          {/* Uploaded items */}
          {wardrobeItems.map((item, i) => (
            <div key={item.id} style={{ position: 'relative', aspectRatio: '1', borderRadius: '12px', backgroundColor: '#eee', overflow: 'hidden' }}>
              <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="tappable" style={{ position: 'absolute', top: '4px', right: '4px', backgroundColor: 'white', borderRadius: '50%', padding: '2px' }}>
                <X size={12} color="var(--nykaa-pink)" />
              </div>
            </div>
          ))}

          {/* Empty Add Slots */}
          {Array.from({ length: Math.max(3, emptyTilesCount) }).slice(0, 3).map((_, i) => (
            <div key={`empty-${i}`} className="tappable" style={{ 
              aspectRatio: '1', 
              borderRadius: '12px', 
              backgroundColor: 'var(--nykaa-pink-lighter)', 
              border: '1.5px dashed var(--nykaa-pink)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '4px'
            }}>
              <Plus size={20} color="var(--nykaa-pink)" />
              <span style={{ fontSize: '10px', color: 'var(--nykaa-pink)', fontWeight: 500 }}>Add item</span>
            </div>
          ))}

        </div>
        
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <span className="link-underline" style={{ fontSize: '12px', cursor: 'pointer' }}>+ Add more</span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="horizontal-scroll" style={{ padding: '0 20px', marginTop: '24px', marginBottom: '16px' }}>
        {categoryTabs.map((tab, i) => (
          <div key={i} className={`pill ${i === 0 ? 'active' : 'outline'}`}>
            {tab}
          </div>
        ))}
      </div>

      {/* Uploaded Items List Section */}
      <div style={{ padding: '0 20px', flex: 1 }}>
        <h3 style={{ fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>
          Your uploaded items &mdash; {wardrobeItems.length} pieces
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {wardrobeItems.map((item) => (
            <div key={item.id} style={{ backgroundColor: 'white', border: '0.5px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
              <div style={{ height: '140px', width: '100%', backgroundColor: '#f5f5f5' }}>
                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-gray)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.name}
                </div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color, border: '1px solid #ddd', flexShrink: 0 }} />
              </div>
            </div>
          ))}
          {/* Mock extra item */}
          <div style={{ backgroundColor: 'white', border: '0.5px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
              <div style={{ height: '140px', width: '100%', backgroundColor: '#f5f5f5' }}>
                <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=200&h=200&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-gray)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Red Stilettos</div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#d00000', border: '1px solid #ddd', flexShrink: 0 }} />
              </div>
            </div>
        </div>
      </div>

      {/* Pinned Button */}
      <div style={{ position: 'fixed', bottom: '76px', left: '0', width: '100%', padding: '0 20px', zIndex: 10, maxWidth: '390px', margin: '0 auto', left: '50%', transform: 'translateX(-50%)' }}>
        <button className="btn-primary" onClick={() => onNavigate('wardrobe-calendar')}>
          Generate My Wardrobe Plan &rarr;
        </button>
      </div>

    </div>
  );
};

export default WardrobeUploadView;
