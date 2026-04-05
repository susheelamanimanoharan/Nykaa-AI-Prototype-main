import React, { useState } from 'react';
import { ArrowLeft, Edit2, Calendar as CalendarIcon } from 'lucide-react';

const BeautyProductDetailView = ({ onNavigate }) => {
  const [openedDate, setOpenedDate] = useState(null);
  const [lentTo, setLentTo] = useState('');
  const [isLent, setIsLent] = useState(false);
  
  const [qty, setQty] = useState('Half'); // Full, 75%, Half, Almost done
  const [usedIn, setUsedIn] = useState('Both'); // AM, PM, Both

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-white)', overflowY: 'auto' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', backgroundColor: 'var(--bg-white)', position: 'sticky', top: 0, zIndex: 10 }}>
        <button onClick={() => onNavigate('beauty-shelf')} className="tappable" style={{ padding: '4px' }}>
          <ArrowLeft size={24} color="var(--text-black)" />
        </button>
        <h2 className="serif-heading" style={{ fontSize: '16px', maxWidth: '60%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          Snail Mucin Essence
        </h2>
        <Edit2 size={20} color="var(--text-black)" />
      </div>

      <div style={{ padding: '24px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Product Hero */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=240&h=240&fit=crop" style={{ width: '120px', height: '120px', borderRadius: '16px', objectFit: 'cover' }} />
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '18px', fontWeight: 700 }}>Snail Mucin Essence</h1>
            <div style={{ fontSize: '13px', color: 'var(--text-gray)', marginTop: '4px' }}>COSRX</div>
          </div>
        </div>

        {/* Details Card */}
        <div style={{ backgroundColor: 'white', border: '0.5px solid var(--border-color)', borderRadius: '12px', padding: '0 16px' }}>
          
          {/* Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '0.5px solid var(--border-color)' }}>
            <span style={{ fontSize: '13px', fontWeight: 500 }}>Bought on</span>
            <span style={{ fontSize: '13px', color: 'var(--text-gray)' }}>14 Jan 2025</span>
          </div>

          {/* Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '0.5px solid var(--border-color)' }}>
            <span style={{ fontSize: '13px', fontWeight: 500 }}>Opened on</span>
            {openedDate ? (
              <span style={{ fontSize: '13px', color: 'var(--text-gray)' }}>{openedDate}</span>
            ) : (
              <span className="link-underline" onClick={() => setOpenedDate('Today')} style={{ fontSize: '13px', cursor: 'pointer' }}>Mark as opened today</span>
            )}
          </div>

          {/* Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '0.5px solid var(--border-color)' }}>
            <span style={{ fontSize: '13px', fontWeight: 500 }}>Expires</span>
            {openedDate ? (
              <span style={{ fontSize: '13px', color: 'var(--nykaa-success-dark)' }}>4 months left</span>
            ) : (
              <span style={{ fontSize: '13px', color: 'var(--text-gray)' }}>Set open date first</span>
            )}
          </div>

          {/* Row */}
          <div style={{ padding: '16px 0', borderBottom: '0.5px solid var(--border-color)' }}>
            <div style={{ fontSize: '13px', fontWeight: 500, marginBottom: '12px' }}>Quantity</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Full', '75%', 'Half', 'Almost done'].map(q => (
                <div key={q} onClick={() => setQty(q)} className="tappable" style={{
                    flex: 1, height: '32px', display: 'flex', justifyContent: 'center', alignItems: 'center',
                    fontSize: '11px', borderRadius: '4px', fontWeight: 500, cursor: 'pointer',
                    backgroundColor: qty === q ? 'var(--nykaa-pink)' : 'white',
                    color: qty === q ? 'white' : 'var(--text-black)',
                    border: qty === q ? 'none' : '1px solid var(--border-color)'
                }}>
                  {q}
                </div>
              ))}
            </div>
          </div>

          {/* Row */}
          <div style={{ padding: '16px 0', borderBottom: '0.5px solid var(--border-color)' }}>
            <div style={{ fontSize: '13px', fontWeight: 500, marginBottom: '12px' }}>Used in</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['AM', 'PM', 'Both'].map(u => (
                <div key={u} onClick={() => setUsedIn(u)} className="pill tappable" style={{
                    borderColor: 'var(--border-color)',
                    backgroundColor: usedIn === u ? 'var(--nykaa-pink)' : 'white',
                    color: usedIn === u ? 'white' : 'var(--text-black)',
                    border: usedIn === u ? 'none' : '1px solid var(--border-color)'
                }}>
                  {u}
                </div>
              ))}
            </div>
          </div>

          {/* Row */}
          <div style={{ padding: '16px 0' }}>
            <div style={{ fontSize: '13px', fontWeight: 500, marginBottom: '12px' }}>Lent to</div>
            {isLent ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: 'var(--nykaa-amber-dark)' }}>Lent to {lentTo} &middot; 15 Mar 2025</span>
                <button className="btn-outline" onClick={() => { setIsLent(false); setLentTo(''); }} style={{ width: 'auto', height: '28px', padding: '0 12px', fontSize: '11px' }}>
                  Mark as returned
                </button>
              </div>
            ) : (
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  placeholder="Add a name..."
                  value={lentTo}
                  onChange={(e) => setLentTo(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && lentTo) setIsLent(true); }}
                  style={{ 
                    width: '100%', height: '40px', borderRadius: '8px', 
                    border: '1px solid var(--border-color)', padding: '0 12px', fontSize: '13px', outline: 'none'
                  }}
                />
                <CalendarIcon size={16} color="var(--text-gray)" style={{ position: 'absolute', right: '12px', top: '12px' }} />
              </div>
            )}
          </div>

        </div>

        {/* Routine Position Card */}
        <div style={{ 
          borderLeft: '3px solid var(--nykaa-pink)', 
          backgroundColor: 'var(--nykaa-pink-lighter)', 
          padding: '12px',
          borderRadius: '0 8px 8px 0'
        }}>
          <div style={{ fontSize: '13px', fontWeight: 700 }}>Step 3 in your AM routine</div>
          <div style={{ fontSize: '11px', color: 'var(--text-gray)', marginTop: '4px' }}>Apply after toner &mdash; before moisturiser</div>
        </div>

      </div>

      <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-color)' }}>
        {qty === 'Half' || qty === 'Almost done' ? (
          <button className="btn-primary">Reorder on Nykaa</button>
        ) : (
          <button className="btn-outline" style={{ color: 'var(--nykaa-pink)' }}>Reorder on Nykaa</button>
        )}
      </div>

    </div>
  );
};

export default BeautyProductDetailView;
