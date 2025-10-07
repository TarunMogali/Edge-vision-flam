"use client";

import { useState, useEffect } from 'react';
import EdgeVisionController from '@/components/edge-vision-controller';
import { Camera } from 'lucide-react';

export default function Home() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-6">
        <header className="flex items-center gap-4">
          <div className="bg-primary text-primary-foreground p-3 rounded-lg">
            <Camera className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary-foreground">
              EdgeVision
            </h1>
            <p className="text-muted-foreground">Real-Time Camera Processing with OpenCV & WebGL</p>
          </div>
        </header>
        <EdgeVisionController />
        <footer className="text-center text-muted-foreground text-sm">
          <p>&copy; {year || '...'} EdgeVision. All Rights Reserved.</p>
        </footer>
      </div>
    </main>
  );
}
