import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  tex: string;
  display?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({
  tex,
  display = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  if (display) {
    return (
      <div
        className={`my-2 overflow-x-auto text-slate-900 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline text-slate-900 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose containing inline $...$ LaTeX expressions and **bold** spans cleanly.
 */
export const RichMathText: React.FC<RichMathTextProps> = ({ text, className = '' }) => {
  const parts = useMemo(() => {
    // Split on $...$ first
    return text.split(/(\$[^$]+\$)/g);
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const tex = part.slice(1, -1);
          return <MathBlock key={idx} tex={tex} display={false} className="mx-0.5" />;
        }
        // Handle **bold** and `code` inside regular text
        const subParts = part.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
        return (
          <React.Fragment key={idx}>
            {subParts.map((sub, sIdx) => {
              if (sub.startsWith('**') && sub.endsWith('**')) {
                return (
                  <strong key={sIdx} className="font-semibold text-slate-900">
                    {sub.slice(2, -2)}
                  </strong>
                );
              }
              if (sub.startsWith('`') && sub.endsWith('`')) {
                return (
                  <code
                    key={sIdx}
                    className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.875em] text-blue-800 border border-slate-200/80"
                  >
                    {sub.slice(1, -1)}
                  </code>
                );
              }
              return <React.Fragment key={sIdx}>{sub}</React.Fragment>;
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
};
