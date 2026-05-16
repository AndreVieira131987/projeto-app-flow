import React, { useState, useEffect } from 'react';
import { Play, Info, Search, Bell, User, X } from 'lucide-react';
import './index.css';

interface Podcast {
  podcastName: string;
  episode: string;
  videoId: string;
  cover: string;
  categories: string[];
}

// Fallback data
const PODCASTS_MOCK: Podcast[] = [
  {
    "podcastName": "Flow Podcast",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    "categories": ["Saúde", "Esporte", "Bodybuilder"]
  },
  {
    "podcastName": "Flow Podcast",
    "episode": "RUBENS BARRICHELLO - Flow #339",
    "videoId": "4KDGTdiOV4I",
    "cover": "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
    "categories": ["Esporte", "Corrida"]
  },
  {
    "podcastName": "Flow Podcast",
    "episode": "RODRIGO GÓES + LEO STRONDA - Flow #497",
    "videoId": "GoOhvEHtUH0",
    "cover": "https://i.ytimg.com/vi/GoOhvEHtUH0/maxresdefault.jpg",
    "categories": ["Fitness", "Humor", "Lifestyle"]
  },
  {
    "podcastName": "Podpah",
    "episode": "MC KEVIN - Podpah #76",
    "videoId": "iu34ZfpTKv4",
    "cover": "https://i.ytimg.com/vi/iu34ZfpTKv4/maxresdefault.jpg",
    "categories": ["Música", "Funk", "Lifestyle"]
  },
  {
    "podcastName": "Podpah",
    "episode": "NEYMAR JR. & CRIS GUEDES - Podpah #883",
    "videoId": "deEg15mEx6c",
    "cover": "https://i.ytimg.com/vi/deEg15mEx6c/maxresdefault.jpg",
    "categories": ["Esportes", "Futebol", "Lifestyle"]
  },
  {
    "podcastName": "Podpah",
    "episode": "MANO BROWN - Podpah #351",
    "videoId": "aahyLNH4PrE",
    "cover": "https://i.ytimg.com/vi/aahyLNH4PrE/maxresdefault.jpg",
    "categories": ["Rap", "Cultura", "História"]
  },
  {
    "podcastName": "Inteligência Ltda.",
    "episode": "LEANDRO KARNAL - Inteligência Ltda. Podcast #1016",
    "videoId": "6wxV8gUTj74",
    "cover": "https://i.ytimg.com/vi/6wxV8gUTj74/maxresdefault.jpg",
    "categories": ["Filosofia", "Educação", "História"]
  },
  {
    "podcastName": "Inteligência Ltda.",
    "episode": "AUGUSTUS NICODEMUS - Inteligência Ltda. Podcast #676",
    "videoId": "kFJDDLJ04UE",
    "cover": "https://i.ytimg.com/vi/kFJDDLJ04UE/maxresdefault.jpg",
    "categories": ["Religião", "Teologia", "Filosofia"]
  },
  {
    "podcastName": "Inteligência Ltda.",
    "episode": "ESTOICISMO: CLÓVIS DE BARROS - Inteligência Ltda. Podcast #811",
    "videoId": "1Hy8lCPrRvI",
    "cover": "https://i.ytimg.com/vi/1Hy8lCPrRvI/maxresdefault.jpg",
    "categories": ["Filosofia", "Ética", "Educação"]
  }
];

