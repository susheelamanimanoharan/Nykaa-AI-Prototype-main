import React, { useState } from 'react';
import { Home, Search, Calendar, ShoppingBag, User, Sparklet } from 'lucide-react';
import SignInView from './components/SignInView';
import AvatarCreationView from './components/AvatarCreationView';
import VibeQuizView from './components/VibeQuizView';
import HomeSearchView from './components/HomeSearchView';
import SearchResultsView from './components/SearchResultsView';
import WardrobeUploadView from './components/WardrobeUploadView';
import WardrobeCalendarView from './components/WardrobeCalendarView';
import CartView from './components/CartView';
import BeautyShelfView from './components/BeautyShelfView';
import BeautyProductDetailView from './components/BeautyProductDetailView';
import AILineupRoutineView from './components/AILineupRoutineView';

function App() {
  const [currentPhase, setCurrentPhase] = useState('signin');
  // false = user is navigating "back" (used for transition direction if we want, currently handled simple)
  
  // App-wide state
  const [userPersona, setUserPersona] = useState({ name: '', attributes: [] });
  const [silentPersonaMode, setSilentPersonaMode] = useState(true); // true = mine, false = paused (someone else)
  
  // Storage
  const [searchQuery, setSearchQuery] = useState('');
  const [wardrobeItems, setWardrobeItems] = useState([
    { id: 'w1', name: 'White linen shirt', category: 'Tops', image: 'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=120&h=120&fit=crop', color: '#FFFFFF' },
    { id: 'w2', name: 'Black trousers', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=120&h=120&fit=crop', color: '#000000' }
  ]);
  const [cartItems, setCartItems] = useState([
    { id: 'c1', name: 'Ivory Embroidered Kurta', variant: 'Size S · Ivory', price: 1299, quantity: 1, image: 'https://images.unsplash.com/photo-1583391733958-d25e07fac04f?w=120&h=120&fit=crop' }
  ]);

  const renderView = () => {
    switch (currentPhase) {
      case 'signin':
        return <SignInView onNavigate={setCurrentPhase} />;
      case 'avatar':
        return <AvatarCreationView onNavigate={setCurrentPhase} userPersona={userPersona} setUserPersona={setUserPersona} />;
      case 'vibe-quiz':
        return <VibeQuizView onNavigate={setCurrentPhase} userPersona={userPersona} setUserPersona={setUserPersona} />;
      case 'home':
        return <HomeSearchView 
          onNavigate={setCurrentPhase} 
          userPersona={userPersona} 
          silentPersonaMode={silentPersonaMode}
          setSilentPersonaMode={setSilentPersonaMode}
          setSearchQuery={setSearchQuery} />
      case 'search-results':
        return <SearchResultsView 
          onNavigate={setCurrentPhase} 
          userPersona={userPersona} 
          silentPersonaMode={silentPersonaMode}
          searchQuery={searchQuery} />
      case 'wardrobe-upload':
        return <WardrobeUploadView onNavigate={setCurrentPhase} wardrobeItems={wardrobeItems} />
      case 'wardrobe-calendar':
        return <WardrobeCalendarView onNavigate={setCurrentPhase} wardrobeItems={wardrobeItems} />
      case 'cart':
        return <CartView onNavigate={setCurrentPhase} cartItems={cartItems} />
      case 'beauty-shelf':
        return <BeautyShelfView onNavigate={setCurrentPhase} />
      case 'ai-routine':
        return <AILineupRoutineView onNavigate={setCurrentPhase} />
      case 'product-detail':
        return <BeautyProductDetailView onNavigate={setCurrentPhase} />
      default:
        return <SignInView onNavigate={setCurrentPhase} />;
    }
  };

  // Nav configuration matches Phase 1-4 definitions
  const showNav = ['home', 'search-results', 'wardrobe-calendar', 'wardrobe-upload', 'beauty-shelf', 'cart'].includes(currentPhase);
  
  // Active states based on groupings
  const getNavActive = (tab) => {
    if (tab === 'home' && (currentPhase === 'home')) return 'active';
    if (tab === 'search' && (currentPhase === 'search-results')) return 'active';
    if (tab === 'wardrobe' && (currentPhase === 'wardrobe-calendar' || currentPhase === 'wardrobe-upload')) return 'active';
    if (tab === 'shelf' && (currentPhase === 'beauty-shelf' || currentPhase === 'ai-routine' || currentPhase === 'product-detail')) return 'active';
    if (tab === 'cart' && (currentPhase === 'cart')) return 'active';
    return '';
  };

  return (
    <div className="app-container">
      <main className="content-area view-enter">
        {renderView()}
      </main>

      {showNav && (
        <nav className="bottom-nav fade-in">
          <div className={`nav-item ${getNavActive('home')}`} onClick={() => setCurrentPhase('home')}>
            <Home size={22} />
            <span>Home</span>
          </div>
          <div className={`nav-item ${getNavActive('search')}`} onClick={() => setCurrentPhase('search-results')}>
            <Search size={22} />
            <span>Search</span>
          </div>
          <div className={`nav-item ${getNavActive('wardrobe')}`} onClick={() => setCurrentPhase('wardrobe-upload')}>
            {/* Hanger icon simulation */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 10L12 15L17 10" />
                <path d="M12 15V3" />
                <path d="M3 13V21H21V13" />
            </svg>
            <span>Wardrobe</span>
          </div>
          <div className={`nav-item ${getNavActive('shelf')}`} onClick={() => setCurrentPhase('beauty-shelf')}>
            {/* Shelf/Bottle icon simulation */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>
            </svg>
            <span>Shelf</span>
          </div>
          <div className={`nav-item ${getNavActive('cart')}`} onClick={() => setCurrentPhase('cart')}>
            <User size={22} />
            <span>Profile</span>
          </div>
        </nav>
      )}
    </div>
  );
}

export default App;
