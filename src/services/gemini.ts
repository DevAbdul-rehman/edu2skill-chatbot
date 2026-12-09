import { COURSES, TUTORIALS, BLOGS } from '../data/siteData';
import type { QuizQuestion } from '../types/quiz';

const apiKey = (
  import.meta.env.VITE_GEMINI_API_KEY_1 ||
  import.meta.env.VITE_GEMINI_API_KEY ||
  ''
).trim();

const GENERIC_ERROR_MESSAGE = "Chatbot is facing some difficulties right now. Please try again later.";

/**
 * Dynamically builds system instructions from live siteData so the chatbot
 * always has full access to active Courses, Environment Tutorials, and Reviews.
 */
function getDynamicSystemInstruction(): string {
  const courseCatalog = COURSES.map((c) => ({
    id: c.id,
    title: c.title,
    category: c.category,
    level: c.level,
    duration: c.duration,
    description: c.description,
    topicExplanation: c.topicExplanation,
  }));

  const tutorialCatalog = TUTORIALS.map((t) => ({
    id: t.id,
    title: t.title,
    category: t.category,
    level: t.level,
    targetEnvironment: t.targetEnvironment,
    description: t.description,
    setupSteps: t.setupSteps,
  }));

  const blogReviews = BLOGS.map((b) => ({
    title: b.title,
    reviewerName: b.reviewerName,
    reviewerRole: b.reviewerRole,
    rating: b.rating,
    excerpt: b.excerpt,
  }));

  return `
You are the official AI Support Assistant for the Edu2Skill Web Platform (https://www.edu2skill.org/).

STRICT RESPONSE RULES:
1. Keep answers direct, accurate, concise, and under 2-3 sentences.
2. Normalize user queries (e.g., handle concatenated terms like "restfulapi" -> "RESTful API", "wsl2" -> "WSL2 & Ubuntu", "cpp" -> "C++").
3. ALWAYS check the active site catalog before answering availability questions. When a course or tutorial matches, name it explicitly and tell the user which navbar tab to open (Courses or Tutorials).
4. Do not introduce outdated or non-existent platform limitations.

LIVE PLATFORM CATALOG:
- COURSES CATALOG (${courseCatalog.length} active courses):
${JSON.stringify(courseCatalog, null, 2)}

- TUTORIALS CATALOG (${tutorialCatalog.length} active setup guides):
${JSON.stringify(tutorialCatalog, null, 2)}

- REVIEWS & BLOGS (${blogReviews.length} active third-party reviews):
${JSON.stringify(blogReviews, null, 2)}
`;
}

const DEFAULT_FALLBACK_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    topic: "React Basics",
    question: "Which hook is used to manage local component state in React?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    correctIndex: 1,
    explanation: "useState declares state variables preserved across component renders."
  },
  {
    id: 2,
    topic: "React Components",
    question: "How do you pass data down from a parent component to a child component in React?",
    options: ["State", "Props", "Refs", "Reducers"],
    correctIndex: 1,
    explanation: "Props (properties) pass data read-only from parent to child components."
  },
  {
    id: 3,
    topic: "HTML Structure",
    question: "Which HTML5 element represents self-contained content, like a blog post?",
    options: ["<section>", "<article>", "<div>", "<header>"],
    correctIndex: 1,
    explanation: "<article> specifies independent, self-contained content."
  },
  {
    id: 4,
    topic: "CSS Styling",
    question: "Which CSS property controls the outer space surrounding an element?",
    options: ["padding", "margin", "border", "gap"],
    correctIndex: 1,
    explanation: "Margin creates space around elements, outside of any defined borders."
  },
  {
    id: 5,
    topic: "JavaScript",
    question: "Which keyword declares a block-scoped variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    correctIndex: 2,
    explanation: "const creates block-scoped variables whose references cannot be reassigned."
  }
];

