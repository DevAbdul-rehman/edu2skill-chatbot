import React, { useState } from 'react';
import { ArrowLeft, Calendar, UserCheck, Star, ArrowRight } from 'lucide-react';
import { siteData, type Blog } from '../data/siteData';

export const Blogs: React.FC = () => {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  if (selectedBlog) {
    return (
      <div className="page-content blog-detail-page">
        <button
          type="button"
          className="back-tutorials-btn"
          onClick={() => setSelectedBlog(null)}
        >
          <ArrowLeft size={16} /> Back to All Reviews & Articles
        </button>

        <div className="tutorial-detail-card">
          <div className="detail-header-badge">
            <span className="category-pill">{selectedBlog.category}</span>
            <span className="rating-pill">{selectedBlog.rating}</span>
          </div>

          <h1>{selectedBlog.title}</h1>

          <div className="blog-reviewer-bar">
            <UserCheck size={18} className="brand-accent" />
            <div>
              <strong>{selectedBlog.reviewerName}</strong>
              <div className="reviewer-role">{selectedBlog.reviewerRole} • {selectedBlog.date}</div>
            </div>
          </div>

          <div className="review-paragraphs">
            {selectedBlog.reviewContent.map((paragraph, idx) => (
              <p key={idx} className="review-p">{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-page">
      <div className="page-header">
        <h2>Edu2Skill Reviews & Third-Party Articles</h2>
        <p>Read what students, lab coordinators, and tech reviewers write about the Edu2Skill platform.</p>
      </div>

      <div className="blog-grid">
        {siteData.blogs.map((post) => (
          <article
            key={post.id}
            className="blog-card clickable"
            onClick={() => setSelectedBlog(post)}
          >
            <div className="card-top">
              <span className="blog-category">{post.category}</span>
              <span className="review-star-tag"><Star size={12} /> {post.rating}</span>
            </div>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <div className="blog-meta">
              <span>By {post.reviewerName}</span> &bull; <span>{post.date}</span>
              <span className="view-guide-link" style={{ marginLeft: 'auto' }}>
                Read Review <ArrowRight size={13} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blogs;