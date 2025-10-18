
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const CodeBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <pre className="bg-gray-800 text-white p-4 rounded-lg my-4 overflow-x-auto">
        <code className="font-mono text-sm">{children}</code>
    </pre>
);

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div>
      {parts.map((part, index) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const code = part.slice(3, -3).trim();
          // Remove language identifier if present (e.g., ```python)
          const cleanCode = code.startsWith('\n') ? code.substring(1) : code.split('\n').slice(1).join('\n') || code;
          return <CodeBlock key={index}>{cleanCode}</CodeBlock>;
        }
        
        // Basic handling for bold and lists
        const lines = part.split('\n').map((line, lineIndex) => {
            let processedLine = line
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
                .replace(/`([^`]+)`/g, '<code class="bg-gray-600 rounded px-1 text-red-300">$1</code>'); // Inline code
            
            if (processedLine.trim().startsWith('* ')) {
                processedLine = `<li>${processedLine.trim().substring(2)}</li>`;
            }

            return processedLine;
        });

        const htmlContent = lines.join('\n').replace(/<li>.*?<\/li>/gs, (match) => `<ul>${match}</ul>`).replace(/<\/ul>\s*<ul>/g, '');

        return <div key={index} className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: htmlContent }} />;
      })}
    </div>
  );
};

export default MarkdownRenderer;
