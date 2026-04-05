import React from 'react';
import { ShoppingBag, Bell, Sparkles, Plus } from 'lucide-react';

const trendingChips = [
  "Diwali Edit \u2726", "Office Glam", "Minimal Aesthetic", "Monsoon Fits", "Gift Ideas", "Festive Sets"
];

const mockProducts = [
  { id: 1, name: "Printed Coord Set", brand: "Sassafras", price: "\u20b91,299", badge: "Trending", badgeColor: "#993556", badgeBg: "#FBEAF0", image: "https://images.unsplash.com/photo-1595777457583-95e059f581ce?w=200&h=200&fit=crop" },
  { id: 2, name: "Linen Blazer", brand: "Vero Moda", price: "\u20b92,499", badge: "New", badgeColor: "#085041", badgeBg: "#E1F5EE", image: "https://images.unsplash.com/photo-1591369822096-ffd14ecae3e9?w=200&h=200&fit=crop" },
  { id: 3, name: "Embroidered Kurta", brand: "Biba", price: "\u20b91,899", badge: "Trending", badgeColor: "#993556", badgeBg: "#FBEAF0", image: "https://images.unsplash.com/photo-1564585222527-c2777a5bc6cb?w=200&h=200&fit=crop" },
  { id: 4, name: "Wide Leg Trousers", brand: "H&M", price: "\u20b91,499", badge: null, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop" }
];

const HomeSearchView = ({ onNavigate, userPersona, silentPersonaMode, setSilentPersonaMode, setSearchQuery }) => {
  
  // Extracting details from persona
  const outfitColor = userPersona?.vibe?.vibe === 'minimal' ? '#f0f0f0' : (userPersona?.vibe?.vibe === 'bold' ? '#222222' : '#e0eef5'); // Simplified heuristic for thumbnail
  const vibeText = userPersona?.vibe?.vibe ? userPersona.vibe.vibe.charAt(0).toUpperCase() + userPersona.vibe.vibe.slice(1) : 'Minimal';
  
  const handleToggle = () => {
    setSilentPersonaMode(!silentPersonaMode);
  };

  const handleSearchClick = () => {
    setSearchQuery("beach wedding under \u20b92000"); // simulate predefined search
    onNavigate('search-results');
  };

  return (
    <div style={{ paddingBottom: '70px', height: '100%', overflowY: 'auto' }}>
      
      {/* Header Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', backgroundColor: 'var(--bg-white)' }}>
        <h1 style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, letterSpacing: '-0.02em', fontSize: '24px', color: 'var(--nykaa-pink)' }}>
          NYKAA <span style={{ fontWeight: 400 }}>AI</span>
        </h1>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShoppingBag size={24} color="var(--text-black)" />
          <Bell size={24} color="var(--text-black)" />
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Search Bar */}
        <div 
          onClick={handleSearchClick}
          style={{ 
            width: '100%', 
            height: '52px', 
            backgroundColor: 'var(--nykaa-pink-lighter)', 
            border: '1px solid var(--nykaa-pink)', 
            borderRadius: '26px',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: '12px'
          }}
        >
          {/* Avatar Area */}
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%', border: '2px solid var(--nykaa-pink)',
            backgroundColor: outfitColor, overflow: 'hidden', position: 'relative', flexShrink: 0,
            filter: silentPersonaMode ? 'none' : 'grayscale(1) blur(1px)',
            transition: 'filter 400ms ease'
          }}>
            {/* Simple face representation */}
            <div style={{ position: 'absolute', bottom: '-5px', left: '50%', transform: 'translateX(-50%)', width: '20px', height: '24px', backgroundColor: '#e2b896', borderRadius: '10px' }} />
          </div>

          <div style={{ flex: 1, fontSize: '14px', color: 'var(--text-gray)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {silentPersonaMode ? "Tell me what you're looking for\u2026 e.g. beach wedding under \u20b92000" : "Describe them \u2014 age, occasion, their style"}
          </div>

          <Sparkles size={16} color="var(--nykaa-pink)" style={{ flexShrink: 0 }} />
        </div>

        {/* Persona Indicator Below Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px', minHeight: '16px' }}>
          <span style={{ fontSize: '11px', color: silentPersonaMode ? 'var(--nykaa-pink)' : 'var(--text-gray)', transition: 'color 300ms ease' }}>
            {silentPersonaMode ? `Styled for you \u00b7 ${vibeText} \u00b7 Mumbai` : "Persona paused"}
          </span>
        </div>

        {/* Buying for someone else Toggle */}
        <div style={{ marginTop: '16px', marginBottom: '8px' }}>
          <button 
            onClick={handleToggle}
            className="tappable"
            style={{ 
              fontSize: '11px', 
              padding: '4px 12px', 
              borderRadius: '26px', 
              border: silentPersonaMode ? '1px solid var(--nykaa-pink)' : '1px solid var(--text-gray)', 
              backgroundColor: silentPersonaMode ? 'white' : '#f0f0f0',
              color: silentPersonaMode ? 'var(--nykaa-pink)' : 'var(--text-gray)'
            }}
          >
            {silentPersonaMode ? "Buying for someone else?" : "Resume my style profile"}
          </button>
        </div>

        {/* Dynamic Banner if toggled off */}
        <div style={{ 
          height: silentPersonaMode ? '0' : '36px', 
          opacity: silentPersonaMode ? 0 : 1, 
          overflow: 'hidden', 
          transition: 'all 300ms ease',
          backgroundColor: '#f5f5f5',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 12px',
          fontSize: '11px',
          color: 'var(--text-gray)',
          marginBottom: silentPersonaMode ? '0' : '16px'
        }}>
          Your style profile is paused \u2014 results won't be personalised to you
        </div>
      </div>

      {/* Trending Chips Row */}
      <div className="horizontal-scroll" style={{ padding: '0 20px', marginTop: '16px' }}>
        {trendingChips.map((chip, i) => (
          <div key={i} className="pill" style={{ backgroundColor: 'var(--nykaa-pink-light)', color: 'var(--nykaa-pink)' }}>
            {chip}
          </div>
        ))}
      </div>

      {/* Product Grid Section */}
      <div style={{ padding: '24px 20px' }}>
        <h3 style={{ fontSize: '11px', color: 'var(--nykaa-pink)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px', fontWeight: 600 }}>
          Trending for you
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {mockProducts.map((product) => (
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

export default HomeSearchView;
