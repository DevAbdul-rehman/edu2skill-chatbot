import React from 'react';
import { ArrowRight, BookOpen, Users, Cpu, Award } from 'lucide-react';
import { COURSES } from '../data/siteData';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  return (
    <div className="page-content home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <span className="hero-badge">AI-POWERED COMPUTER SCIENCE PORTAL</span>
          <h1>Master Software Engineering & AI Tools</h1>
          <p>
            Structured courses, step-by-step terminal environment tutorials, and an embedded AI Code Assistant designed to accelerate your learning.
          </p>
          <div className="hero-buttons">
            <button type="button" className="btn-hero-primary" onClick={() => setActiveTab('courses')}>
              Explore Courses <ArrowRight size={16} />
            </button>
            <button type="button" className="btn-hero-secondary" onClick={() => setActiveTab('tutorials')}>
              Setup Tutorials
            </button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-card">
          <BookOpen size={28} />
          <div>
            <h3>9+</h3>
            <p>Interactive Courses</p>
          </div>
        </div>
        <div className="stat-card">
          <Cpu size={28} />
          <div>
            <h3>9+</h3>
            <p>Setup Tutorials</p>
          </div>
        </div>
        <div className="stat-card">
          <Users size={28} />
          <div>
            <h3>100%</h3>
            <p>Student Reviews</p>
          </div>
        </div>
        <div className="stat-card">
          <Award size={28} />
          <div>
            <h3>AI RAG</h3>
            <p>Integrated Debugger</p>
          </div>
        </div>
      </div>

      {/* Popular Training Programs */}
      <section className="featured-courses">
        <div className="section-header">
          <h2>Popular Training Programs</h2>
          <button type="button" className="link-btn" onClick={() => setActiveTab('courses')}>
            View all courses <ArrowRight size={14} />
          </button>
        </div>

        <div className="cards-grid">
          {COURSES.slice(0, 3).map((course) => (
            <div key={course.id} className="course-card clickable" onClick={() => setActiveTab('courses')}>
              <div className="card-top">
                <span className={`level-pill ${course.level.toLowerCase()}`}>{course.level}</span>
                <span className="course-category">{course.category}</span>
              </div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="card-footer">
                <span className="course-duration">{course.duration}</span>
                <button type="button" className="btn-card">Enroll Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};