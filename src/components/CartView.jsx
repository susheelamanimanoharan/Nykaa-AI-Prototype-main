import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

const CartView = ({ onNavigate, cartItems }) => {
  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: '24px', backgroundColor: 'var(--bg-white)', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', backgroundColor: 'var(--bg-white)', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: 0, zIndex: 10 }}>
        <h2 className="serif-heading" style={{ fontSize: '18px' }}>My Bag (2 items)</h2>
        <Heart size={20} color="var(--text-black)" />
      </div>

      <div style={{ padding: '16px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Cart Item 1 */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '0.5px solid var(--border-color)', padding: '12px', display: 'flex', gap: '12px' }}>
          <img src={cartItems[0]?.image || "https://images.unsplash.com/photo-1583391733958-d25e07fac04f?w=200&h=200&fit=crop"} alt="item" style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600 }}>Ivory Kurta Set</div>
              <div style={{ fontSize: '12px', color: 'var(--text-gray)', marginTop: '2px' }}>Size S &middot; Ivory</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--nykaa-pink)' }}>&x20b9;1,299</div>
              
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                <button style={{ padding: '2px 8px', fontSize: '16px' }}>&minus;</button>
                <span style={{ fontSize: '12px', fontWeight: 500, width: '16px', textAlign: 'center' }}>1</span>
                <button style={{ padding: '2px 8px', fontSize: '16px' }}>+</button>
              </div>
            </div>
          </div>
        </div>

        {/* Pro Tip Card */}
        <div style={{ 
          backgroundColor: 'var(--nykaa-pink-lighter)', 
          borderLeft: '3px solid var(--nykaa-pink)', 
          borderRadius: '0 8px 8px 0', 
          padding: '10px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
            <Sparkles size={14} color="var(--nykaa-pink)" style={{ marginTop: '2px', flexShrink: 0 }} />
            <p style={{ fontSize: '12px', color: 'var(--nykaa-dark-red)', lineHeight: 1.6, margin: 0 }}>
              Style tip: This ivory kurta pairs beautifully with dark palazzo trousers &mdash; you have a similar pair in your wardrobe.
            </p>
          </div>
          <div style={{ paddingLeft: '20px' }}>
            <span className="link-underline" onClick={() => onNavigate('wardrobe-upload')} style={{ cursor: 'pointer' }}>Check wardrobe</span>
          </div>
        </div>

        {/* Cart Item 2 */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '0.5px solid var(--border-color)', padding: '12px', display: 'flex', gap: '12px' }}>
          <img src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=200&h=200&fit=crop" alt="item" style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600 }}>Black Palazzos</div>
              <div style={{ fontSize: '12px', color: 'var(--text-gray)', marginTop: '2px' }}>Size M &middot; Black</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--nykaa-pink)' }}>&x20b9;899</div>
              
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                <button style={{ padding: '2px 8px', fontSize: '16px' }}>&minus;</button>
                <span style={{ fontSize: '12px', fontWeight: 500, width: '16px', textAlign: 'center' }}>1</span>
                <button style={{ padding: '2px 8px', fontSize: '16px' }}>+</button>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary Form */}
        <div style={{ backgroundColor: 'var(--nykaa-pink-lighter)', borderRadius: '12px', padding: '16px', marginTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', color: 'var(--text-gray)' }}>
            <span>Subtotal</span>
            <span>&x20b9;2,198</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', color: 'var(--text-gray)' }}>
            <span>Discount</span>
            <span>&minus;&x20b9;200</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '13px', color: 'var(--text-gray)' }}>
            <span>Delivery</span>
            <span>Free</span>
          </div>
          <div style={{ height: '1px', backgroundColor: '#eec2d4', marginBottom: '16px' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 700 }}>
            <span>Total</span>
            <span style={{ color: 'var(--nykaa-pink)' }}>&x20b9;1,998</span>
          </div>
        </div>
        
        {/* Helper bottom area */}
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <p style={{ fontSize: '11px', color: 'var(--text-light-gray)' }}>
            Free delivery &middot; Easy returns &middot; Genuine products
          </p>
        </div>
        
        <button className="btn-primary" style={{ height: '52px', marginTop: '8px' }}>
          Proceed to Pay &middot; &x20b9;1,998
        </button>

      </div>
    </div>
  );
};

export default CartView;
