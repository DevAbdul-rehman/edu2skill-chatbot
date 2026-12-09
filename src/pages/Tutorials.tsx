import { useState, type FC } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Terminal, Cpu } from 'lucide-react';
import { TUTORIALS, type Tutorial } from '../data/siteData';

export const Tutorials: FC = () => {
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);

  if (selectedTutorial) {
    return (
      <div className="page-content tutorial-detail-page">
        <button
          type="button"
          className="back-tutorials-btn"
          onClick={() => setSelectedTutorial(null)}
        >
          <ArrowLeft size={16} /> Back to All Tutorials
        </button>

        <div className="tutorial-detail-card">
          <div className="detail-header-badge">
            <span className="category-pill">{selectedTutorial.category}</span>
            <span className={`level-badge ${selectedTutorial.level.toLowerCase()}`}>
              {selectedTutorial.level}
            </span>
          </div>

          <h1>{selectedTutorial.title}</h1>
          <p className="detail-description">{selectedTutorial.description}</p>

          <div className="env-target-box">
            <Terminal size={18} />
            <span><strong>Target Environment:</strong> {selectedTutorial.targetEnvironment}</span>
          </div>

          <div className="tutorial-steps-container">
            <h2>Environment Setup Steps</h2>
            <ol className="tutorial-steps-list">
              {selectedTutorial.setupSteps.map((step, idx) => (
                <li key={idx} className="step-item">
                  <div className="step-number">{idx + 1}</div>
                  <div className="step-content">
                    <p>{step}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="tutorial-footer-box">
            <CheckCircle2 size={20} color="#0f766e" />
            <span>Environment configured! Run your commands in terminal or use our AI Chatbot if you hit package manager errors.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content tutorials-page">
      <div className="tutorials-hero-header">
        <h1>Environment Setup Tutorials</h1>
        <p className="hero-description">
          Step-by-step guides for installing compilers, terminal environments, package managers, and developer software across Windows, Linux, and Cloud instances.
        </p>
      </div>

      <div className="tutorials-grid">
        {TUTORIALS.map((tut) => (
          <div
            key={tut.id}
            className="edu-tutorial-card clickable"
            onClick={() => setSelectedTutorial(tut)}
          >
            <div className="diagram-header">
              <Cpu size={32} />
            </div>
            <div className="card-body">
              <h3>{tut.title}</h3>
              <p>{tut.description}</p>
            </div>
            <div className="card-footer-badge">
              <span className={`level-badge ${tut.level.toLowerCase()}`}>
                {tut.level}
              </span>
              <span className="view-guide-link">
                Setup Steps <ArrowRight size={13} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};