const Navbar = ({ onSearch, onViewChange }: { onSearch: (query: string) => void, onViewChange: (view: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <nav style={{ 
           display: 'flex', 
           justifyContent: 'space-between', 
           padding: '1rem 4%',
           position: 'fixed',
           width: '100%',
           zIndex: 100,
           transition: 'background-color 0.3s',
           backgroundColor: isScrolled ? 'rgba(15, 15, 15, 0.9)' : 'transparent',
           backdropFilter: isScrolled ? 'blur(10px)' : 'none'
         }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <h1 
          onClick={() => onViewChange('home')}
          style={{ color: 'var(--primary)', fontSize: '1.6rem', fontWeight: '800', letterSpacing: '-1px', cursor: 'pointer', textTransform: 'uppercase' }}
        >
          Podcast Manager
        </h1>
        <ul style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: '#e5e5e5' }}>
          <li><button onClick={() => onViewChange('home')} style={{ color: 'inherit', fontWeight: '600' }}>Início</button></li>
          <li><button onClick={() => onViewChange('podcasts')} style={{ color: 'inherit' }}>Podcasts</button></li>
          <li><button onClick={() => onViewChange('categories')} style={{ color: 'inherit' }}>Categorias</button></li>
          <li><button onClick={() => onViewChange('history')} style={{ color: 'inherit' }}>Minha Lista</button></li>
        </ul>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search size={18} style={{ position: 'absolute', left: '10px', color: '#ccc' }} />
          <input 
            type="text" 
            placeholder="Buscar podcast..." 
            value={searchQuery}
            onChange={handleSearchChange}
            style={{ 
              backgroundColor: 'rgba(0,0,0,0.5)', 
              border: '1px solid #444', 
              color: 'white', 
              padding: '6px 12px 6px 35px', 
              borderRadius: '4px',
              fontSize: '0.9rem',
              width: '200px',
              transition: 'width 0.3s'
            }}
            onFocus={(e) => e.target.style.width = '300px'}
            onBlur={(e) => e.target.style.width = '200px'}
          />
        </div>
        <Bell size={20} strokeWidth={2.5} cursor="pointer" />
        <div style={{ width: '32px', height: '32px', borderRadius: '4px', backgroundColor: '#e50914', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <User size={20} />
        </div>
      </div>
    </nav>
  );
};

const VideoModal = ({ podcast, onClose }: { podcast: Podcast, onClose: () => void }) => {
  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(0,0,0,0.95)', 
      zIndex: 1000, 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem'
    }} onClick={onClose}>
      <div style={{ 
        width: '100%', 
        maxWidth: '1100px', 
        aspectRatio: '16/9', 
        backgroundColor: 'black', 
        position: 'relative',
        boxShadow: '0 0 100px rgba(229, 9, 20, 0.2)',
        borderRadius: '8px',
        overflow: 'hidden'
      }} onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '15px', right: '15px', color: 'white', backgroundColor: 'rgba(0,0,0,0.5)', padding: '8px', borderRadius: '50%', display: 'flex', zIndex: 10 }}
        >
          <X size={24} />
        </button>
        <iframe 
          width="100%" 
          height="100%" 
          src={`https://www.youtube.com/embed/${podcast.videoId}?autoplay=1`} 
          title={podcast.episode}
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

