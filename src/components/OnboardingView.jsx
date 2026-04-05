import React, { useState, useEffect } from 'react';
import { Camera, RefreshCcw, Smartphone, Fingerprint, Sparkles, MoveRight } from 'lucide-react';

const SWIPE_CARDS = [
  { id: 1, title: 'Street', color: '#ff5e98', subtitle: 'Urban, layered, oversized' },
  { id: 2, title: 'Minimal', color: '#888888', subtitle: 'Clean lines, neutral palette' },
  { id: 3, title: 'Ethnic', color: '#fc2779', subtitle: 'Vibrant, traditional fusion' }
];

export default function OnboardingView({ onComplete }) {
  const [step, setStep] = useState(0); // 0: login, 1: swipe, 2: camera, 3: analyze, 4: result
  const [activeCard, setActiveCard] = useState(0);

  // Auto transition for analyze phase
  useEffect(() => {
    if (step === 3) {
      const timer = setTimeout(() => {
        setStep(4);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const nextStep = () => setStep(s => s + 1);

  return (
    <div className="onboarding-container" style={{ padding: '20px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* STEP 0: LOGIN */}
      {step === 0 && (
        <div className="animate-fade" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <Sparkles size={48} color="var(--primary-pink)" style={{ margin: '0 auto', marginBottom: '20px' }} />
            <h1 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Phantom</h1>
            <p style={{ color: 'var(--text-muted)' }}>Frictionless Styling</p>
          </div>
          
          <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <button className="btn btn-outline" onClick={nextStep}>
              <Smartphone size={20} /> Continue with Phone
            </button>
            <button className="btn btn-outline" onClick={nextStep} style={{ background: 'white', color: 'black' }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="G" style={{ width: '20px' }} />
              Google
            </button>
            <button className="btn btn-primary" onClick={nextStep} style={{ marginTop: '10px' }}>
              <Fingerprint size={20} /> Biometric Quick Login
            </button>
          </div>
        </div>
      )}

      {/* STEP 1: STYLE DNA SWIPE */}
      {step === 1 && (
        <div className="animate-fade" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginTop: '20px', marginBottom: '30px' }}>
            <h2 className="title-gradient">Which Vibe?</h2>
            <p style={{ color: 'var(--text-muted)' }}>Swipe to build your Style DNA.</p>
          </div>

          <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {SWIPE_CARDS.map((card, idx) => {
              if (idx < activeCard) return null;
              
              const isTop = idx === activeCard;
              return (
                <div 
                  key={card.id}
                  className="glass-panel"
                  style={{
                    position: 'absolute',
                    width: '100%',
                    height: '350px',
                    transition: 'all 0.4s ease',
                    transform: isTop ? 'scale(1) translateY(0)' : `scale(${1 - (idx - activeCard) * 0.05}) translateY(${(idx - activeCard) * 20}px)`,
                    opacity: isTop ? 1 : 0.6,
                    zIndex: 10 - idx,
                    background: `linear-gradient(180deg, rgba(30,30,30,0.8), rgba(0,0,0,0.9)), ${card.color}`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '30px',
                    cursor: 'pointer'
                  }}
                  onClick={() => {
                    if (activeCard < SWIPE_CARDS.length - 1) {
                      setActiveCard(c => c + 1);
                    } else {
                      nextStep();
                    }
                  }}
                >
                  <h2 style={{ fontSize: '2.5rem', marginBottom: '5px' }}>{card.title}</h2>
                  <p style={{ color: 'var(--text-light)', opacity: 0.8 }}>{card.subtitle}</p>
                  
                  {isTop && (
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.2 }}>
                      <MoveRight size={64} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-muted)' }}>Tap cards to select</div>
        </div>
      )}

      {/* STEP 2: SELFIE */}
      {step === 2 && (
        <div className="animate-fade" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginTop: '20px', marginBottom: '20px' }}>
            <h2 className="title-gradient">Selfie for Science</h2>
            <p style={{ color: 'var(--text-muted)' }}>We map your RGB skin undertone and silhouette. No high-res needed.</p>
          </div>
          
          <div 
            className="glass-panel" 
            style={{ 
              flex: 1, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexDirection: 'column',
              background: 'rgba(50,50,50,0.3)',
              position: 'relative',
              overflow: 'hidden',
              marginBottom: '20px'
            }}
          >
            {/* Mock camera view */}
            <div style={{ width: '200px', height: '300px', border: '2px dashed var(--border-glass)', borderRadius: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <Fingerprint size={64} style={{ opacity: 0.2 }} />
            </div>
          </div>
          
          <button className="btn btn-primary" onClick={nextStep} style={{ width: '100%', padding: '20px' }}>
            <Camera size={24} /> Capture Vibe
          </button>
        </div>
      )}

      {/* STEP 3: ANALYZING (GENAI STATE) */}
      {step === 3 && (
        <div className="animate-fade" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <div style={{ position: 'relative', width: '150px', height: '150px' }}>
             <RefreshCcw size={48} color="var(--primary-pink)" style={{ animation: 'spin 2s linear infinite', position: 'absolute', top: '50px', left: '50px' }} />
             <style>{`
               @keyframes spin { 100% { transform: rotate(360deg); } }
               .scanning-line { width: 100%; height: 2px; background: var(--gradient-pink); position: absolute; top: 0; left: 0; animation: scan 1.5s ease-in-out infinite alternate; box-shadow: 0 0 10px var(--primary-pink); }
               @keyframes scan { 0% { top: 0; } 100% { top: 100%; } }
             `}</style>
             <div className="scanning-line"></div>
          </div>
          <h2 className="title-gradient" style={{ marginTop: '30px' }}>Stylist is analyzing your aura...</h2>
          <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <span style={{ padding: '5px 10px', background: 'rgba(255,255,255,0.1)', borderRadius: '15px', fontSize: '0.8rem' }}>RGB Extraction: Cool Undertone</span>
            <span style={{ padding: '5px 10px', background: 'rgba(255,255,255,0.1)', borderRadius: '15px', fontSize: '0.8rem' }}>Silhouette: Inverted Triangle</span>
          </div>
        </div>
      )}

      {/* STEP 4: AVATAR RESULTS */}
      {step === 4 && (
        <div className="animate-fade" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h2 className="title-gradient" style={{ marginBottom: '10px' }}>Meet Your Best Self</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '30px', textAlign: 'center' }}>High-fidelity 3D Avatar generated from low-quality input.</p>
          
          <div className="glass-panel" style={{ width: '250px', height: '350px', borderRadius: '20px', overflow: 'hidden', position: 'relative', marginBottom: '30px', background: 'var(--primary-pink)' }}>
             <img id="generated-avatar" src="file:///C:/Users/Abhishek%20Kashyap/.gemini/antigravity/brain/5d3ad59b-58dc-45ff-8b63-f74085ecc9f2/user_avatar_3d_1775064663711.png" onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" }} alt="3D Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
             <div style={{ position: 'absolute', bottom: '10px', left: '10px', right: '10px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)', padding: '10px', borderRadius: '10px', display: 'flex', justifyContent: 'center' }}>
               <span style={{ fontSize: '0.8rem', color: 'white', fontWeight: 'bold' }}>100% Style Match</span>
             </div>
          </div>
          
          <button className="btn btn-primary" onClick={() => onComplete({ vibe: 'Street', undertone: 'Cool' })} style={{ width: '100%', padding: '16px' }}>
            Enter Style Terminal
          </button>
        </div>
      )}
    </div>
  );
}
