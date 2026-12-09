import React, { useState } from 'react';
import { Play, Bug, Loader2, Sparkles, Code2, Monitor, RefreshCw } from 'lucide-react';
import { analyzeAndDebugCode } from '../services/gemini';

const SAMPLE_SNIPPETS = {
  html_css: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; background: #0f172a; color: #fff; text-align: center; padding: 2rem; }
    .btn { background: #0f766e; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }
    .btn:hover { background: #0d9488; }
  </style>
</head>
<body>
  <h1>Edu2Skill Live Playground</h1>
  <p>Edit HTML & CSS in real-time!</p>
  <button class="btn" onclick="alert('Hello from Edu2Skill!')">Click Me</button>
</body>
</html>`,
  buggy_js: `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price;
  }
  return total;
}

const cart = [{ price: 10 }, { price: 25 }, { price: 15 }];
console.log(calculateTotal(cart));`
};

export const CodePlayground: React.FC = () => {
  const [code, setCode] = useState(SAMPLE_SNIPPETS.html_css);
  const [language, setLanguage] = useState<'html' | 'javascript'>('html');
  const [activeTab, setActiveTab] = useState<'preview' | 'analysis'>('preview');
  const [renderedCode, setRenderedCode] = useState(SAMPLE_SNIPPETS.html_css);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRunCode = () => {
    setRenderedCode(code);
    setActiveTab('preview');
  };

  const handleDebugCode = async () => {
    setIsAnalyzing(true);
    setActiveTab('analysis');
    try {
      const result = await analyzeAndDebugCode(code, language);
      setAiAnalysis(result);
    } catch (err: any) {
      setAiAnalysis(`Failed to analyze code: ${err?.message || 'Unknown error'}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="playground-page">
      <div className="playground-header">
        <div>
          <h2>AI Code Explainer & Playground</h2>
          <p>Write, run, and debug your web code with instant Gemini AI analysis.</p>
        </div>
        <div className="playground-actions">
          <select
            value={language}
            onChange={(e) => {
              const lang = e.target.value as 'html' | 'javascript';
              setLanguage(lang);
              setCode(lang === 'html' ? SAMPLE_SNIPPETS.html_css : SAMPLE_SNIPPETS.buggy_js);
            }}
            className="playground-select"
          >
            <option value="html">HTML & CSS</option>
            <option value="javascript">JavaScript</option>
          </select>
          <button type="button" className="playground-btn run" onClick={handleRunCode}>
            <Play size={14} /> Run Code
          </button>
          <button type="button" className="playground-btn debug" onClick={handleDebugCode} disabled={isAnalyzing}>
            {isAnalyzing ? <Loader2 size={14} className="spinner" /> : <Bug size={14} />}
            <span>Debug & Explain</span>
          </button>
        </div>
      </div>

      <div className="playground-workspace">
        <div className="editor-panel">
          <div className="panel-title">
            <Code2 size={16} /> Code Editor ({language.toUpperCase()})
          </div>
          <textarea
            className="code-textarea"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Type or paste code here..."
            spellCheck={false}
          />
        </div>

        <div className="output-panel">
          <div className="panel-tabs">
            <button
              type="button"
              className={`panel-tab ${activeTab === 'preview' ? 'active' : ''}`}
              onClick={() => setActiveTab('preview')}
            >
              <Monitor size={14} /> Live Preview
            </button>
            <button
              type="button"
              className={`panel-tab ${activeTab === 'analysis' ? 'active' : ''}`}
              onClick={() => setActiveTab('analysis')}
            >
              <Sparkles size={14} /> AI Debugger
            </button>
          </div>

          <div className="panel-body">
            {activeTab === 'preview' ? (
              language === 'html' ? (
                <iframe
                  title="Playground Live Output"
                  srcDoc={renderedCode}
                  className="preview-iframe"
                  sandbox="allow-scripts"
                />
              ) : (
                <div className="console-preview">
                  <div className="console-header">Console Output Preview</div>
                  <pre className="console-body">
                    Press "Debug & Explain" to run AI static analysis and logic checks on JavaScript functions.
                  </pre>
                </div>
              )
            ) : (
              <div className="analysis-box">
                {isAnalyzing ? (
                  <div className="analysis-loading">
                    <Loader2 size={24} className="spinner" />
                    <span>Analyzing syntax, state management, and edge cases...</span>
                  </div>
                ) : aiAnalysis ? (
                  <div className="analysis-content">
                    <div className="analysis-badge"><Sparkles size={14} /> Gemini Analysis</div>
                    <pre className="analysis-text">{aiAnalysis}</pre>
                  </div>
                ) : (
                  <div className="analysis-placeholder">
                    Click "Debug & Explain" to generate real-time AI feedback on your code.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};