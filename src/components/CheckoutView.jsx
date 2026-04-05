import React, { useState } from 'react';
import { ShoppingBag, ChevronLeft, ShieldCheck, Heart, Share2, Sparkles, CheckCircle } from 'lucide-react';

export default function CheckoutView({ onNavigate, avatar }) {
  const [purchased, setPurchased] = useState(false);
  const userVibe = avatar?.vibe || 'Street';
  
  // Use user's avatar image or a default
  const avatarImage = "file:///C:/Users/Abhishek%20Kashyap/.gemini/antigravity/brain/5d3ad59b-58dc-45ff-8b63-f74085ecc9f2/user_avatar_3d_1775064663711.png";

  const handlePurchase = () => {
    setPurchased(true);
  };

  if (purchased) {
    return (
      <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', textAlign: 'center' }}>
        <CheckCircle color="var(--primary-pink)" size={64} style={{ marginBottom: '20px' }} />
        <h2 className="title-gradient" style={{ fontSize: '2rem', marginBottom: '10px' }}>Look Secured</h2>
        <p style={{ color: 'var(--text-muted)' }}>The entire curated {userVibe} outfit is heading your way.</p>
        <button className="btn btn-outline" style={{ marginTop: '30px', padding: '10px 20px', borderRadius: '20px', border: '1px solid var(--primary-pink)', color: 'var(--primary-pink)', background: 'transparent' }} onClick={() => onNavigate('wardrobe-calendar')}>
          Back to Wardrobe
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px' }}>
        <button onClick={() => onNavigate('cart')} style={{ background: 'none', border: 'none', color: 'var(--text-main)', cursor: 'pointer' }}>
          <ChevronLeft size={24} />
        </button>
        <h2 style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>Trust Checkout</h2>
        <div style={{ width: '24px' }}></div> {/* Spacer */}
      </div>

      {/* Product Image / See on Avatar Logic */}
      <div className="glass-panel" style={{ height: '400px', borderRadius: '20px', overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-dark)' }}>
        
        {/* We use the Avatar to simulate "See it on your Avatar" */}
        <img 
          src={avatarImage} 
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" }} 
          alt="Avatar wearing item" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} 
        />
        
        <div style={{ position: 'absolute', top: '15px', right: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)', border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Heart size={20} /></button>
          <button style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)', border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Share2 size={20} /></button>
        </div>

        <div style={{ position: 'absolute', bottom: '15px', left: '15px', background: 'var(--gradient-pink)', padding: '8px 15px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Sparkles size={16} color="white" />
          <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>GenAI Image-to-Image Preview</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <div>
           <h2 style={{ fontSize: '1.5rem', marginBottom: '5px' }}>{userVibe} Cyber Jacket</h2>
           <p style={{ fontSize: '1.2rem', color: 'var(--primary-pink)', fontWeight: 'bold' }}>₹3,499</p>
        </div>

        {/* Skin Sync Note */}
        <div className="glass-panel" style={{ padding: '15px', borderLeft: '3px solid #00FA9A', display: 'flex', gap: '12px' }}>
          <ShieldCheck color="#00FA9A" size={24} style={{ flexShrink: 0 }} />
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Skin Sync Verified</p>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.4', marginTop: '4px' }}>
              This fabric (Bamboo Silk Blend) is breathable for your <strong>sensitive</strong> skin type, as noted in your profile.
            </p>
          </div>
        </div>

        {/* Truth Summary */}
        <div className="glass-panel" style={{ padding: '15px', background: 'rgba(255,255,255,0.03)' }}>
          <p style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Sparkles size={16} color="var(--primary-pink)" /> AI Truth Summary
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic', borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: '10px' }}>
            "Reviewers with your body type (Inverted Triangle) say: Fits perfectly at the shoulders, but the hem is slightly long."
          </p>
        </div>

      </div>

      {/* Sticky Bottom Actions */}
      <div style={{ position: 'fixed', bottom: '70px', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', padding: '0 24px' }}>
        <button 
          className="btn btn-primary" 
          onClick={handlePurchase}
          style={{ width: '100%', padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', fontSize: '1.1rem', boxShadow: '0 -10px 40px rgba(0,0,0,0.5), 0 5px 20px rgba(252, 39, 121, 0.4)' }}
        >
          <ShoppingBag size={22} /> Buy the Full Look
        </button>
      </div>
      
    </div>
  );
}
