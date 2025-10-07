"use client";

import type { FC } from 'react';
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface ThresholdSliderProps {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

const ThresholdSlider: FC<ThresholdSliderProps> = ({
  label,
  value,
  onValueChange,
  min = 0,
  max = 255,
  step = 1,
  disabled = false,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <Label htmlFor={`${label}-slider`} className="text-sm font-medium">
          {label}
        </Label>
        <span className="font-code text-sm text-accent font-semibold w-12 text-center">
          {value}
        </span>
      </div>
      <Slider
        id={`${label}-slider`}
        value={[value]}
        onValueChange={(vals) => onValueChange(vals[0])}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
      />
    </div>
  );
};

export default ThresholdSlider;
