import React from 'react';
import { ArrowLeft, X, Plus } from 'lucide-react';

const filterPills = [
  "Trending", "Under \u20b91000", "Coord Sets", "Sarees", "Ethnic", "New Arrivals"
];

const mockResults = [
  { id: 1, name: "Peach Floral Maxi", brand: "Ishin", price: "\u20b91,450", badge: "Trending", badgeColor: "#993556", badgeBg: "#FBEAF0", image: "https://images.unsplash.com/photo-1572804013309-82a89b4f057c?w=200&h=200&fit=crop" },
  { id: 2, name: "Ivory Wide Leg Pants", brand: "Marks & Spencer", price: "\u20b91,990", badge: null, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop" },
  { id: 3, name: "Linen Co-ord Set", brand: "The Label Life", price: "\u20b91,899", badge: "New", badgeColor: "#085041", badgeBg: "#E1F5EE", image: "https://images.unsplash.com/photo-1595777457583-95e059f581ce?w=200&h=200&fit=crop" },
  { id: 4, name: "Minimalist Sling", brand: "Lino Perros", price: "\u20b9999", badge: null, image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=200&h=200&fit=crop" }
];

const SearchResultsView = ({ onNavigate, userPersona, silentPersonaMode, searchQuery }) => {
  
  const vibeText = userPersona?.vibe?.vibe ? userPersona.vibe.vibe.charAt(0).toUpperCase() + userPersona.vibe.vibe.slice(1) : 'Minimal';
  
  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: '70px', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Header Row */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', gap: '12px', backgroundColor: 'var(--bg-white)' }}>
        <button onClick={() => onNavigate('home')} className="tappable" style={{ padding: '8px' }}>
          <ArrowLeft size={24} color="var(--text-black)" />
        </button>

        <div style={{ 
          flex: 1, 
          height: '44px', 
          backgroundColor: 'var(--nykaa-pink-lighter)', 
          border: '1px solid var(--nykaa-pink)', 
          borderRadius: '22px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          justifyContent: 'space-between'
        }}>
          <span style={{ fontSize: '14px', color: 'var(--text-black)' }}>{searchQuery || "Search"}</span>
          <X size={16} color="var(--text-gray)" />
        </div>
      </div>

      {/* Context Strip */}
      <div style={{ 
        width: '100%', 
        height: '36px', 
        backgroundColor: silentPersonaMode ? 'var(--nykaa-pink-lighter)' : '#f5f5f5', 
        borderBottom: `0.5px solid ${silentPersonaMode ? 'var(--nykaa-pink)' : 'var(--border-color)'}`,
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        justifyContent: 'space-between',
        transition: 'all 300ms ease'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '24px', height: '24px', borderRadius: '50%', border: silentPersonaMode ? '1px solid var(--nykaa-pink)' : '1px solid var(--text-gray)',
            backgroundColor: '#f0f0f0', position: 'relative', overflow: 'hidden',
            filter: silentPersonaMode ? 'none' : 'grayscale(1)',
          }}>
             <div style={{ position: 'absolute', bottom: '-3px', left: '50%', transform: 'translateX(-50%)', width: '14px', height: '18px', backgroundColor: '#e2b896', borderRadius: '7px' }} />
          </div>
          <span style={{ fontSize: '12px', color: silentPersonaMode ? 'var(--nykaa-dark-red)' : 'var(--text-gray)' }}>
            {silentPersonaMode ? `Searching as: ${vibeText} \u00b7 Pastels \u00b7 Mumbai \u00b7 Under \u20b92000` : "Browsing without profile"}
          </span>
        </div>
        <span className="link-underline" style={{ color: silentPersonaMode ? 'var(--nykaa-pink)' : 'var(--text-gray)', fontSize: '11px' }}>Edit</span>
      </div>

      <div style={{ padding: '0 16px' }}>
        {/* Filter Pills */}
        <div className="horizontal-scroll" style={{ marginTop: '16px', marginBottom: '16px' }}>
          {filterPills.map((pill, i) => (
            <div key={i} className={`pill outline ${i === 0 ? 'active' : ''}`}>
              {pill}
            </div>
          ))}
        </div>

        {/* AI Insight Card */}
        {silentPersonaMode && (
          <div style={{ 
            width: '100%', 
            backgroundColor: 'var(--nykaa-pink-lighter)', 
            borderRadius: '10px', 
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            marginBottom: '16px'
          }}>
            <div style={{
              width: '24px', height: '24px', borderRadius: '50%', border: '1px solid var(--nykaa-pink)',
              backgroundColor: '#f0f0f0', position: 'relative', overflow: 'hidden', flexShrink: 0
            }}>
              <div style={{ position: 'absolute', bottom: '-3px', left: '50%', transform: 'translateX(-50%)', width: '14px', height: '18px', backgroundColor: '#e2b896', borderRadius: '7px' }} />
            </div>
            <span style={{ fontSize: '12px', color: 'var(--nykaa-dark-red)', lineHeight: 1.4 }}>
              Found 48 looks for your {vibeText} style at a beach occasion \u00b7 Sorted by trending
            </span>
          </div>
        )}

        {/* Results Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {mockResults.map((product) => (
            <div key={product.id} className="tappable" style={{ backgroundColor: 'white', borderRadius: '12px', border: '0.5px solid var(--border-color)', position: 'relative' }}>
              
              <div style={{ width: '100%', height: '140px', backgroundColor: '#eee', borderRadius: '12px 12px 0 0', position: 'relative', overflow: 'hidden' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                
                {product.badge && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', backgroundColor: product.badgeBg, color: product.badgeColor, fontSize: '10px', padding: '2px 6px', borderRadius: '4px', fontWeight: 500 }}>
                    {product.badge}
                  </div>
                )}
              </div>

              <div style={{ padding: '10px', position: 'relative' }}>
                <div style={{ fontSize: '13px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '90%' }}>{product.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-gray)' }}>{product.brand}</div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--nykaa-pink)', marginTop: '4px' }}>{product.price}</div>
                
                <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--nykaa-pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Plus size={14} color="var(--nykaa-pink)" />
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchResultsView;
