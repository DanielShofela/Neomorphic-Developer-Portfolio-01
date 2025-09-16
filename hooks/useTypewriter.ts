import { useState, useEffect } from 'react';

export const useTypewriter = (lines: string[], speed: number = 50, pause: number = 1000) => {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    if (currentLineIndex < lines.length) {
      const currentLine = lines[currentLineIndex];
      
      if (isTyping && displayedText.length < currentLine.length) {
        const timeoutId = setTimeout(() => {
          setDisplayedText(currentLine.substring(0, displayedText.length + 1));
        }, speed);
        return () => clearTimeout(timeoutId);
      } else if (isTyping && displayedText.length === currentLine.length) {
        setIsTyping(false);
        setIsPaused(true);
        setTimeout(() => {
            setCurrentLineIndex(prev => prev + 1);
            setDisplayedText('');
            setIsTyping(true);
            setIsPaused(false);
        }, pause);
      }
    } else {
        // Loop back to the beginning
        setCurrentLineIndex(0);
    }
  }, [displayedText, isTyping, currentLineIndex, lines, speed, pause, isPaused]);
  
  return { text: displayedText, lineIndex: currentLineIndex };
};