const Hero = ({ podcast, onPlay }: { podcast: Podcast | null, onPlay: (p: Podcast) => void }) => {
  if (!podcast) return null;

  return (
    <section style={{ 
      height: '85vh', 
      width: '100%', 
      position: 'relative', 
      backgroundImage: `linear-gradient(to right, rgba(15,15,15,0.9) 0%, rgba(15,15,15,0.2) 60%, rgba(15,15,15,0.9) 100%), url(https://i.ytimg.com/vi/${podcast.videoId}/maxresdefault.jpg)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      padding: '0 4%',
      transition: 'background-image 0.5s ease-in-out'
    }}>
      <div style={{ maxWidth: '650px', zIndex: 10 }} className="animate-fade-in">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
          <span style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>TOP 10</span>
          <span style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff' }}>Podcast do Momento</span>
        </div>
        <h2 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.1', color: '#fff', textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>{podcast.episode}</h2>
        <p style={{ fontSize: '1.2rem', color: '#e5e5e5', marginBottom: '2rem', textShadow: '2px 2px 4px rgba(0,0,0,0.8)', fontWeight: '400' }}>
          Assista aos melhores momentos e conversas épicas no {podcast.podcastName}. Conteúdo original e exclusivo agora disponível.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => onPlay(podcast)}
            style={{ 
              backgroundColor: 'white', 
              color: 'black', 
              padding: '0.8rem 2.4rem', 
              borderRadius: '4px', 
              fontSize: '1.1rem', 
              fontWeight: '600', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              transition: 'opacity 0.2s'
            }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = '0.8')}
            onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
          >
            <Play fill="black" size={24} /> Assistir
          </button>
          <button style={{ 
            backgroundColor: 'rgba(109, 109, 110, 0.7)', 
            color: 'white', 
            padding: '0.8rem 2.4rem', 
            borderRadius: '4px', 
            fontSize: '1.1rem', 
            fontWeight: '600', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            transition: 'background-color 0.2s'
          }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'rgba(109, 109, 110, 0.5)')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'rgba(109, 109, 110, 0.7)')}
          >
            <Info size={24} /> Mais informações
          </button>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '150px', background: 'linear-gradient(to top, var(--background), transparent)' }}></div>
    </section>
  );
};

const PodcastRow = ({ title, podcasts, onSelect }: { title: string, podcasts: Podcast[], onSelect: (p: Podcast) => void }) => {
  if (podcasts.length === 0) return null;

  return (
    <div style={{ padding: '2rem 4% 0' }}>
      <h3 style={{ fontSize: '1.4rem', fontWeight: '600', marginBottom: '0.5rem', color: '#e5e5e5' }}>{title}</h3>
      <div className="card-container">
        {podcasts.map((podcast, index) => (
          <div key={index} className="podcast-card" onClick={() => onSelect(podcast)}>
            <img src={`https://i.ytimg.com/vi/${podcast.videoId}/mqdefault.jpg`} alt={podcast.episode} />
            <div className="podcast-info">
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <div style={{ border: '2px solid white', borderRadius: '50%', padding: '2px' }}><Play size={12} fill="white" /></div>
                <span style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>{podcast.podcastName}</span>
              </div>
              <h4 style={{ fontSize: '0.8rem', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{podcast.episode}</h4>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                {podcast.categories.map((cat, i) => (
                  <span key={i} style={{ fontSize: '0.55rem', color: 'white', fontWeight: 'bold' }}>
                    • {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

function App() {
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [filteredPodcasts, setFilteredPodcasts] = useState<Podcast[]>([]);
  const [history, setHistory] = useState<Podcast[]>([]);
  const [selectedPodcast, setSelectedPodcast] = useState<Podcast | null>(null);
  const [heroPodcast, setHeroPodcast] = useState<Podcast | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('home');

  useEffect(() => {
    fetchPodcasts();
    const savedHistory = localStorage.getItem('podcast-history');
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  const fetchPodcasts = async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const response = await fetch('http://localhost:3333/api/list', { signal: controller.signal });
      clearTimeout(timeoutId);
      const data = await response.json();
      setPodcasts(data);
      setFilteredPodcasts(data);
      setHeroPodcast(data[0]);
      setLoading(false);
    } catch (error) {
      console.error('API Error or Timeout, using local data:', error);
      setPodcasts(PODCASTS_MOCK);
      setFilteredPodcasts(PODCASTS_MOCK);
      setHeroPodcast(PODCASTS_MOCK[0]);
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    if (!query) {
      setFilteredPodcasts(podcasts);
      setView('home');
      return;
    }
    const filtered = podcasts.filter(p => 
      p.episode.toLowerCase().includes(query.toLowerCase()) || 
      p.podcastName.toLowerCase().includes(query.toLowerCase()) ||
      p.categories.some(c => c.toLowerCase().includes(query.toLowerCase()))
    );
    setFilteredPodcasts(filtered);
    setView('search');
  };

  const handleSelectPodcast = (p: Podcast) => {
    setSelectedPodcast(p);
    setHeroPodcast(p); // Muda o fundo ao clicar
    
    // Adiciona ao histórico (sem duplicados)
    setHistory(prev => {
      const newHistory = [p, ...prev.filter(item => item.videoId !== p.videoId)].slice(0, 10);
      localStorage.setItem('podcast-history', JSON.stringify(newHistory));
      return newHistory;
    });
  };

  if (loading) {
    return (
      <div style={{ height: '100vh', backgroundColor: '#0f0f0f', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontSize: '2rem', fontWeight: '800' }}>
        PODCAST MANAGER
      </div>
    );
  }

  const renderContent = () => {
    if (view === 'search') {
      return <PodcastRow title="Resultados da busca" podcasts={filteredPodcasts} onSelect={handleSelectPodcast} />;
    }
    
    if (view === 'history') {
      return <PodcastRow title="Minha Lista (Histórico)" podcasts={history} onSelect={handleSelectPodcast} />;
    }

    if (view === 'podcasts') {
      return (
        <>
          <PodcastRow title="Flow Podcast" podcasts={podcasts.filter(p => p.podcastName === 'Flow Podcast')} onSelect={handleSelectPodcast} />
          <PodcastRow title="Podpah" podcasts={podcasts.filter(p => p.podcastName === 'Podpah')} onSelect={handleSelectPodcast} />
          <PodcastRow title="Inteligência Ltda." podcasts={podcasts.filter(p => p.podcastName === 'Inteligência Ltda.')} onSelect={handleSelectPodcast} />
        </>
      );
    }

    if (view === 'categories') {
      const allCategories = Array.from(new Set(podcasts.flatMap(p => p.categories)));
      return allCategories.slice(0, 5).map(cat => (
        <PodcastRow key={cat} title={cat} podcasts={podcasts.filter(p => p.categories.includes(cat))} onSelect={handleSelectPodcast} />
      ));
    }

    return (
      <>
        {history.length > 0 && <PodcastRow title="Continuar assistindo" podcasts={history} onSelect={handleSelectPodcast} />}
        <PodcastRow title="Populares no Podcast Manager" podcasts={podcasts} onSelect={handleSelectPodcast} />
        <PodcastRow title="Filosofia e Pensamento" podcasts={podcasts.filter(p => p.categories.includes('Filosofia'))} onSelect={handleSelectPodcast} />
        <PodcastRow title="Esportes e Saúde" podcasts={podcasts.filter(p => p.categories.includes('Esporte') || p.categories.includes('Saúde'))} onSelect={handleSelectPodcast} />
      </>
    );
  };

  return (
    <div style={{ backgroundColor: 'var(--background)', minHeight: '100vh', paddingBottom: '4rem' }}>
      <Navbar onSearch={handleSearch} onViewChange={setView} />
      
      <Hero podcast={heroPodcast} onPlay={setSelectedPodcast} />
      
      <div style={{ marginTop: '-150px', position: 'relative', zIndex: 20 }}>
        {renderContent()}
      </div>

      {selectedPodcast && <VideoModal podcast={selectedPodcast} onClose={() => setSelectedPodcast(null)} />}
    </div>
  );
}

export default App;
