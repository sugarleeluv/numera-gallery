import React, { useState, useMemo } from 'react';
import appsData from './data/apps.json';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AppGallerySection from './components/AppGallerySection.jsx';
import DocumentationAboutSections from './components/DocumentationAboutSections.jsx';
import Footer from './components/Footer.jsx';
import AppDocModal from './components/AppDocModal.jsx';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPlatform, setSelectedPlatform] = useState('All Platforms');
  const [activeApp, setActiveApp] = useState(null);

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return appsData.filter((app) => {
      const matchesCategory =
        selectedCategory === 'All' || app.category === selectedCategory;
      const matchesPlatform =
        selectedPlatform === 'All Platforms' || app.platform === selectedPlatform;

      if (!matchesCategory || !matchesPlatform) return false;
      if (!query) return true;

      const searchableText = [
        app.name,
        app.tagline || '',
        app.category,
        app.platform,
        app.shortDescription,
        app.overview,
        app.useCase,
        app.coreFormula || '',
        ...(app.keyFeatures || []),
        ...(app.keywords || []),
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [searchQuery, selectedCategory, selectedPlatform]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedPlatform('All Platforms');
  };

  const scrollToGallery = () => {
    const el = document.getElementById('gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedPlatform('All Platforms');
    scrollToGallery();
  };

  const handleQuickPlatformSelect = (platform) => {
    setSelectedPlatform(platform);
    setSelectedCategory('All');
    scrollToGallery();
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-black font-geist text-white">
      <Navbar />

      <main>
        <HeroSection />

        <AppGallerySection
          apps={filteredApps}
          allApps={appsData}
          totalCount={appsData.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedPlatform={selectedPlatform}
          onPlatformChange={setSelectedPlatform}
          onSelectApp={setActiveApp}
          onResetFilters={handleResetFilters}
        />

        <DocumentationAboutSections onSelectPlatform={handleQuickPlatformSelect} />
      </main>

      <Footer onSelectCategory={handleQuickCategorySelect} />

      <AppDocModal app={activeApp} onClose={() => setActiveApp(null)} />
    </div>
  );
}
