import React from 'react';
import { useTypewriter } from '../hooks/useTypewriter';
import { CODE_TO_TYPE } from '../constants';

const CodeAnimation: React.FC = () => {
  const { text, lineIndex } = useTypewriter(CODE_TO_TYPE, 40, 1200);

  const getIndentation = (lineStr: string) => {
    const match = lineStr.match(/^\s*/);
    return match ? match[0].length : 0;
  }

  return (
    <div className="bg-slate-950/50 p-4 rounded-lg font-mono text-sm min-h-[280px]">
        <div className="flex items-center mb-4">
            <span className="h-3 w-3 rounded-full bg-red-500 mr-2"></span>
            <span className="h-3 w-3 rounded-full bg-yellow-500 mr-2"></span>
            <span className="h-3 w-3 rounded-full bg-green-500"></span>
        </div>
        <pre className="text-slate-300 whitespace-pre-wrap">
          {CODE_TO_TYPE.slice(0, lineIndex + 1).map((codeLine, index) => {
              const indentation = getIndentation(codeLine);
              const isCurrentLine = index === lineIndex;
              return (
                  <div key={index} style={{ paddingLeft: `${indentation * 0.5}rem` }}>
                      <span className="text-slate-600 mr-4 select-none">{index + 1}</span>
                      <span className="text-emerald-400">
                          {isCurrentLine ? text : codeLine.trim()}
                          {isCurrentLine && <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse ml-1"></span>}
                      </span>
                  </div>
              )
          })}
        </pre>
    </div>
  );
};

export default CodeAnimation;