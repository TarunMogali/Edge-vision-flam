"use client";

import { useState } from 'react';
import type { FC } from 'react';
import { useFpsCounter } from '@/hooks/use-fps-counter';
import EdgeVisionViewer from './edge-vision-viewer';
import EdgeVisionControls from './edge-vision-controls';

export type ProcessingMode = 'raw' | 'grayscale' | 'canny' | 'sobel';

const EdgeVisionController: FC = () => {
  const [mode, setMode] = useState<ProcessingMode>('raw');
  const { fps, countFrame } = useFpsCounter();
  const [resolution, setResolution] = useState<string>('');
  const [isCvReady, setCvReady] = useState<boolean>(false);
  const [isCameraReady, setCameraReady] = useState<boolean>(false);
  const [cannyThreshold1, setCannyThreshold1] = useState(50);
  const [cannyThreshold2, setCannyThreshold2] = useState(100);

  const handleModeChange = (newMode: ProcessingMode) => {
    setMode(newMode);
  };

  return (
    <div className="flex flex-col gap-6">
      <EdgeVisionViewer 
        mode={mode} 
        onFrame={countFrame} 
        onResolutionChange={setResolution}
        onCvReady={setCvReady}
        onCameraReady={setCameraReady}
        cannyThreshold1={cannyThreshold1}
        cannyThreshold2={cannyThreshold2}
      />
      <EdgeVisionControls 
        mode={mode} 
        onModeChange={handleModeChange} 
        fps={fps} 
        resolution={resolution}
        isReady={isCvReady && isCameraReady}
        cannyThreshold1={cannyThreshold1}
        setCannyThreshold1={setCannyThreshold1}
        cannyThreshold2={cannyThreshold2}
        setCannyThreshold2={setCannyThreshold2}
      />
    </div>
  );
};

export default EdgeVisionController;
