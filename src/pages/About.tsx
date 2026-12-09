import type { FC } from 'react';

export const About: FC = () => {
  return (
    <div className="page-content about-page">
      <div className="about-hero-header">
        <h1>About edu2skill</h1>
        <p className="about-subtitle">
          edu2skill is a skill-focused learning platform built to help students and professionals master modern technologies through structured, practical, and beginner-friendly content.
        </p>
      </div>

      <div className="mission-vision-grid">
        <div className="mv-card">
          <h2>Our Mission</h2>
          <p>
            Our mission is to bridge the gap between academic knowledge and industry requirements by providing hands-on tutorials, real-world projects, and clear conceptual explanations.
          </p>
        </div>
        <div className="mv-card">
          <h2>Our Vision</h2>
          <p>
            We envision edu2skill as a trusted learning hub for web development, computer science, and emerging technologies, accessible to learners worldwide.
          </p>
        </div>
      </div>

      <div className="different-section">
        <h2>What Makes edu2skill Different</h2>
        <div className="diff-pills-row">
          <div className="diff-pill-card">Beginner Friendly</div>
          <div className="diff-pill-card">Industry Focused</div>
          <div className="diff-pill-card">Project Based</div>
          <div className="diff-pill-card">Free Learning</div>
        </div>
      </div>

      <div className="project-founder-card">
        <h2>About the Project</h2>
        <p>
          edu2skill was created as a coursework project for <strong>Advanced Web Development</strong>. The platform combines modern single-page frontend architecture with an embedded, site-grounded AI assistant to help learners instantly answer course and technical questions.
        </p>
        <p className="sub-p">
          This initiative reflects our effort to simplify complex computer science topics, structure step-by-step learning roadmaps, and provide interactive AI support for peer learning.
        </p>
      </div>

      <div className="roadmap-section">
        <h2>Platform Roadmap</h2>
        <div className="roadmap-timeline">
          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>Phase 1 – Tutorials</h3>
              <p>High-quality tutorials covering web development and core CS concepts.</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>Phase 2 – Courses</h3>
              <p>Structured learning paths with exercises and assessments.</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>Phase 3 – Projects & Community</h3>
              <p>Real-world projects, certifications, and learner collaboration.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};