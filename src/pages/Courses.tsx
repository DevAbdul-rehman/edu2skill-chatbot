import { useState, type FC } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Code2, Clock } from 'lucide-react';
import { COURSES, type Course } from '../data/siteData';

export const Courses: FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  if (selectedCourse) {
    return (
      <div className="page-content course-detail-page">
        <button
          type="button"
          className="back-tutorials-btn"
          onClick={() => setSelectedCourse(null)}
        >
          <ArrowLeft size={16} /> Back to All Courses
        </button>

        <div className="tutorial-detail-card">
          <div className="detail-header-badge">
            <span className="category-pill">{selectedCourse.category}</span>
            <span className={`level-badge ${selectedCourse.level.toLowerCase()}`}>
              {selectedCourse.level}
            </span>
          </div>

          <h1>{selectedCourse.title}</h1>
          <p className="detail-description">{selectedCourse.description}</p>

          <div className="course-meta-row">
            <span><Clock size={16} /> {selectedCourse.duration}</span>
            <span><BookOpen size={16} /> Topic Explanation & Code Example</span>
          </div>

          <div className="topic-explanation-box">
            <h2>Topic Overview</h2>
            <p>{selectedCourse.topicExplanation}</p>
          </div>

          <div className="code-example-box">
            <h2><Code2 size={18} /> Code Example</h2>
            <pre className="formatted-code-block">
              <code>{selectedCourse.codeExample}</code>
            </pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content courses-page">
      <div className="courses-hero-header">
        <h1>Courses</h1>
        <p className="hero-description">
          Detailed topic breakdowns paired with practical code examples to build core software engineering knowledge.
        </p>
      </div>

      <div className="courses-grid">
        {COURSES.map((course) => (
          <div
            key={course.id}
            className="edu-course-card clickable"
            onClick={() => setSelectedCourse(course)}
          >
            <div className="course-icon-header">
              <Code2 size={36} className="brand-accent" />
            </div>
            <div className="card-body">
              <h3>{course.title}</h3>
              <p>{course.description}</p>
            </div>
            <div className="card-footer-badge">
              <span className={`level-badge ${course.level.toLowerCase()}`}>
                {course.level}
              </span>
              <span className="view-guide-link">
                View Topic & Code <ArrowRight size={13} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;