import type { FC } from 'react';
import { GraduationCap, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <GraduationCap size={20} />
            <span>Edu2Skill</span>
          </div>
          <p className="footer-desc">
            Empowering students and tech enthusiasts with practical, project-driven software skills and AI learning.
          </p>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><button type="button" onClick={() => setActiveTab('home')}>Home</button></li>
            <li><button type="button" onClick={() => setActiveTab('tutorials')}>Tutorials</button></li>
            <li><button type="button" onClick={() => setActiveTab('courses')}>Courses</button></li>
            <li><button type="button" onClick={() => setActiveTab('blogs')}>Blog</button></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><button type="button" onClick={() => setActiveTab('about')}>About Us</button></li>
            <li><button type="button" onClick={() => setActiveTab('contact')}>Contact Us</button></li>
          </ul>
        </div>

        <div className="footer-col contact-col">
          <h4>Contact Info</h4>
          <p><Mail size={14} /> chromatic753@gmail.com</p>
          <p><MapPin size={14} /> Gujrat, Pakistan</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Edu2Skill Platform. All rights reserved.</p>
      </div>
    </footer>
  );
};