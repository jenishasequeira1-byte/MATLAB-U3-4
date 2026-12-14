import React, { useState } from 'react';
import { Check, Copy, Info } from 'lucide-react';
import { CodeExample } from '../types/course';
import { MathBlock, RichMathText } from './MathBlock';

const MATLAB_KEYWORDS = new Set([
  'syms',
  'sym',
  'for',
  'end',
  'if',
  'else',
  'elseif',
  'clc',
  'clear',
  'close',
  'all',
  'hold',
  'on',
  'off',
  'grid',
]);

const MATLAB_BUILTINS = new Set([
  'diff',
  'solve',
  'subs',
  'simplify',
  'eliminate',
  'lhs',
  'rhs',
  'dsolve',
  'isAlways',
  'disp',
  'fprintf',
  'matlabFunction',
  'meshgrid',
  'surf',
  'xlabel',
  'ylabel',
  'zlabel',
  'title',
  'legend',
  'fplot',
  'plot',
  'subplot',
  'linspace',
  'zeros',
  'ylim',
  'gamma',
  'beta',
  'besselj',
  'factorial',
  'expand',
  'exp',
  'sin',
  'cos',
  'length',
  'pi',
]);

function highlightMatlabLine(line: string): React.ReactNode[] {
  const commentIdx = line.indexOf('%');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens = codePart.split(/('[^']*'|"[^"]*"|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?\b)/g);

  const nodes: React.ReactNode[] = tokens.map((tok, i) => {
    if (!tok) return null;
    if ((tok.startsWith("'") && tok.endsWith("'")) || (tok.startsWith('"') && tok.endsWith('"'))) {
      return (
        <span key={i} className="text-amber-700">
          {tok}
        </span>
      );
    }
    if (MATLAB_KEYWORDS.has(tok)) {
      return (
        <span key={i} className="font-semibold text-blue-700">
          {tok}
        </span>
      );
    }
    if (MATLAB_BUILTINS.has(tok)) {
      return (
        <span key={i} className="text-sky-700">
          {tok}
        </span>
      );
    }
    if (/^\d+(?:\.\d+)?$/.test(tok)) {
      return (
        <span key={i} className="text-orange-700">
          {tok}
        </span>
      );
    }
    return <span key={i}>{tok}</span>;
  });

  if (commentPart) {
    nodes.push(
      <span key="comment" className="text-emerald-700">
        {commentPart}
      </span>
    );
  }

  return nodes;
}

interface MatlabCodeBlockProps {
  example: CodeExample;
}

export const MatlabCodeBlock: React.FC<MatlabCodeBlockProps> = ({ example }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(example.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const lines = example.code.split('\n');

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>MATLAB Script</span>
            <span aria-hidden="true">·</span>
            <span>{example.slidePages}</span>
          </div>
          <h4 className="mt-0.5 text-base font-semibold text-slate-900">{example.title}</h4>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Problem statement if present */}
      {(example.problemTex || example.problemText) && (
        <div className="border-b border-slate-200 bg-slate-50/40 px-5 py-3">
          {example.problemText && (
            <p className="text-sm text-slate-700">
              <RichMathText text={example.problemText} />
            </p>
          )}
          {example.problemTex && (
            <div className="py-1">
              <MathBlock tex={example.problemTex} display />
            </div>
          )}
        </div>
      )}

      {/* Code + Output split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Code pane */}
        <div className="lg:col-span-7 overflow-x-auto bg-white p-4">
          <pre className="font-mono text-[13px] leading-6 text-slate-800">
            {lines.map((line, idx) => (
              <div key={idx} className="flex">
                <span className="mr-4 inline-block w-6 select-none text-right text-slate-400 tabular-nums">
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{highlightMatlabLine(line)}</span>
              </div>
            ))}
          </pre>
        </div>

        {/* Output pane */}
        <div className="lg:col-span-5 bg-slate-50/70 p-4 flex flex-col justify-between gap-4">
          <div>
            <div className="mb-2 text-xs font-semibold text-slate-500">MATLAB Command Window Output</div>
            <pre className="rounded-lg border border-slate-200 bg-white p-3.5 font-mono text-[12.5px] leading-relaxed text-slate-800 whitespace-pre-wrap overflow-x-auto">
              {example.outputText}
            </pre>
            {example.outputTex && (
              <div className="mt-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                <div className="text-[11px] font-medium text-slate-500">Mathematical Form</div>
                <MathBlock tex={example.outputTex} display className="text-sm" />
              </div>
            )}
          </div>

          {/* Line Notes */}
          {example.lineNotes.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="text-xs font-semibold text-slate-600">Key Line Walkthrough</div>
              <ul className="space-y-2">
                {example.lineNotes.map((item, idx) => (
                  <li key={idx} className="text-xs leading-relaxed text-slate-600">
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-blue-800 border border-slate-200">
                      {item.lineMatch}
                    </code>
                    <span className="ml-1.5">{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Optional slide clarification */}
      {example.slideClarification && (
        <div className="flex items-start gap-2.5 border-t border-slate-200 bg-amber-50/60 px-5 py-3 text-xs leading-relaxed text-amber-950">
          <Info className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
          <p>
            <RichMathText text={example.slideClarification} />
          </p>
        </div>
      )}
    </div>
  );
};
