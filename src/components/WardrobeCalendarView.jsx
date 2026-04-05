import React, { useState } from 'react';
import { Calendar, Menu, Plus } from 'lucide-react';

const days = [
  { day: 'Mon', num: 12 },
  { day: 'Tue', num: 13, today: true },
  { day: 'Wed', num: 14 },
  { day: 'Thu', num: 15 },
  { day: 'Fri', num: 16 },
  { day: 'Sat', num: 17 },
  { day: 'Sun', num: 18 }
];

const mockOutfits = [
  { id: 'o1', label: 'Office Ready', items: ['https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=120&h=120&fit=crop', 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=120&h=120&fit=crop'], colors: ['#ffffff', '#000000', '#f0f0f0'] },
  { id: 'o2', label: 'After Work', items: ['https://images.unsplash.com/photo-1591369822096-ffd14ecae3e9?w=120&h=120&fit=crop', 'https://images.unsplash.com/photo-1572804013309-82a89b4f057c?w=120&h=120&fit=crop'], colors: ['#b4e0d4', '#e29db1', '#eeecea'] },
  { id: 'o3', label: 'Casual Day', items: ['https://images.unsplash.com/photo-1564585222527-c2777a5bc6cb?w=120&h=120&fit=crop'], colors: ['#e1d3c0', '#2a3b4c', '#ffffff'] }
];

const WardrobeCalendarView = ({ onNavigate, wardrobeItems }) => {
  const [activeDay, setActiveDay] = useState(13);
  const [editingOutfit, setEditingOutfit] = useState(null);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-white)', position: 'relative' }}>
      
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '90px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px' }}>
          <h2 className="serif-heading" style={{ fontSize: '20px' }}>This Week's Looks</h2>
          <Calendar size={20} color="var(--text-black)" />
        </div>

        {/* 7-Day Strip */}
        <div className="horizontal-scroll" style={{ padding: '0 20px', gap: '16px' }}>
          {days.map((d, i) => {
            const isActive = activeDay === d.num;
            return (
              <div 
                key={i} 
                onClick={() => setActiveDay(d.num)}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
              >
                <div style={{ fontSize: '10px', color: 'var(--text-gray)' }}>{d.day}</div>
                <div style={{ 
                  width: '44px', height: '44px', borderRadius: '50%', 
                  backgroundColor: isActive ? 'var(--nykaa-pink)' : 'white',
                  border: isActive ? 'none' : '1px solid var(--nykaa-pink)',
                  color: isActive ? 'white' : 'var(--text-black)',
                  display: 'flex', justifyContent: 'center', alignItems: 'center',
                  fontSize: '14px', fontWeight: 600,
                  transition: 'background-color 250ms ease'
                }}>
                  {d.num}
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ padding: '24px 20px 16px', fontSize: '13px', color: 'var(--nykaa-pink)', fontWeight: 500 }}>
          {days.find(d=>d.num === activeDay)?.day}day &middot; 3 outfit ideas
        </div>

        {/* Outfit Cards Row */}
        <div className="horizontal-scroll" style={{ padding: '0 20px' }}>
          {mockOutfits.map((outfit) => (
            <div 
              key={outfit.id} 
              className="tappable"
              onClick={() => setEditingOutfit(outfit)}
              style={{
                width: '140px', height: '210px', minWidth: '140px',
                backgroundColor: 'white', border: '0.5px solid var(--border-color)',
                borderRadius: '12px', display: 'flex', flexDirection: 'column',
                position: 'relative', overflow: 'hidden'
              }}
            >
              {/* Drag Handle */}
              <div style={{ position: 'absolute', top: '8px', left: '8px', zIndex: 5, padding: '4px', backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: '4px' }}>
                <Menu size={12} color="var(--text-black)" />
              </div>

              {/* Collage top 60% */}
              <div style={{ height: '60%', width: '100%', position: 'relative', backgroundColor: '#f9f9f9', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {outfit.items.map((src, i) => (
                  <img src={src} key={i} alt="item" style={{ 
                    position: 'absolute', width: '70px', height: '70px', borderRadius: '8px', objectFit: 'cover',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    transform: `rotate(${i * 10 - 5}deg) translate(${i * 10 - 5}px, ${i * 5 - 5}px)`,
                    zIndex: i
                  }} />
                ))}
              </div>

              {/* Bottom 40% */}
              <div style={{ height: '40%', padding: '10px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 500, paddingBottom: '4px' }}>{outfit.label}</div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {outfit.colors.map((c, i) => (
                      <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: c, border: '1px solid #ddd' }} />
                    ))}
                  </div>
                </div>
                <button style={{ backgroundColor: 'var(--nykaa-pink)', color: 'white', height: '32px', borderRadius: '8px', fontSize: '12px', fontWeight: 600 }}>
                  Wear This
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Complete the Look Suggestion */}
        <div style={{ padding: '24px 20px' }}>
          <div style={{ fontSize: '11px', color: 'var(--nykaa-pink)', textTransform: 'uppercase', marginBottom: '12px', fontWeight: 600 }}>Complete the look</div>
          
          <div style={{ display: 'flex', backgroundColor: 'white', borderRadius: '12px', border: '0.5px solid var(--border-color)', padding: '12px', gap: '12px' }}>
            <img src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=200&h=200&fit=crop" style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700 }}>Black Wide Leg Trousers</div>
                <div style={{ fontSize: '12px', color: 'var(--nykaa-dark-red)', fontStyle: 'italic', marginTop: '2px' }}>Goes perfectly with your white coord set</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '14px', color: 'var(--nykaa-pink)', fontWeight: 700 }}>&x20b9;1,499</span>
                <button className="btn-outline" style={{ width: 'auto', height: '28px', padding: '0 12px', fontSize: '12px' }}>Add to Cart</button>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <span className="link-underline" style={{ fontSize: '14px' }}>Shop more for your wardrobe &rarr;</span>
          </div>

        </div>

      </div>

      {/* Full Screen Overlay for Edit Mode */}
      {editingOutfit && (
        <div style={{ 
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'var(--bg-white)', zIndex: 100, 
          display: 'flex', flexDirection: 'column',
          animation: 'slideUp 300ms ease'
        }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600 }}>Edit {editingOutfit.label}</h3>
            <button onClick={() => setEditingOutfit(null)} style={{ padding: '4px' }}>Close</button>
          </div>
          
          <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Show items that make up the outfit */}
            {editingOutfit.items.map((src, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '16px', borderBottom: '0.5px solid var(--border-color)' }}>
                <img src={src} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ flex: 1, fontSize: '14px' }}>{i === 0 ? 'Top' : 'Bottom'} Item</div>
                <button className="btn-outline" style={{ height: '32px', width: 'auto', padding: '0 16px', fontSize: '12px' }}>
                  Swap &rarr;
                </button>
              </div>
            ))}

            <button className="flex-row" style={{ color: 'var(--nykaa-pink)', fontSize: '14px', fontWeight: 500, gap: '8px' }}>
              <Plus size={16} /> Add item
            </button>
          </div>

          <div style={{ padding: '20px', borderTop: '1px solid var(--border-color)' }}>
            <button className="btn-primary" onClick={() => setEditingOutfit(null)}>
              Save outfit
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default WardrobeCalendarView;
