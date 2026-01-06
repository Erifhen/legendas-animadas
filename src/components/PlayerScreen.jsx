import { useState, useEffect, useRef } from "react";
import AnimatedTextDisplay from "./AnimatedTextDisplay";

export default function PlayerScreen({ blocks }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBlockIndex, setCurrentBlockIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const typingTimeout = useRef(null);

  const stopAll = () => {
    setIsPlaying(false);
    setCurrentBlockIndex(0);
    setCurrentCharIndex(0);
    clearTimeout(typingTimeout.current);
  };

  useEffect(() => {
    if (!isPlaying) return;

    const block = blocks[currentBlockIndex];
    if (!block) return;

    const delayMs = block.delay * 1000;

    const typeNext = () => {
      setCurrentCharIndex(prev => {
        if (prev < block.text.length) {
          typingTimeout.current = setTimeout(typeNext, delayMs);
          return prev + 1;
        }

        if (currentBlockIndex < blocks.length - 1) {
          setCurrentBlockIndex(i => i + 1);
          return 0;
        }

        setIsPlaying(false);
        return prev;
      });
    };

    typingTimeout.current = setTimeout(typeNext, delayMs);

    return () => clearTimeout(typingTimeout.current);
  }, [isPlaying, currentBlockIndex, blocks]);

  return (
    <div className="p-4 rounded bg-white text-black shadow-lg flex flex-col gap-4">

      {/* DISPLAY DO TEXTO */}
      <AnimatedTextDisplay
        blocks={blocks}
        currentBlockIndex={currentBlockIndex}
        currentCharIndex={currentCharIndex}
      />

      {/* BOTÕES */}
      <div className="flex gap-4">
        <button
          className="bg-green-600 px-4 py-2 rounded text-white"
          onClick={() => {
            stopAll();
            setIsPlaying(true);
          }}
        >
          ▶ Play
        </button>


        <button
          className="bg-red-600 px-4 py-2 rounded text-white"
          onClick={stopAll}
        >
          ■ Stop
        </button>
      </div>
    </div>
  );
}
