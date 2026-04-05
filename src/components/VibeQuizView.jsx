import React, { useState } from 'react';

const quizData = [
  {
    id: 'vibe',
    heading: "What's your vibe?",
    options: [
      { id: 'minimal', label: 'Minimal', thumbnail: '#f0f0f0', outfit: 'white linen coord set', outfitColor: '#f0f0f0' },
      { id: 'bold', label: 'Bold', thumbnail: '#222222', outfit: 'black structured blazer', outfitColor: '#222222' },
      { id: 'ethnic', label: 'Ethnic', thumbnail: '#e0eef5', outfit: 'powder blue embroidered kurta set', outfitColor: '#e0eef5' },
      { id: 'eclectic', label: 'Eclectic', thumbnail: '#f5e0ea', outfit: 'multiprint co-ord', outfitColor: '#f5e0ea' }
    ]
  },
  {
    id: 'colour',
    heading: "Your colour world?",
    options: [
      { id: 'neutrals', label: 'Neutrals', thumbnail: '#e8dcce' },
      { id: 'pastels', label: 'Pastels', thumbnail: '#ffd1dc' },
      { id: 'brights', label: 'Brights', thumbnail: '#ff3366' },
      { id: 'dark', label: 'Dark tones', thumbnail: '#2c3e50' }
    ]
  },
  {
    id: 'occasion',
    heading: "You mostly shop for?",
    options: [
      { id: 'daily', label: 'Daily wear', thumbnail: '#e0e0e0' },
      { id: 'work', label: 'Work', thumbnail: '#95a5a6' },
      { id: 'events', label: 'Events', thumbnail: '#f39c12' },
      { id: 'everything', label: 'Everything', thumbnail: '#9b59b6' }
    ]
  },
  {
    id: 'icon',
    heading: "Your style icon?",
    options: [
      { id: 'classic', label: 'Classic Chic', thumbnail: '#bdc3c7' },
      { id: 'indo', label: 'Indo-Fusion', thumbnail: '#e67e22' },
      { id: 'street', label: 'Street Cool', thumbnail: '#34495e' },
      { id: 'romantic', label: 'Romantic Soft', thumbnail: '#ffb6c1' }
    ]
  }
];

const VibeQuizView = ({ onNavigate, userPersona, setUserPersona }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState({});
  const [isSliding, setIsSliding] = useState(false);
  const [avatarOutfit, setAvatarOutfit] = useState(quizData[0].options[0]); // default Minimal
  const [isFadingAvatar, setIsFadingAvatar] = useState(false);

  const currentCard = quizData[currentStep];
  const progress = ((currentStep + 1) / quizData.length) * 100;

  const handleSelect = (option) => {
    setSelections({ ...selections, [currentCard.id]: option.id });
    
    // Only card 1 changes the avatar explicitly based on design
    if (currentStep === 0 && option.outfit) {
      setIsFadingAvatar(true);
      setTimeout(() => {
        setAvatarOutfit(option);
        setIsFadingAvatar(false);
      }, 150);
    }
  };

  const handleNext = () => {
    if (currentStep < quizData.length - 1) {
      setIsSliding(true);
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setIsSliding(false);
      }, 300);
    } else {
      // Save to persona and go home
      setUserPersona({ ...userPersona, vibe: selections });
      onNavigate('home');
    }
  };

  const avatarName = userPersona?.name || 'Your avatar';

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-white)', overflow: 'hidden' }}>
      
      {/* Progress Bar */}
      <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--border-color)' }}>
        <div style={{ 
          height: '100%', 
          width: `${progress}%`, 
          backgroundColor: 'var(--nykaa-pink)',
          transition: 'width 300ms ease'
        }} />
      </div>

      {/* Split Layout */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'row' }}>
        
        {/* Left Panel (38%) */}
        <div style={{ 
          width: '38%', 
          backgroundColor: 'var(--bg-white)', 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'center',
          position: 'relative'
        }}>
          {/* Avatar Container */}
          <div style={{ 
            height: '280px', 
            width: '100%', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'flex-end',
            marginBottom: '20px'
          }}>
            <div style={{
              width: '80px',
              height: '240px',
              backgroundColor: avatarOutfit.outfitColor || '#f0f0f0',
              borderRadius: '40px 40px 10px 10px',
              transition: 'background-color 300ms ease, opacity 300ms ease',
              opacity: isFadingAvatar ? 0 : 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              {/* Head */}
              <div style={{ width: '40px', height: '50px', backgroundColor: '#e2b896', borderRadius: '20px', marginTop: '-25px', position: 'relative' }}>
                 <div style={{ position: 'absolute', top: '-5px', left: '-2px', right: '-2px', height: '30px', backgroundColor: '#2b201a', borderRadius: '15px 15px 5px 5px' }} />
              </div>
            </div>
          </div>
          
          <div style={{ 
            position: 'absolute', 
            bottom: '40px',
            fontStyle: 'italic',
            fontSize: '11px',
            color: 'var(--nykaa-pink)'
          }}>
            {avatarName}
          </div>
        </div>

        {/* Right Panel (62%) */}
        <div style={{ 
          width: '62%', 
          backgroundColor: 'var(--bg-white)', 
          padding: '16px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          
          <div style={{ 
            flex: 1,
            transform: isSliding ? 'translateX(-20px)' : 'translateX(0)',
            opacity: isSliding ? 0 : 1,
            transition: 'transform 300ms ease, opacity 300ms ease',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h3 className="serif-heading" style={{ fontSize: '18px', marginTop: '20px', marginBottom: '24px' }}>
              {currentCard.heading}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              {currentCard.options.map((option) => {
                const isSelected = selections[currentCard.id] === option.id;
                return (
                  <div 
                    key={option.id}
                    onClick={() => handleSelect(option)}
                    className="tappable"
                    style={{
                      height: '64px',
                      borderRadius: 'var(--radius-standard)',
                      backgroundColor: isSelected ? 'var(--nykaa-pink-light)' : 'var(--bg-white)',
                      border: '0.5px solid var(--border-color)',
                      borderLeft: isSelected ? '3px solid var(--nykaa-pink)' : '0.5px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0'
                    }}
                  >
                    {/* 60x60 Thumbnail */}
                    <div style={{ 
                      width: '60px', 
                      height: '60px', 
                      backgroundColor: option.thumbnail,
                      marginLeft: isSelected ? '0' : '2px',
                      borderRadius: '8px 0 0 8px',
                      borderRight: '0.5px solid var(--border-color)'
                    }} />
                    
                    <span style={{ fontSize: '14px', fontWeight: 500, paddingLeft: '12px' }}>
                      {option.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ paddingBottom: '24px', paddingTop: '16px' }}>
            <button 
              className="btn-primary" 
              onClick={handleNext}
              disabled={!selections[currentCard.id]}
              style={{ opacity: selections[currentCard.id] ? 1 : 0.5, height: '44px' }}
            >
              {currentStep === quizData.length - 1 ? "Let's go \u2192" : "Next \u2192"}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

export default VibeQuizView;
