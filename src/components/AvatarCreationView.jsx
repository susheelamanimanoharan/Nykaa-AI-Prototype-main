import React, { useState } from 'react';
import { Camera, AlignLeft, Shuffle } from 'lucide-react';

const AvatarCreationView = ({ onNavigate, setUserPersona }) => {
  const [description, setDescription] = useState('');
  
  // Simulated avatar outfits for crossfade.
  const outfits = [
    { id: 'white-coord', name: 'white linen coord set', color: '#f0f0f0' },
    { id: 'blue-kurta', name: 'blue kurta set', color: '#e0eef5' },
    { id: 'black-blazer', name: 'black blazer outfit', color: '#222222' },
    { id: 'printed-eclectic', name: 'printed eclectic co-ord', color: '#f5e0ea' }
  ];
  
  const [currentOutfitIndex, setCurrentOutfitIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const handleRandomise = () => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentOutfitIndex((prev) => (prev + 1) % outfits.length);
      setIsFading(false);
    }, 150); // half of 300ms transition
  };

  const handleNext = () => {
    setUserPersona({
      name: 'Your look',
      description: description,
      baseOutfit: outfits[currentOutfitIndex].id
    });
    onNavigate('vibe-quiz');
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-white)', padding: '24px 20px' }}>
      
      {/* Title */}
      <h2 className="serif-heading" style={{ fontSize: '20px', textAlign: 'center', marginTop: '24px', marginBottom: '32px' }}>
        Create Your Style Avatar
      </h2>

      {/* Avatar Display Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        
        <p className="italic text-pink" style={{ fontSize: '12px', marginBottom: '16px', zIndex: 2 }}>
          Your look updates as you style yourself
        </p>

        <div style={{ position: 'relative', width: '240px', height: '240px' }}>
          {/* Animated pulsing ring */}
          <div className="pulse-ring" style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            borderRadius: '50%',
            border: '2px solid var(--nykaa-pink)',
            zIndex: 0
          }} />
          
          {/* Base Circle */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            borderRadius: '50%',
            border: '2px dashed var(--nykaa-pink)',
            backgroundColor: 'var(--nykaa-pink-light)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            overflow: 'hidden',
            zIndex: 1
          }}>
            {/* 2D Stylized Fashion Avatar Placeholder */}
            {/* The user specified: Indian female, warm wheatish skin, short wavy dark hair, petite build */}
            <div style={{
              width: '80%',
              height: '80%',
              backgroundColor: outfits[currentOutfitIndex].color, // the outfit portion
              borderTopLeftRadius: '60px',
              borderTopRightRadius: '60px',
              transition: 'background-color 300ms ease, opacity 300ms ease',
              opacity: isFading ? 0 : 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: '20px'
            }}>
              {/* Head representation */}
              <div style={{ width: '60px', height: '70px', backgroundColor: '#e2b896', borderRadius: '30px', position: 'relative' }}>
                 {/* Hair */}
                 <div style={{ position: 'absolute', top: '-10px', left: '-5px', right: '-5px', height: '40px', backgroundColor: '#2b201a', borderRadius: '20px 20px 5px 5px' }} />
              </div>
              {/* Torso Text indicating the outfit */}
              <p style={{ marginTop: 'auto', marginBottom: '30px', fontSize: '10px', color: currentOutfitIndex === 2 ? '#fff' : '#000', textAlign: 'center', padding: '0 8px' }}>
                {outfits[currentOutfitIndex].name}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '16px' }}>
        
        {/* Buttons Row */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '32px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <button className="tappable" style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--nykaa-pink)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--nykaa-pink)' }}>
              <Camera size={20} />
            </button>
            <span style={{ fontSize: '10px', color: 'var(--text-gray)' }}>Upload selfie</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <button className="tappable" style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--nykaa-pink)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--nykaa-pink)' }}>
              <AlignLeft size={20} />
            </button>
            <span style={{ fontSize: '10px', color: 'var(--text-gray)' }}>Describe yourself</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <button className="tappable" onClick={handleRandomise} style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--nykaa-pink)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--nykaa-pink)' }}>
              <Shuffle size={20} />
            </button>
            <span style={{ fontSize: '10px', color: 'var(--text-gray)' }}>Randomise</span>
          </div>
        </div>

        {/* Input */}
        <div>
          <input 
            type="text" 
            placeholder="e.g. wheatish skin, short wavy hair, petite build"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ 
              width: '100%', 
              height: '48px', 
              borderRadius: 'var(--radius-pill)', 
              border: '1px solid var(--nykaa-pink)',
              padding: '0 20px',
              fontSize: '14px',
              fontFamily: 'var(--font-sans)',
              outline: 'none',
              backgroundColor: 'var(--bg-white)'
            }}
          />
        </div>

        {/* Next Button */}
        <button className="btn-primary" onClick={handleNext}>
          Looks like me — Next &rarr;
        </button>

      </div>
    </div>
  );
};

export default AvatarCreationView;
