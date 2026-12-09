import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  if (!content) return null;

  // Split code blocks (```lang ... ```)
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="markdown-render-body">
      {parts.map((part, index) => {
        if (part.startsWith('```')) {
          const firstLineEnd = part.indexOf('\n');
          const code = firstLineEnd !== -1 ? part.substring(firstLineEnd + 1, part.length - 3) : part.slice(3, -3);
          return (
            <pre key={index} className="formatted-code-block">
              <code>{code.trim()}</code>
            </pre>
          );
        }

        const lines = part.split('\n');
        return (
          <span key={index}>
            {lines.map((line, lIdx) => (
              <React.Fragment key="{lIdx}">
                {renderFormattedLine(line)}
                {lIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </span>
        );
      })}
    </div>
  );
};

function renderFormattedLine(text: string) {
  const segments = text.split(/(\*\*[\s\S]*?\*\*|`[^`]+`)/g);

  return segments.map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**')) {
      return <strong key={i} className="chat-bold-text">{seg.slice(2, -2)}</strong>;
    }
    if (seg.startsWith('`') && seg.endsWith('`')) {
      return <code key={i} className="chat-inline-code">{seg.slice(1, -1)}</code>;
    }
    return seg;
  });
}