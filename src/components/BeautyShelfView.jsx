import React, { useState } from 'react';
import { Camera, Search, X } from 'lucide-react';

const mockShelfProducts = [
  { id: 'p1', name: "Snail Mucin Essence", brand: "COSRX", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=120&h=120&fit=crop", qty: "Half full", expiry: "Good for 4 months", expiryAlert: false, usage: "AM + PM", lent: null, almostEmpty: false },
  { id: 'p2', name: "Vitamin C Serum 15%", brand: "Plum", image: "https://images.unsplash.com/photo-1608248593842-8d76d49495c2?w=120&h=120&fit=crop", qty: "Almost done", expiry: "Expires in 18 days", expiryAlert: true, usage: "AM", lent: null, almostEmpty: true },
  { id: 'p3', name: "Ceramide Moisturiser", brand: "Dr. Sheth's", image: "https://images.unsplash.com/photo-1611079830811-865ff4428d17?w=120&h=120&fit=crop", qty: "Full", expiry: "Good for 1 year", expiryAlert: false, usage: "PM", lent: "Priya", almostEmpty: false },
];

const mockPastOrders = [
  { id: 'o1', name: "Hyaluronic Acid 2% + B5", date: "Bought Mar 2025", image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=120&h=120&fit=crop" },
  { id: 'o2', name: "Niacinamide 10%", date: "Bought Feb 2025", image: "https://images.unsplash.com/photo-1615397323281-a6cc0b1d3d62?w=120&h=120&fit=crop" },
  { id: 'o3', name: "Sunscreen SPF 50 Pa++++", date: "Bought Jan 2025", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=120&h=120&fit=crop" }
];

const BeautyShelfView = ({ onNavigate }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All products');

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-white)', position: 'relative' }}>
      
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '90px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px' }}>
          <h2 className="serif-heading" style={{ fontSize: '20px' }}>My Beauty Shelf</h2>
          <span 
            onClick={() => setIsModalOpen(true)}
            className="tappable"
            style={{ color: 'var(--nykaa-pink)', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}
          >
            Add product +
          </span>
        </div>

        {/* Summary Strip */}
        <div style={{ padding: '0 20px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
          <div style={{ padding: '6px 12px', border: '1px solid var(--border-color)', borderRadius: '14px', fontSize: '11px', color: 'var(--text-gray)' }}>
            12 products
          </div>
          <div style={{ padding: '6px 12px', backgroundColor: 'var(--nykaa-alert-red)', color: 'var(--nykaa-dark-red)', borderRadius: '14px', fontSize: '11px' }}>
            2 expiring soon
          </div>
          <div style={{ padding: '6px 12px', backgroundColor: 'var(--nykaa-amber-light)', color: 'var(--nykaa-amber-dark)', borderRadius: '14px', fontSize: '11px' }}>
            1 lent out
          </div>
        </div>

        {/* Tab Row */}
        <div style={{ display: 'flex', padding: '0 20px', gap: '10px', marginTop: '20px' }}>
          <button 
            onClick={() => setActiveTab('All products')}
            style={{ 
              flex: 1, height: '36px', borderRadius: '18px', fontSize: '13px', fontWeight: 500,
              backgroundColor: activeTab === 'All products' ? 'var(--nykaa-pink)' : 'transparent',
              color: activeTab === 'All products' ? 'white' : 'var(--text-black)',
              border: activeTab === 'All products' ? 'none' : '1px solid var(--nykaa-pink)'
            }}
          >
            All products
          </button>
          <button 
            onClick={() => setActiveTab('By routine step')}
            style={{ 
              flex: 1, height: '36px', borderRadius: '18px', fontSize: '13px', fontWeight: 500,
              backgroundColor: activeTab === 'By routine step' ? 'var(--nykaa-pink)' : 'transparent',
              color: activeTab === 'By routine step' ? 'white' : 'var(--text-black)',
              border: activeTab === 'By routine step' ? 'none' : '1px solid var(--nykaa-pink)'
            }}
          >
            By routine step
          </button>
        </div>

        {/* Product List */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {mockShelfProducts.map((product) => (
            <div 
              key={product.id} 
              className="tappable"
              onClick={() => onNavigate('product-detail')}
              style={{ backgroundColor: 'white', borderRadius: '12px', border: '0.5px solid var(--border-color)', padding: '12px', display: 'flex', gap: '12px' }}
            >
              <div style={{ width: '52px', height: '52px', backgroundColor: 'var(--nykaa-pink-light)', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '6px' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700 }}>{product.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-gray)' }}>{product.brand}</div>
                </div>

                <div className="horizontal-scroll" style={{ paddingBottom: '0', flexWrap: 'nowrap' }}>
                  <span style={{ fontSize: '10px', padding: '2px 6px', backgroundColor: '#f0f0f0', borderRadius: '4px', whiteSpace: 'nowrap' }}>
                    {product.qty}
                  </span>
                  <span style={{ 
                    fontSize: '10px', padding: '2px 6px', borderRadius: '4px', whiteSpace: 'nowrap',
                    backgroundColor: product.expiryAlert ? 'var(--nykaa-alert-red)' : 'var(--nykaa-success-green)',
                    color: product.expiryAlert ? 'var(--nykaa-dark-red)' : 'var(--nykaa-success-dark)'
                  }}>
                    {product.expiry}
                  </span>
                  <span style={{ fontSize: '10px', padding: '2px 6px', backgroundColor: '#f0f0f0', borderRadius: '4px', whiteSpace: 'nowrap' }}>
                    {product.usage}
                  </span>
                  {product.lent && (
                    <span style={{ fontSize: '10px', padding: '2px 6px', backgroundColor: 'var(--nykaa-amber-light)', color: 'var(--nykaa-amber-dark)', borderRadius: '4px', whiteSpace: 'nowrap' }}>
                      Lent to {product.lent}
                    </span>
                  )}
                  {product.almostEmpty && (
                    <span style={{ fontSize: '10px', padding: '2px 8px', backgroundColor: 'var(--nykaa-pink)', color: 'white', borderRadius: '4px', whiteSpace: 'nowrap', fontWeight: 600 }}>
                      Reorder &rarr;
                    </span>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Routine Button */}
      <div style={{ position: 'absolute', bottom: '76px', left: '0', width: '100%', padding: '0 20px', zIndex: 10 }}>
        <button className="btn-primary" onClick={() => onNavigate('ai-routine')}>
          Generate My Routine &rarr;
        </button>
      </div>

      {/* Screen 10 - Add Product Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="bottom-sheet" onClick={(e) => e.stopPropagation()}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px' }}>
              <h3 className="serif-heading" style={{ fontSize: '16px' }}>Add to your shelf</h3>
              <X size={20} color="var(--text-gray)" onClick={() => setIsModalOpen(false)} style={{ cursor: 'pointer' }} />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <div className="tappable" style={{ flex: 1, backgroundColor: 'var(--nykaa-pink-light)', border: '1px solid var(--nykaa-pink)', borderRadius: '12px', height: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Camera size={24} color="var(--nykaa-pink)" />
                <div style={{ fontSize: '13px', fontWeight: 700 }}>Scan barcode</div>
                <div style={{ fontSize: '11px', color: 'var(--text-gray)' }}>Point camera at product</div>
              </div>
              <div className="tappable" style={{ flex: 1, backgroundColor: 'var(--nykaa-pink-light)', border: '1px solid var(--nykaa-pink)', borderRadius: '12px', height: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Search size={24} color="var(--nykaa-pink)" />
                <div style={{ fontSize: '13px', fontWeight: 700 }}>Search product</div>
                <div style={{ fontSize: '11px', color: 'var(--text-gray)' }}>Type or paste name</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', margin: '0', paddingBottom: '16px' }}>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
              <span style={{ fontSize: '11px', color: 'var(--text-light-gray)', padding: '0 12px' }}>From your Nykaa orders</span>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, overflowY: 'auto' }}>
              {mockPastOrders.map(order => (
                <div key={order.id} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src={order.image} alt={order.name} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{order.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-gray)' }}>{order.date}</div>
                  </div>
                  <button className="btn-outline tappable" style={{ width: 'auto', height: '28px', padding: '0 12px', fontSize: '12px' }}>+ Add to shelf</button>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <span className="link-underline" style={{ fontSize: '13px', cursor: 'pointer' }}>Can't find it? Add manually &rarr;</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default BeautyShelfView;
