import React, { useState } from 'react';
import { Search, Send, TrendingUp, Sparkles, User, Gift } from 'lucide-react';

const MOCK_RESULTS_ME = [
  { id: 1, title: 'Neon Streetwear Jacket', price: '₹3,499', img: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400&q=80' },
  { id: 2, title: 'Cyberpunk Cargo Pants', price: '₹2,899', img: 'https://images.unsplash.com/photo-1517438322307-e67111335449?w=400&q=80' }
];

const MOCK_RESULTS_GUEST = [
  { id: 1, title: 'Elegant Silk Scarf', price: '₹1,299', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400&q=80' },
  { id: 2, title: 'Classic Beige Trench', price: '₹5,999', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80' }
];

export default function StyleTerminalView() {
  const [mode, setMode] = useState('me'); // 'me' or 'guest'
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState([]);

  const isMe = mode === 'me';
  const activeColor = isMe ? 'var(--primary-pink)' : '#A0A0A0';

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    setResults([]);
    
    // Simulate GenAI curation delay
    setTimeout(() => {
      setResults(isMe ? MOCK_RESULTS_ME : MOCK_RESULTS_GUEST);
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Dynamic Header */}
      <div style={{ padding: '10px 0' }}>
        <h2 style={{ fontSize: '1.8rem', color: isMe ? 'var(--text-light)' : 'var(--text-muted)' }}>
          {isMe ? 'Curate Your Aura' : 'Gift Concierge'}
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {isMe ? 'Using your Style DNA & RGB profile' : 'Neutral mode. Tell me what they like.'}
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="glass-panel" style={{ display: 'flex', padding: '5px', borderRadius: '30px' }}>
        <button 
          onClick={() => setMode('me')}
          style={{ 
            flex: 1, padding: '10px', borderRadius: '25px', border: 'none', 
            background: isMe ? 'rgba(252, 39, 121, 0.2)' : 'transparent',
            color: isMe ? 'var(--primary-pink)' : 'var(--text-muted)',
            fontWeight: isMe ? 'bold' : 'normal', transition: 'all 0.3s ease', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
          }}
        >
          <User size={18} /> For Me
        </button>
        <button 
          onClick={() => setMode('guest')}
          style={{ 
            flex: 1, padding: '10px', borderRadius: '25px', border: 'none', 
            background: !isMe ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
            color: !isMe ? 'white' : 'var(--text-muted)',
            fontWeight: !isMe ? 'bold' : 'normal', transition: 'all 0.3s ease', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
          }}
        >
          <Gift size={18} /> For Someone Else
        </button>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: '15px', left: '15px', color: activeColor }}>
          <Sparkles size={20} />
        </div>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isMe ? "What's the vibe today?" : "Gift for 50-year-old mom, elegant..."}
          style={{
            width: '100%', padding: '16px 50px', borderRadius: '15px', background: 'var(--bg-card)',
            border: `1px solid ${isMe ? 'rgba(252,39,121,0.3)' : 'rgba(255,255,255,0.1)'}`,
            color: 'white', fontSize: '1rem', outline: 'none',
            transition: 'border 0.3s ease'
          }}
        />
        <button type="submit" style={{ position: 'absolute', top: '10px', right: '10px', background: activeColor, border: 'none', borderRadius: '10px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer' }}>
          <Send size={16} />
        </button>
      </form>

      {/* Loading State */}
      {isSearching && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 0', gap: '15px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: `3px solid ${activeColor}`, borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }}></div>
          <span style={{ color: activeColor, fontSize: '0.9rem' }}>
            {isMe ? 'Aligning items with your DNA...' : 'Searching the global catalog...'}
          </span>
        </div>
      )}

      {/* Results */}
      {!isSearching && results.length > 0 && (
        <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h3 style={{ fontSize: '1.2rem' }}>Curated Looks</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            {results.map(item => (
              <div key={item.id} className="glass-panel" style={{ overflow: 'hidden', padding: '0', cursor: 'pointer' }}>
                <img src={item.img} alt={item.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                <div style={{ padding: '12px' }}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</p>
                  <p style={{ color: activeColor, fontWeight: 'bold', fontSize: '0.9rem' }}>{item.price}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trend Pulse */}
          <div className="glass-panel" style={{ marginTop: '10px', padding: '15px', borderLeft: `4px solid ${activeColor}`, display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <TrendingUp color={activeColor} size={24} style={{ flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Trend Pulse</p>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                Why this is trending: The {isMe ? "'Neon Cyber' look is surging in your city due to upcoming underground tech festivals." : "'Quiet Luxury' aesthetic is highly gifted for milestones this season."}
              </p>
            </div>
          </div>
        </div>
      )}

      {!isSearching && results.length === 0 && (
         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '50px 0', opacity: 0.5 }}>
            <Search size={48} style={{ marginBottom: '15px' }} />
            <p>Enter a prompt to start styling.</p>
         </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
