export interface Tutorial {
  id: string;
  title: string;
  category: string;
  level: string;
  description: string;
  iconType: string;
  targetEnvironment: string;
  setupSteps: string[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  level: string;
  duration: string;
  description: string;
  iconType: string;
  topicExplanation: string;
  codeExample: string;
}

export interface Blog {
  id: string;
  title: string;
  reviewerName: string;
  reviewerRole: string;
  rating: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  reviewContent: string[];
}

export const TUTORIALS: Tutorial[] = [
  {
    id: 'wsl2-ubuntu-setup',
    title: 'WSL2 & Ubuntu Linux Web Dev Environment',
    category: 'Environment Setup',
    level: 'Beginner',
    iconType: 'folder-tree',
    targetEnvironment: 'Windows 11 / Windows 10 + WSL2 Ubuntu',
    description: 'Configure a clean WSL2 Ubuntu terminal environment with Node.js, NVM, and VS Code integration.',
    setupSteps: [
      'Open PowerShell as Administrator and run: wsl --install -d Ubuntu',
      'Restart machine and launch Ubuntu to set up your UNIX username and password.',
      'Install NVM (Node Version Manager): curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash',
      'Install LTS Node.js and npm: nvm install --lts && nvm use --lts',
      'Launch VS Code directly from Ubuntu terminal using: code .'
    ]
  },
  {
    id: 'fedora-gnome-dev',
    title: 'Fedora Linux GNOME Development Workspace',
    category: 'Environment Setup',
    level: 'Intermediate',
    iconType: 'git-user',
    targetEnvironment: 'Fedora Linux (GNOME Desktop)',
    description: 'Install and configure Node.js, Vite, Git, and VS Code on Fedora Linux via DNF package manager.',
    setupSteps: [
      'Update system packages: sudo dnf update -y',
      'Install Node.js, npm, and build tools: sudo dnf install nodejs npm gcc-c++ -y',
      'Import VS Code RPM key: sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc',
      'Add VS Code repository and install via DNF: sudo dnf install code -y',
      'Configure global Git credentials: git config --global user.name "Your Name"'
    ]
  },
  {
    id: 'react-vite-tailwind-env',
    title: 'React 18 + Vite & Tailwind CSS v3 Setup',
    category: 'Frontend Environment',
    level: 'Beginner',
    iconType: 'react-tailwind',
    targetEnvironment: 'Node.js v18+ / Vite / Tailwind CLI',
    description: 'Step-by-step setup to bootstrap a React 18 TypeScript Vite app with PostCSS & Tailwind CSS.',
    setupSteps: [
      'Scaffold React Vite template: npm create vite@latest my-app -- --template react-ts',
      'Navigate into project: cd my-app && npm install',
      'Install Tailwind CSS dependencies: npm install -D tailwindcss postcss autoprefixer',
      'Initialize Tailwind config: npx tailwindcss init -p',
      'Add content paths to tailwind.config.js and include @tailwind directives in src/index.css.'
    ]
  },
  {
    id: 'git-ssh-keys',
    title: 'Git SSH Key & Remote Origin Authentication',
    category: 'Git Setup',
    level: 'Beginner',
    iconType: 'git-push',
    targetEnvironment: 'Git CLI / OpenSSH',
    description: 'Generate secure Ed25519 SSH keypairs and authenticate local terminal sessions with GitHub.',
    setupSteps: [
      'Generate SSH keypair: ssh-keygen -t ed25519 -C "your_email@example.com"',
      'Start SSH agent: eval "$(ssh-agent -s)" && ssh-add ~/.ssh/id_ed25519',
      'Copy public key: cat ~/.ssh/id_ed25519.pub',
      'Add key under GitHub Account Settings -> SSH and GPG Keys.',
      'Test authentication: ssh -T git@github.com'
    ]
  },
  {
    id: 'python-manim-wsl2',
    title: 'Python Virtual Environment & Manim CE Setup',
    category: 'Python & Simulation',
    level: 'Intermediate',
    iconType: 'proteus',
    targetEnvironment: 'Python 3.11+ / venv / FFmpeg',
    description: 'Install FFmpeg, libcairo, and Manim Community Edition inside an isolated Python virtual environment.',
    setupSteps: [
      'Install system dependencies: sudo apt install build-essential python3-dev python3-venv ffmpeg libcairo2-dev',
      'Create project virtual environment: python3 -m venv venv',
      'Activate venv: source venv/bin/activate',
      'Upgrade pip and install Manim: pip install --upgrade pip && pip install manim numpy scipy',
      'Verify installation: manim --version'
    ]
  },
  {
    id: 'cpp-gcc-wsl2',
    title: 'C++ GCC Compiler & GDB Debugger Setup',
    category: 'C++ Environment',
    level: 'Beginner',
    iconType: 'folder-tree',
    targetEnvironment: 'Ubuntu / Fedora / GCC 13+',
    description: 'Install g++, gdb debugger, and CMake build tools for compiling C++ data structures.',
    setupSteps: [
      'Install build-essential package: sudo apt update && sudo apt install build-essential gdb cmake -y',
      'Verify GCC version: g++ --version',
      'Create test main.cpp file with a standard iostream output.',
      'Compile executable with debugging flags: g++ -g -Wall main.cpp -o app',
      'Execute binary: ./app'
    ]
  },
  {
    id: 'node-express-backend',
    title: 'Node.js & Express REST API Server Setup',
    category: 'Backend Environment',
    level: 'Intermediate',
    iconType: 'smtp',
    targetEnvironment: 'Node.js v20+ / Express / Nodemon',
    description: 'Configure an Express REST API backend with CORS, environment variable parsing, and automatic hot-reloading.',
    setupSteps: [
      'Initialize backend directory: mkdir server && cd server && npm init -y',
      'Install core packages: npm install express cors dotenv',
      'Install dev dependencies: npm install -D nodemon ts-node typescript @types/express',
      'Create .env file and define PORT=5000',
      'Add dev script to package.json: "dev": "nodemon src/index.ts"'
    ]
  },
  {
    id: 'docker-desktop-linux',
    title: 'Docker Engine & Container Runtime Setup',
    category: 'DevOps Setup',
    level: 'Advanced',
    iconType: 'pos-cloud',
    targetEnvironment: 'Linux / Docker CLI',
    description: 'Install Docker Engine and Docker Compose to containerize full-stack web applications.',
    setupSteps: [
      'Remove old Docker versions: sudo apt-get remove docker docker-engine docker.io containerd runc',
      'Set up Docker official repository key and apt source list.',
      'Install Docker Engine: sudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin',
      'Add user to docker group to run without sudo: sudo usermod -aG docker $USER',
      'Verify setup: docker run hello-world'
    ]
  },
  {
    id: 'dotnet-avalonia-setup',
    title: '.NET SDK & Desktop App Tooling Setup',
    category: 'C# & .NET Environment',
    level: 'Intermediate',
    iconType: 'subdomain',
    targetEnvironment: '.NET 10.0 / Fedora / VS Code',
    description: 'Install .NET SDK CLI and Avalonia UI templates for cross-platform C# desktop development on Linux.',
    setupSteps: [
      'Install .NET SDK via package manager: sudo dnf install dotnet-sdk-10.0 -y',
      'Verify .NET SDK installation: dotnet --list-sdks',
      'Install Avalonia project templates: dotnet new install Avalonia.Templates',
      'Scaffold desktop application: dotnet new avalonia.app -o MyDesktopApp',
      'Run application: cd MyDesktopApp && dotnet run'
    ]
  }
];

export const COURSES: Course[] = [
  {
    id: 'html-semantics-course',
    title: 'HTML5 Semantic Layouts & ARIA Standards',
    category: 'Web Tech',
    level: 'Beginner',
    duration: '4 Weeks',
    iconType: 'html',
    description: 'Learn semantic tags and accessibility standards with runnable structural code examples.',
    topicExplanation: 'Semantic HTML introduces meaningful elements (<header>, <nav>, <main>, <article>, <footer>) instead of generic <div> blocks. This improves accessibility for screen readers and search engine indexing.',
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Edu2Skill Semantic Layout</title>
</head>
<body>
  <header>
    <h1>Edu2Skill Learning Portal</h1>
    <nav>
      <a href="#courses">Courses</a>
      <a href="#tutorials">Tutorials</a>
    </nav>
  </header>

  <main>
    <article>
      <h2>Semantic HTML Overview</h2>
      <p>Semantic tags define layout structure clearly for accessibility.</p>
    </article>
  </main>
</body>
</html>`
  },
  {
    id: 'css-flex-grid-course',
    title: 'CSS Flexbox & Responsive Layout Engineering',
    category: 'CSS Layouts',
    level: 'Intermediate',
    duration: '5 Weeks',
    iconType: 'css',
    description: 'Master responsive alignment using CSS Flexbox properties with practical code snippets.',
    topicExplanation: 'Flexbox provides a 1-dimensional alignment model for space distribution along main and cross axes. Properties like justify-content and align-items eliminate manual float or positioning hacks.',
    codeExample: `/* Flexbox Centered Card Layout */
.card-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  background-color: #0f172a;
  padding: 24px;
}

.card-item {
  flex: 1;
  background-color: #1e293b;
  color: #f8fafc;
  padding: 16px;
  border-radius: 8px;
}`
  },
  {
    id: 'js-async-course',
    title: 'JavaScript Closures, Promises & Async/Await',
    category: 'JavaScript',
    level: 'Intermediate',
    duration: '6 Weeks',
    iconType: 'js-basics',
    description: 'Understand async event loops, lexical scoping, and API data fetching with code examples.',
    topicExplanation: 'Async/Await builds on JavaScript Promises to make asynchronous code read like synchronous code, using try/catch blocks for error handling during API fetch operations.',
    codeExample: `// Asynchronous API Fetch Example
async function fetchCourseData(courseId) {
  try {
    const response = await fetch(\`https://api.edu2skill.org/courses/\${courseId}\`);
    if (!response.ok) {
      throw new Error(\`HTTP Error: \${response.status}\`);
    }
    const data = await response.json();
    console.log("Course loaded:", data.title);
    return data;
  } catch (error) {
    console.error("Failed to load course:", error.message);
  }
}`
  },
  {
    id: 'react-state-course',
    title: 'React 18 State Management & Custom Hooks',
    category: 'Frontend',
    level: 'Advanced',
    duration: '8 Weeks',
    iconType: 'js-react',
    description: 'Learn component lifecycle, useState, useEffect, and custom hook encapsulation.',
    topicExplanation: 'React Hooks allow functional components to manage local state and side effects. Custom hooks encapsulate reusable business logic across multiple UI components.',
    codeExample: `import React, { useState, useEffect } from 'react';

export const CounterComponent = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  return (
    <div style={{ padding: '20px', background: '#1e293b', color: '#fff' }}>
      <h3>Current Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};`
  },
  {
    id: 'typescript-generics-course',
    title: 'TypeScript Strict Typing, Interfaces & Generics',
    category: 'TypeScript',
    level: 'Intermediate',
    duration: '5 Weeks',
    iconType: 'js-react',
    description: 'Master strict type safety, interfaces, type aliases, and reusable generic functions.',
    topicExplanation: 'Generics allow creating reusable components and functions that work across multiple data types while preserving full compile-time type safety.',
    codeExample: `// Generic ApiResponse Wrapper Interface
interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

interface StudentUser {
  id: number;
  name: string;
}

function wrapResponse<T>(payload: T): ApiResponse<T> {
  return {
    status: 200,
    message: "Success",
    data: payload
  };
}

const userRes = wrapResponse<StudentUser>({ id: 101, name: "Abdul Rehman" });
console.log(userRes.data.name);`
  },
  {
    id: 'cpp-linked-list-course',
    title: 'Data Structures: Linked Lists & Pointers in C++',
    category: 'Computer Science',
    level: 'Advanced',
    duration: '8 Weeks',
    iconType: 'js-dom',
    description: 'Implement dynamic node creation, pointer traversal, and memory management in C++.',
    topicExplanation: 'A Singly Linked List is a linear data structure where elements (nodes) are stored non-contiguously in memory and connected via pointers.',
    codeExample: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

class LinkedList {
public:
    Node* head;
    LinkedList() : head(nullptr) {}

    void insertAtHead(int val) {
        Node* newNode = new Node(val);
        newNode->next = head;
        head = newNode;
    }

    void display() {
        Node* temp = head;
        while (temp != nullptr) {
            cout << temp->data << " -> ";
            temp = temp->next;
        }
        cout << "NULL\\n";
    }
};`
  },
  {
    id: 'python-numpy-scipy-course',
    title: 'Python Vectorization with NumPy & SciPy',
    category: 'Data & Physics',
    level: 'Intermediate',
    duration: '6 Weeks',
    iconType: 'tailwind',
    description: 'Perform high-performance N-dimensional array calculations and differential equations in Python.',
    topicExplanation: 'NumPy arrays execute calculations in compiled C routines, enabling vectorized operations that run orders of magnitude faster than standard Python loops.',
    codeExample: `import numpy as np
from scipy.integrate import solve_ivp

# Define single pendulum differential equations
def pendulum_ode(t, y, g=9.81, L=1.0):
    theta, omega = y
    dydt = [omega, -(g / L) * np.sin(theta)]
    return dydt

# Initial conditions: angle = 45 degrees (rad), angular velocity = 0
y0 = [np.radians(45.0), 0.0]
t_span = (0.0, 10.0)
t_eval = np.linspace(0, 10, 500)

sol = solve_ivp(pendulum_ode, t_span, y0, t_eval=t_eval)
print(f"Calculated {len(sol.t)} trajectory time steps successfully.")`
  },
  {
    id: 'express-rag-gemini-course',
    title: 'RESTful API & Gemini AI Integration in Node.js',
    category: 'AI & Web',
    level: 'Advanced',
    duration: '6 Weeks',
    iconType: 'js-basics',
    description: 'Integrate Google Gen AI REST API into Express endpoints for RAG chatbots and code analysis.',
    topicExplanation: 'Retrieval-Augmented Generation (RAG) feeds structured platform context into LLM system prompts to prevent hallucinations and provide exact answers.',
    codeExample: `import express from 'express';
import fetch from 'node-fetch';

const app = express();
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  const { prompt } = req.body;
  const apiKey = process.env.VITE_GEMINI_API_KEY_1;

  try {
    const response = await fetch(\`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=\${apiKey}\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await response.json();
    res.json({ reply: data.candidates[0].content.parts[0].text });
  } catch (err) {
    res.status(500).json({ error: "Failed to connect to Gemini API" });
  }
});`
  },
  {
    id: 'sql-relational-db-course',
    title: 'Relational Database Queries & Dynamic SQL Joins',
    category: 'Databases',
    level: 'Beginner',
    duration: '4 Weeks',
    iconType: 'html',
    description: 'Master relational schema designs, table joins, index optimizations, and parameter queries.',
    topicExplanation: 'Relational Databases structure data into key-linked tables. INNER, LEFT, and RIGHT JOIN clauses query records across related entities.',
    codeExample: `-- Get all enrolled students and their course titles
SELECT 
    students.student_id,
    students.first_name,
    courses.course_title,
    enrollments.enrollment_date
FROM enrollments
INNER JOIN students ON enrollments.student_id = students.student_id
INNER JOIN courses ON enrollments.course_id = courses.course_id
WHERE courses.category = 'Web Tech'
ORDER BY enrollments.enrollment_date DESC;`
  }
];

export const BLOGS: Blog[] = [
  {
    id: 'review-saadan-ahmad',
    title: 'How Edu2Skill Transformed Our University Project Workload',
    reviewerName: 'Saadan Ahmad',
    reviewerRole: 'BS Computer Science Senior',
    rating: '★ 5.0 Review',
    excerpt: 'An inside look at how Edu2Skill guided step-by-step Linux environment setups and network lab preparations.',
    category: 'Student Review',
    date: 'Dec 01, 2026',
    readTime: '4 min read',
    reviewContent: [
      'As a university student preparing network lab assignments and web development coursework, finding straightforward environment setup guides used to take hours of searching forum threads.',
      'Edu2Skill streamlined everything: the WSL2 Ubuntu and Fedora Linux setup tutorials gave exact terminal commands without fluff.',
      'The site-integrated AI chatbot allowed our team to generate practice quizzes and export study plans directly to .docx files.'
    ]
  },
  {
    id: 'review-tech-digest',
    title: 'Platform Spotlight: Edu2Skill AI-Powered Web Learning Portal',
    reviewerName: 'Faisal Hashmi',
    reviewerRole: 'Web Tech Analyst & Peer Reviewer',
    rating: '★ 4.9 Platform Review',
    excerpt: 'A third-person review of Edu2Skill’s grounded Gemini RAG chatbot, code explainer, and course layout.',
    category: 'Third-Person Review',
    date: 'Nov 20, 2026',
    readTime: '6 min read',
    reviewContent: [
      'Edu2Skill stands out among independent learning portals by combining structured roadmaps with an embedded AI Code Explainer.',
      'Instead of forcing learners to jump between separate IDE windows and support chats, the floating chatbot widget allows inline code debugging and quick text selection explanations.',
      'The distinct split between Environment Setup Tutorials and Topic-based Courses makes finding setup commands fast and intuitive.'
    ]
  },
  {
    id: 'review-hamoo',
    title: 'An Unfiltered Look at Edu2Skill Developer Ecosystem',
    reviewerName: 'Hamoo',
    reviewerRole: 'Independent Tech Reviewer & Lead Engineer',
    rating: '★ 5.0 Review',
    excerpt: 'Evaluating Edu2Skill’s step-by-step terminal guides, clean React layout, and grounded AI assistant.',
    category: 'Tech Reviewer',
    date: 'Dec 02, 2026',
    readTime: '5 min read',
    reviewContent: [
      'From an engineering perspective, Edu2Skill addresses a critical gap in developer education: bridging environment installation with actionable code examples.',
      'The setup guides for WSL2, Fedora GNOME, and Docker eliminate standard setup friction so developers can focus purely on coding.',
      'The embedded chatbot assistant is clean, lightweight, and responds with pinpoint precision without cluttering the screen.'
    ]
  },
  {
    id: 'review-genie',
    title: 'Why Edu2Skill Is the Premier Companion for Web Dev Students',
    reviewerName: 'Genie',
    reviewerRole: 'UI/UX & Code Quality Specialist',
    rating: '★ 4.9 Review',
    excerpt: 'A comprehensive review of Edu2Skill’s modular layout, interactive quiz exporter, and dual AI code analyzer.',
    category: 'Code Quality Inspector',
    date: 'Dec 02, 2026',
    readTime: '5 min read',
    reviewContent: [
      'Edu2Skill delivers an exceptionally crisp user interface with dark and light mode toggle, balanced typography, and dark-themed code blocks.',
      'The dual Analyze vs Debug AI tools inside the chatbot widget provide real value for debugging HTML, CSS, and JavaScript snippets.',
      'Being able to export custom quizzes and chat history directly into Word (.docx) documents makes it an invaluable study tool for university coursework.'
    ]
  }
];

export const siteData = {
  courses: COURSES,
  blogs: BLOGS,
  tutorials: TUTORIALS,
};

export default siteData;