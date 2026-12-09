import React, { useState } from 'react';
import { X, Send, Bot, HelpCircle, Loader2, Sparkles, Highlighter, BookOpen, RotateCcw, Code2, ArrowLeft, Download, Bug, Search } from 'lucide-react';
import { askEdu2SkillChatbot, generateEdu2SkillQuiz, explainSelectedText, analyzeCode, debugCode } from '../services/gemini';
import { InteractiveQuiz } from './InteractiveQuiz';
import { MarkdownRenderer } from './MarkdownRenderer';
import { exportQuizToDocx } from '../services/exportDocx';
import type { QuizQuestion, WeakTopicAnalysis } from '../types/quiz';

const INITIAL_MESSAGES: Array<{ role: 'user' | 'model'; text: string }> = [
  { role: 'model', text: 'Hello! 👋 Welcome to Edu2Skill. Ask a question, test your code, or take a quick quiz!' }
];

const SAMPLE_CODE = `<button onclick="alert('Hello')">Click Me</button>`;

export const SiteChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'model'; text: string }>>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeQuizQuestions, setActiveQuizQuestions] = useState<QuizQuestion[] | null>(null);
  const [quizTopic, setQuizTopic] = useState('Web Development');

  const [showCodeExplainer, setShowCodeExplainer] = useState(false);
  const [codeSnippet, setCodeSnippet] = useState(SAMPLE_CODE);
  const [codeLanguage, setCodeLanguage] = useState<'html' | 'javascript'>('html');

  const handleResetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setActiveQuizQuestions(null);
    setShowCodeExplainer(false);
    setInput('');
    setIsLoading(false);
  };

  const handleExportChatHistory = () => {
    let chatMarkdown = `# Edu2Skill Chat Conversation Log\n\n`;
    chatMarkdown += `**Export Date:** ${new Date().toLocaleString()}\n\n---\n\n`;

    messages.forEach((m, idx) => {
      const sender = m.role === 'user' ? 'User' : 'Edu2Skill Assistant';
      chatMarkdown += `### ${idx + 1}. ${sender}\n${m.text}\n\n---\n\n`;
    });

    exportQuizToDocx(chatMarkdown, 'Chat_History');
  };

  const handleStartQuiz = async (promptQuery = 'Web Development') => {
    setIsLoading(true);
    setShowCodeExplainer(false);
    setQuizTopic(promptQuery.replace(/quiz|generate|me|a|test/gi, '').trim() || 'Web Development');
    try {
      const questions = await generateEdu2SkillQuiz(promptQuery);
      setActiveQuizQuestions(questions);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: `Quiz Generation Error: ${err?.message || 'Failed to build quiz.'}` }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    if (!textToSend) setInput('');

    const lowerQuery = query.toLowerCase();
    const isQuizIntent = /q[u]+i[z]+|quiz|test|exam|assessment|generate.*question/.test(lowerQuery);

    if (isQuizIntent) {
      setMessages((prev) => [...prev, { role: 'user', text: query }]);
      await handleStartQuiz(query);
      return;
    }

    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setIsLoading(true);

    try {
      const history = messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] }));
      const reply = await askEdu2SkillChatbot(query, history);
      setMessages((prev) => [...prev, { role: 'model', text: reply }]);
    } catch (err: any) {
      setMessages((prev) => [...prev, { role: 'model', text: `Error: ${err?.message || 'Request failed.'}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplainSelection = async () => {
    const selectedText = window.getSelection()?.toString().trim();
    if (!selectedText) {
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: '💡 Highlight text on the webpage with your mouse, then click "Explain Selection"!' }
      ]);
      return;
    }

    setMessages((prev) => [...prev, { role: 'user', text: `Explain highlighted text: "${selectedText}"` }]);
    setIsLoading(true);

    try {
      const explanation = await explainSelectedText(selectedText);
      setMessages((prev) => [...prev, { role: 'model', text: explanation }]);
    } catch (err: any) {
      setMessages((prev) => [...prev, { role: 'model', text: `Explanation Error: ${err?.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRunCodeAction = async (mode: 'analyze' | 'debug') => {
    if (!codeSnippet.trim() || isLoading) return;
    setIsLoading(true);

    const actionText = mode === 'analyze' ? 'Analyze Code' : 'Debug Code';
    setMessages((prev) => [...prev, { role: 'user', text: `${actionText}:\n\`\`\`${codeLanguage}\n${codeSnippet}\n\`\`\`` }]);
    setShowCodeExplainer(false);

    try {
      const result = mode === 'analyze' 
        ? await analyzeCode(codeSnippet, codeLanguage)
        : await debugCode(codeSnippet, codeLanguage);
      setMessages((prev) => [...prev, { role: 'model', text: result }]);
    } catch (err: any) {
      setMessages((prev) => [...prev, { role: 'model', text: `Error: ${err?.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemediation = (weakTopics: WeakTopicAnalysis[]) => {
    setActiveQuizQuestions(null);
    const missedStr = weakTopics.map((w) => `${w.topic} (${w.missedQuestions.length} missed)`).join(', ');
    handleSendMessage(`I completed the quiz on ${quizTopic} and need a study plan for: ${missedStr}`);
  };

  return (
    <div className="site-chatbot-wrapper">
      {!isOpen && (
        <button type="button" className="chatbot-trigger-btn" onClick={() => setIsOpen(true)}>
          <Bot size={20} />
          <span>Ask Edu2Skill</span>
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-title">
              <Bot size={22} className="text-teal" />
              <div>
                <strong>Edu2Skill Assistant</strong>
                <span className="online-badge">• Site & Code Support</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <button
                type="button"
                className="chatbot-close-btn"
                title="Export Chat to .docx"
                onClick={handleExportChatHistory}
              >
                <Download size={15} />
              </button>
              <button
                type="button"
                className="chatbot-close-btn"
                title="Reset Chat"
                onClick={handleResetChat}
              >
                <RotateCcw size={15} />
              </button>
              {!activeQuizQuestions && (
                <button
                  type="button"
                  className="chatbot-close-btn"
                  title="Take Quick Quiz"
                  onClick={() => handleStartQuiz('Web Development')}
                >
                  <HelpCircle size={17} />
                </button>
              )}
              <button
                type="button"
                className="chatbot-close-btn"
                onClick={() => setIsOpen(false)}
                title="Close Chatbot"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          {activeQuizQuestions ? (
            <InteractiveQuiz
              questions={activeQuizQuestions}
              topicName={quizTopic}
              onExit={() => setActiveQuizQuestions(null)}
              onRequestRemediation={handleRemediation}
            />
          ) : showCodeExplainer ? (
            /* Code Explainer View with Separate Analyze & Debug Buttons */
            <div className="chatbot-code-explainer-view">
              <div className="explainer-mode-header">
                <button
                  type="button"
                  className="explainer-back-btn"
                  onClick={() => setShowCodeExplainer(false)}
                >
                  <ArrowLeft size={14} /> Back to Chat
                </button>
                <select
                  className="explainer-select"
                  value={codeLanguage}
                  onChange={(e) => setCodeLanguage(e.target.value as 'html' | 'javascript')}
                >
                  <option value="html">HTML & CSS</option>
                  <option value="javascript">JavaScript</option>
                </select>
              </div>

              <textarea
                className="explainer-textarea"
                placeholder="Paste code snippet here..."
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                rows={6}
              />

              <div className="explainer-actions-dual">
                <div className="action-button-group">
                  <button
                    type="button"
                    className="explainer-btn analyze"
                    onClick={() => handleRunCodeAction('analyze')}
                    disabled={!codeSnippet.trim() || isLoading}
                  >
                    <Search size={14} />
                    <span>Analyze Code</span>
                  </button>
                  <p className="btn-subtext">Explains code logic, flow & purpose.</p>
                </div>

                <div className="action-button-group">
                  <button
                    type="button"
                    className="explainer-btn debug"
                    onClick={() => handleRunCodeAction('debug')}
                    disabled={!codeSnippet.trim() || isLoading}
                  >
                    <Bug size={14} />
                    <span>Debug Code</span>
                  </button>
                  <p className="btn-subtext">Finds syntax/logic bugs & gives fixes.</p>
                </div>
              </div>
            </div>
          ) : (
            /* Chat View */
            <>
              <div className="chatbot-messages">
                {messages.map((m, idx) => (
                  <div key={idx} className={`chat-bubble-row ${m.role === 'user' ? 'user' : 'bot'}`}>
                    <div className="chat-avatar">{m.role === 'user' ? 'U' : <Bot size={16} />}</div>
                    <div className="chat-bubble">
                      <MarkdownRenderer content={m.text} />
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="chat-bubble-row bot">
                    <div className="chat-avatar"><Bot size={16} /></div>
                    <div className="chat-bubble thinking">
                      <Loader2 size={14} className="spinner" /> Thinking...
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Action Chips */}
              <div className="quick-snippets-row">
                <button
                  type="button"
                  className="snippet-chip highlight"
                  onClick={() => setShowCodeExplainer(true)}
                >
                  <Code2 size={12} />
                  <span>Code Tool</span>
                </button>
                <button type="button" className="snippet-chip" onClick={handleExplainSelection}>
                  <Highlighter size={12} />
                  <span>Explain Selection</span>
                </button>
                <button
                  type="button"
                  className="snippet-chip"
                  onClick={() => handleSendMessage('Take a 5 question React quiz')}
                >
                  <Sparkles size={12} />
                  <span>React Quiz</span>
                </button>
                <button
                  type="button"
                  className="snippet-chip"
                  onClick={() => handleSendMessage('List all courses available')}
                >
                  <BookOpen size={12} />
                  <span>Courses</span>
                </button>
              </div>

              <form
                className="chatbot-input-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
              >
                <input
                  type="text"
                  placeholder="Ask a question or type 'quiz me'..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" disabled={!input.trim() || isLoading}>
                  <Send size={16} />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
};