import { useCallback, useEffect, useState } from 'react';

const DEFAULT_STEP_MS = 1200;

export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'done';

const useFlowPlayback = (stepCount: number, stepMs = DEFAULT_STEP_MS) => {
  const [stepIndex, setStepIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const lastIndex = stepCount - 1;

  useEffect(() => {
    if (!isPlaying || stepIndex === null) return;

    if (stepIndex >= lastIndex) {
      setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => setStepIndex(stepIndex + 1), stepMs);

    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, lastIndex, stepMs]);

  const play = useCallback(() => {
    if (stepCount === 0) return;
    setStepIndex((prev) => {
      return prev === null || prev >= lastIndex ? 0 : prev;
    });
    setIsPlaying(true);
  }, [stepCount, lastIndex]);

  const pause = () => {
    setIsPlaying(false);
  };

  const reset = () => {
    setIsPlaying(false);
    setStepIndex(null);
  };

  const status: PlaybackStatus =
    stepIndex === null ? 'idle' : isPlaying ? 'playing' : stepIndex >= lastIndex ? 'done' : 'paused';

  return { stepIndex, status, play, pause, reset, isPlaying };
};

export default useFlowPlayback;
