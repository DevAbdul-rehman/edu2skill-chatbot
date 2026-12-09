import React, { useState, useEffect } from 'react';
import { Trophy, BookOpen, CheckCircle, RotateCcw, Award, Flame, BarChart2 } from 'lucide-react';

interface ProgressData {
  completedTutorials: string[];
  enrolledCourses: string[];
  quizScores: Array<{ topic: string; score: number; total: number; date: string }>;
}

export const StudentDashboard: React.FC<{ onNavigateToQuiz: () => void }> = ({ onNavigateToQuiz }) => {
  const [progress, setProgress] = useState<ProgressData>({
    completedTutorials: ['HTML5 Fundamentals', 'CSS Grid & Flexbox'],
    enrolledCourses: ['JavaScript Basics', 'React Starter'],
    quizScores: [
      { topic: 'Web Development', score: 4, total: 5, date: 'Today' }
    ]
  });

  useEffect(() => {
    const saved = localStorage.getItem('edu2skill_user_progress');
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch (e) {
        console.warn("Failed to load progress from localStorage", e);
      }
    }
  }, []);

  const handleResetProgress = () => {
    const emptyProgress = { completedTutorials: [], enrolledCourses: [], quizScores: [] };
    setProgress(emptyProgress);
    localStorage.removeItem('edu2skill_user_progress');
  };

  const totalQuizzes = progress.quizScores.length;
  const avgQuizScore = totalQuizzes > 0
    ? Math.round(
        (progress.quizScores.reduce((acc, curr) => acc + (curr.score / curr.total), 0) / totalQuizzes) * 100
      )
    : 0;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h2>Student Learning Dashboard</h2>
          <p>Track your course progress, completed assessments, and skill badges.</p>
        </div>
        <button type="button" className="reset-progress-btn" onClick={handleResetProgress}>
          <RotateCcw size={14} /> Reset Data
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon teal"><BookOpen size={20} /></div>
          <div className="stat-info">
            <span className="stat-value">{progress.completedTutorials.length}</span>
            <span className="stat-label">Tutorials Completed</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><Trophy size={20} /></div>
          <div className="stat-info">
            <span className="stat-value">{progress.enrolledCourses.length}</span>
            <span className="stat-label">Active Courses</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon amber"><Award size={20} /></div>
          <div className="stat-info">
            <span className="stat-value">{avgQuizScore}%</span>
            <span className="stat-label">Average Quiz Score</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple"><Flame size={20} /></div>
          <div className="stat-info">
            <span className="stat-value">{totalQuizzes}</span>
            <span className="stat-label">Quizzes Completed</span>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="dashboard-panel">
          <h3><CheckCircle size={18} /> Completed Topics</h3>
          <ul className="dashboard-list">
            {progress.completedTutorials.map((item, idx) => (
              <li key={idx}>
                <span>{item}</span>
                <span className="badge-tag">Passed</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="dashboard-panel">
          <h3><BarChart2 size={18} /> Recent Quiz Performance</h3>
          {progress.quizScores.length > 0 ? (
            <ul className="dashboard-list">
              {progress.quizScores.map((q, idx) => (
                <li key={idx}>
                  <div>
                    <strong>{q.topic}</strong>
                    <div className="quiz-date">{q.date}</div>
                  </div>
                  <span className="score-pill">{q.score} / {q.total}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <p>No quizzes taken yet.</p>
              <button type="button" className="take-quiz-action-btn" onClick={onNavigateToQuiz}>
                Take Quiz Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};