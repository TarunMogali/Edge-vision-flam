"use client"

import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Cpu, Lasso, Palette, Video, Waves } from "lucide-react";
import type { ProcessingMode } from './edge-vision-controller';
import ThresholdSlider from './threshold-slider';

interface EdgeVisionControlsProps {
  mode: ProcessingMode;
  onModeChange: (mode: ProcessingMode) => void;
  fps: number;
  resolution: string;
  isReady: boolean;
  cannyThreshold1: number;
  setCannyThreshold1: (value: number) => void;
  cannyThreshold2: number;
  setCannyThreshold2: (value: number) => void;
}

const EdgeVisionControls: FC<EdgeVisionControlsProps> = ({ 
  mode, 
  onModeChange, 
  fps, 
  resolution, 
  isReady,
  cannyThreshold1,
  setCannyThreshold1,
  cannyThreshold2,
  setCannyThreshold2 
}) => {
  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Cpu className="text-primary"/>
          <span>Controls & Stats</span>
        </CardTitle>
        <CardDescription>Select a processing mode and monitor performance.</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="processing-mode" className="text-base font-semibold">Processing Mode</Label>
            <RadioGroup 
              id="processing-mode" 
              value={mode} 
              onValueChange={(value: ProcessingMode) => onModeChange(value)}
              className="mt-2 grid grid-cols-2 gap-2"
              disabled={!isReady}
            >
              <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="raw" id="raw" />
                <Label htmlFor="raw" className="flex items-center gap-2 cursor-pointer text-base">
                  <Video className="h-5 w-5 text-accent"/> Raw Feed
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="grayscale" id="grayscale" />
                <Label htmlFor="grayscale" className="flex items-center gap-2 cursor-pointer text-base">
                  <Palette className="h-5 w-5 text-accent"/> Grayscale
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="canny" id="canny" />
                <Label htmlFor="canny" className="flex items-center gap-2 cursor-pointer text-base">
                  <Lasso className="h-5 w-5 text-accent"/> Canny Edge
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="sobel" id="sobel" />
                <Label htmlFor="sobel" className="flex items-center gap-2 cursor-pointer text-base">
                  <Waves className="h-5 w-5 text-accent"/> Sobel Edge
                </Label>
              </div>
            </RadioGroup>
          </div>
          {mode === 'canny' && (
            <div className="space-y-4 pt-4 border-t border-border">
                <ThresholdSlider
                  label="Threshold 1"
                  value={cannyThreshold1}
                  onValueChange={setCannyThreshold1}
                  min={0}
                  max={255}
                  step={1}
                  disabled={!isReady}
                />
                <ThresholdSlider
                  label="Threshold 2"
                  value={cannyThreshold2}
                  onValueChange={setCannyThreshold2}
                  min={0}
                  max={255}
                  step={1}
                  disabled={!isReady}
                />
            </div>
          )}
        </div>
        <div className="space-y-3">
          <Label className="text-base font-semibold">Live Statistics</Label>
          <div className="font-code text-lg space-y-2 p-4 bg-muted/50 rounded-lg">
            <p>FPS: <span className="font-bold text-accent">{isReady ? fps : '...'}</span></p>
            <p>Resolution: <span className="font-bold text-accent">{resolution || '...'}</span></p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default EdgeVisionControls;
