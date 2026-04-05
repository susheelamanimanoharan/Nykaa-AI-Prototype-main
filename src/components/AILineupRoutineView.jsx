import React, { useState } from 'react';
import { ArrowLeft, Menu, AlertTriangle, Plus } from 'lucide-react';

const amSteps = [
  { id: 's1', step: 1, name: 'Snail Mucin Essence', reason: 'Apply on damp skin \u2014 thinnest formula goes first' },
  { id: 's2', step: 2, name: 'Vitamin C Serum 15%', reason: 'Antioxidant protection against environmental stressors' },
];

const mockGaps = [
  { id: 'g1', name: "Minimalist SPF 50", price: "\u20b9399", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=120&h=120&fit=crop" },
  { id: 'g2', name: "Dot & Key Sunscreen", price: "\u20b9495", image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=120&h=120&fit=crop" }
];

const AILineupRoutineView = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('AM');

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-white)', overflowY: 'auto' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', backgroundColor: 'var(--bg-white)' }}>
        <button onClick={() => onNavigate('beauty-shelf')} className="tappable" style={{ padding: '4px' }}>
          <ArrowLeft size={24} color="var(--text-black)" />
        </button>
        <h2 className="serif-heading" style={{ fontSize: '20px' }}>Your AI Routine</h2>
        <div style={{
            width: '28px', height: '28px', borderRadius: '50%', border: '2px solid var(--nykaa-pink)',
            backgroundColor: '#f0f0f0', overflow: 'hidden', position: 'relative'
          }}>
          <div style={{ position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%)', width: '16px', height: '22px', backgroundColor: '#e2b896', borderRadius: '10px' }} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', padding: '0 20px', gap: '10px', marginTop: '8px', marginBottom: '16px' }}>
        <button 
          onClick={() => setActiveTab('AM')}
          style={{ 
            flex: 1, height: '36px', borderRadius: '18px', fontSize: '13px', fontWeight: 500,
            backgroundColor: activeTab === 'AM' ? 'var(--nykaa-pink)' : 'transparent',
            color: activeTab === 'AM' ? 'white' : 'var(--text-black)',
            border: activeTab === 'AM' ? 'none' : '1px solid var(--nykaa-pink)'
          }}
        >
          AM Routine
        </button>
        <button 
          onClick={() => setActiveTab('PM')}
          style={{ 
            flex: 1, height: '36px', borderRadius: '18px', fontSize: '13px', fontWeight: 500,
            backgroundColor: activeTab === 'PM' ? 'var(--nykaa-pink)' : 'transparent',
            color: activeTab === 'PM' ? 'white' : 'var(--text-black)',
            border: activeTab === 'PM' ? 'none' : '1px solid var(--nykaa-pink)'
          }}
        >
          PM Routine
        </button>
      </div>

      {/* Insight Strip */}
      <div style={{ 
        width: '100%', 
        height: '36px', 
        backgroundColor: 'var(--nykaa-pink-lighter)', 
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: '8px'
      }}>
        <div style={{
          width: '20px', height: '20px', borderRadius: '50%', border: '1px solid var(--nykaa-pink)',
          backgroundColor: '#f0f0f0', position: 'relative', overflow: 'hidden', flexShrink: 0
        }}>
          <div style={{ position: 'absolute', bottom: '-3px', left: '50%', transform: 'translateX(-50%)', width: '12px', height: '16px', backgroundColor: '#e2b896', borderRadius: '6px' }} />
        </div>
        <span style={{ fontSize: '12px', color: 'var(--nykaa-dark-red)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          Generated from 6 products on your shelf &middot; Last updated today
        </span>
      </div>

      {/* Routine Steps */}
      <div style={{ padding: '0 20px', marginTop: '16px', display: 'flex', flexDirection: 'column' }}>
        {amSteps.map((s, index) => (
          <div key={s.id} className="tappable" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 0', borderBottom: '0.5px solid var(--border-color)' }}>
            
            <div style={{ width: '20px', height: '20px', backgroundColor: 'var(--nykaa-pink)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontSize: '11px', fontWeight: 600, flexShrink: 0 }}>
              {s.step}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 700 }}>{s.name}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-gray)', marginTop: '2px', lineHeight: 1.4 }}>{s.reason}</div>
            </div>

            <Menu size={16} color="var(--text-light-gray)" />
          </div>
        ))}

        {/* Alert Row */}
        {activeTab === 'AM' && (
          <div style={{ display: 'flex', backgroundColor: 'var(--nykaa-alert-red)', padding: '12px', borderRadius: '8px', marginTop: '16px', gap: '12px', alignItems: 'flex-start' }}>
            <AlertTriangle size={18} color="var(--nykaa-dark-red)" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--nykaa-dark-red)' }}>SPF 50 &mdash; missing from your shelf</div>
              <div style={{ fontSize: '11px', color: 'var(--text-gray)', marginTop: '2px', lineHeight: 1.4 }}>Vitamin C increases sun sensitivity &mdash; use SPF in AM.</div>
              <div style={{ marginTop: '6px' }}>
                <span className="link-underline">Shop SPF on Nykaa &rarr;</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Gap Detection Card */}
      <div style={{ padding: '24px 20px', marginTop: '16px', flex: 1 }}>
        <div style={{ borderLeft: '3px solid var(--nykaa-pink)', backgroundColor: 'white', padding: '0 0 0 12px' }}>
          <div style={{ fontSize: '12px', color: 'var(--nykaa-dark-red)', fontWeight: 500, marginBottom: '16px' }}>
            Your routine is 75% complete &mdash; here's what to add:
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {mockGaps.map(gap => (
              <div key={gap.id} style={{ display: 'flex', backgroundColor: 'white', borderRadius: '8px', border: '0.5px solid var(--border-color)', padding: '8px', gap: '10px' }}>
                <img src={gap.image} style={{ width: '48px', height: '48px', borderRadius: '6px', objectFit: 'cover' }} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: '12px', fontWeight: 600 }}>{gap.name}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', color: 'var(--nykaa-pink)', fontWeight: 700 }}>{gap.price}</span>
                    <button style={{ backgroundColor: 'var(--nykaa-pink)', color: 'white', borderRadius: '4px', fontSize: '10px', fontWeight: 600, padding: '4px 8px' }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: '24px', textAlign: 'center' }}>
        <span style={{ fontSize: '12px', color: 'var(--text-gray)', cursor: 'pointer', textDecoration: 'underline' }}>
          Retake skin quiz to update routine &rarr;
        </span>
      </div>

    </div>
  );
};

export default AILineupRoutineView;
