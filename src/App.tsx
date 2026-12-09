import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { SiteChatbot } from './components/SiteChatbot';
import { Home } from './pages/Home';
import { Tutorials } from './pages/Tutorials';
import { Courses } from './pages/Courses';
import { Blogs } from './pages/Blogs';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import './App.css';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === 'home' && <Home setActiveTab={setActiveTab} />}
        {activeTab === 'tutorials' && <Tutorials />}
        {activeTab === 'courses' && <Courses />}
        {activeTab === 'blog' && <Blogs />}
        {activeTab === 'about' && <About />}
        {activeTab === 'contact' && <Contact />}
      </main>

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} Edu2Skill &mdash; Advanced Web Development Group Project.</p>
      </footer>

      <SiteChatbot />
    </div>
  );
};

export default App;