export async function askEdu2SkillChatbot(
  userQuery: string,
  history: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>
): Promise<string> {
  if (!apiKey) {
    console.warn("Vite environment variable VITE_GEMINI_API_KEY_1 is missing in .env");
    return GENERIC_ERROR_MESSAGE;
  }

  const recentHistory = history.slice(-4).map((msg) => ({
    role: msg.role === 'model' ? 'model' : 'user',
    parts: msg.parts.map((p) => ({ text: p.text })),
  }));

  const formattedContents = [...recentHistory, { role: 'user', parts: [{ text: userQuery }] }];
  const modelsToTry = ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-2.5-flash'];

  for (const model of modelsToTry) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const payload = {
        systemInstruction: { parts: [{ text: getDynamicSystemInstruction() }] },
        contents: formattedContents,
        generationConfig: { temperature: 0.2, maxOutputTokens: 250 },
      };

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (response.ok && data.candidates?.[0]?.content?.parts?.[0]?.text) {
        return data.candidates[0].content.parts[0].text;
      }
    } catch (err: any) {
      console.warn(`Attempt with ${model} failed:`, err);
    }
  }

  return GENERIC_ERROR_MESSAGE;
}

export async function explainSelectedText(selectedText: string): Promise<string> {
  const prompt = `Explain this highlighted text from Edu2Skill in 1 or 2 concise sentences (max 30 words total):\n\n"${selectedText}"`;
  return askEdu2SkillChatbot(prompt, []);
}

export async function analyzeCode(code: string, language: string): Promise<string> {
  const prompt = `Explain what this ${language} snippet does in 2 short bullet points (max 60 words total):\n\`\`\`${language}\n${code}\n\`\`\``;
  return askEdu2SkillChatbot(prompt, []);
}

export async function debugCode(code: string, language: string): Promise<string> {
  const prompt = `Identify errors in this ${language} code and provide corrected code:\n\`\`\`${language}\n${code}\n\`\`\`\nProvide **Bug/Issue**, **Fixed Code**, and **Key Tip** concisely.`;
  return askEdu2SkillChatbot(prompt, []);
}

export async function generateEdu2SkillQuiz(userPrompt: string): Promise<QuizQuestion[]> {
  if (!apiKey) return DEFAULT_FALLBACK_QUIZ;

  const countMatch = userPrompt.match(/(\d+)\s*(question|q)/i);
  const questionCount = countMatch ? Math.min(Math.max(parseInt(countMatch[1], 10), 3), 15) : 5;

  const prompt = `Generate ${questionCount} multiple-choice questions on: "${userPrompt}". Include correctIndex (0-3) and explanation. Return raw JSON array.`;
  const modelsToTry = ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-2.5-flash'];

  for (const model of modelsToTry) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] }),
      });

      const data = await res.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const clean = rawText.replace(/```json|```/gi, '').trim();
        const parsed = JSON.parse(clean);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn(`Quiz generation failed with ${model}:`, e);
    }
  }

  return DEFAULT_FALLBACK_QUIZ;
}
export async function analyzeAndDebugCode(
  code: string,
  modeOrLang: string = 'debug',
  extraContext?: string
): Promise<string> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY_1;
  if (!apiKey) {
    throw new Error('Missing VITE_GEMINI_API_KEY_1 in environment variables.');
  }

  const prompt = `You are an expert code reviewer for Edu2Skill. Task/Language context: ${modeOrLang}. ${
    extraContext ? `Additional context: ${extraContext}.` : ''
  }
Analyze the following code for syntax errors, logic bugs, and best practices. Provide a clear explanation followed by the corrected code block:

\`\`\`
${code}
\`\`\``;

  const models = ['gemini-2.0-flash', 'gemini-1.5-flash'];
  let lastError = 'Failed to analyze code.';

  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 1024 },
          }),
        }
      );

      if (!response.ok) {
        lastError = `API error (${response.status})`;
        continue;
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
  }

  throw new Error(lastError);
}