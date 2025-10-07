"use client"

import React, { useRef, useEffect, useState, useCallback } from 'react';
import type { FC } from 'react';
import * as THREE from 'three';
import { Card } from "@/components/ui/card";
import { Loader2, AlertTriangle } from 'lucide-react';
import type { ProcessingMode } from './edge-vision-controller';
import { sobelFragmentShader, sobelVertexShader } from '@/lib/shaders';

interface EdgeVisionViewerProps {
  mode: ProcessingMode;
  onFrame: () => void;
  onResolutionChange: (resolution: string) => void;
  onCvReady: (isReady: boolean) => void;
  onCameraReady: (isReady: boolean) => void;
  cannyThreshold1: number;
  cannyThreshold2: number;
}

const EdgeVisionViewer: FC<EdgeVisionViewerProps> = ({ mode, onFrame, onResolutionChange, onCvReady, onCameraReady, cannyThreshold1, cannyThreshold2 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.OrthographicCamera | null>(null);
  const videoTextureRef = useRef<THREE.VideoTexture | null>(null);
  const [cvReady, setCvReady] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isLoading = !stream || (mode !== 'raw' && mode !== 'sobel' && !cvReady);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://docs.opencv.org/4.9.0/opencv.js';
    script.async = true;
    script.onload = () => {
      if (window.cv) {
        setCvReady(true);
        onCvReady(true);
      } else {
        setError('OpenCV library failed to load.');
        onCvReady(false);
      }
    };
    script.onerror = () => {
      setError('OpenCV library failed to load.');
      onCvReady(false);
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [onCvReady]);

  useEffect(() => {
    async function setupCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError('Your browser does not support camera access.');
        onCameraReady(false);
        return;
      }
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          videoRef.current.play();
          setStream(mediaStream);
          onCameraReady(true);
        }
      } catch (err) {
        console.error('Error accessing camera:', err);
        setError('Could not access camera. Please grant permission and refresh.');
        onCameraReady(false);
      }
    }
    setupCamera();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, [onCameraReady]); 

  const processFrameWithCv = useCallback((
    video: HTMLVideoElement,
    textureCtx: CanvasRenderingContext2D,
    mats: { src: any; gray: any; canny: any }
  ) => {
    const { videoWidth, videoHeight } = video;
    if (videoWidth === 0) return;

    textureCtx.drawImage(video, 0, 0, videoWidth, videoHeight);
    
    if (mode === 'raw') return;

    mats.src.data.set(textureCtx.getImageData(0, 0, videoWidth, videoHeight).data);

    switch (mode) {
      case 'grayscale':
        cv.cvtColor(mats.src, mats.gray, cv.COLOR_RGBA2GRAY);
        cv.imshow(textureCtx.canvas, mats.gray);
        break;
      case 'canny':
        cv.cvtColor(mats.src, mats.gray, cv.COLOR_RGBA2GRAY, 0);
        cv.Canny(mats.gray, mats.canny, cannyThreshold1, cannyThreshold2, 3, false);
        cv.imshow(textureCtx.canvas, mats.canny);
        break;
    }
  }, [mode, cannyThreshold1, cannyThreshold2]);

  useEffect(() => {
    if (!stream || !canvasRef.current || !videoRef.current) return;
    if (mode !== 'raw' && mode !== 'sobel' && !cvReady) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    let animationFrameId: number;
    let cleanup: (() => void) | undefined;
    
    const onPlaying = () => {
      const { videoWidth, videoHeight } = video;
      onResolutionChange(`${videoWidth}x${videoHeight}`);
      canvas.width = videoWidth;
      canvas.height = videoHeight;

      const renderer = rendererRef.current || new THREE.WebGLRenderer({ canvas });
      rendererRef.current = renderer;
      
      const scene = new THREE.Scene();
      sceneRef.current = scene;
      
      const camera = new THREE.OrthographicCamera(videoWidth / -2, videoWidth / 2, videoHeight / 2, videoHeight / -2, 1, 1000);
      camera.position.z = 1;
      cameraRef.current = camera;
      
      const geometry = new THREE.PlaneGeometry(videoWidth, videoHeight);

      let material: THREE.Material;
      const videoTexture = videoTextureRef.current || new THREE.VideoTexture(video);
      videoTextureRef.current = videoTexture;

      if (mode === 'sobel') {
        material = new THREE.ShaderMaterial({
          vertexShader: sobelVertexShader,
          fragmentShader: sobelFragmentShader,
          uniforms: {
            uTexture: { value: videoTexture },
            uResolution: { value: new THREE.Vector2(videoWidth, videoHeight) },
          },
        });
      } else {
        material = new THREE.MeshBasicMaterial({ map: videoTexture });
      }

      const plane = new THREE.Mesh(geometry, material);
      scene.add(plane);
      
      let cvMats: { src: any; gray: any; canny: any } | null = null;
      let cvTexture: THREE.CanvasTexture | null = null;

      if (mode !== 'raw' && mode !== 'sobel') {
        const cvCanvas = document.createElement('canvas');
        cvCanvas.width = videoWidth;
        cvCanvas.height = videoHeight;
        const cvCtx = cvCanvas.getContext('2d');
        
        if (cvCtx && window.cv) {
          cvMats = {
            src: new cv.Mat(videoHeight, videoWidth, cv.CV_8UC4),
            gray: new cv.Mat(videoHeight, videoWidth, cv.CV_8UC1),
            canny: new cv.Mat(videoHeight, videoWidth, cv.CV_8UC1),
          };
          cvTexture = new THREE.CanvasTexture(cvCanvas);
          (plane.material as THREE.MeshBasicMaterial).map = cvTexture;
        }
      }
      
      const animate = () => {
        if (!video.srcObject || !rendererRef.current || !sceneRef.current || !cameraRef.current) return;
        
        if (mode === 'raw' || mode === 'sobel') {
          if(videoTextureRef.current) videoTextureRef.current.needsUpdate = true;
        } else if (cvMats && cvTexture && cvTexture.image) {
            const ctx = (cvTexture.image as HTMLCanvasElement).getContext('2d');
            if (ctx) {
              processFrameWithCv(video, ctx, cvMats);
              cvTexture.needsUpdate = true;
            }
        }

        rendererRef.current.render(sceneRef.current, cameraRef.current);
        onFrame();
        animationFrameId = requestAnimationFrame(animate);
      };
      animate();

      cleanup = () => {
        cancelAnimationFrame(animationFrameId);
        cvMats?.src.delete();
        cvMats?.gray.delete();
        cvMats?.canny.delete();
        geometry.dispose();
        material.dispose();
        cvTexture?.dispose();
        if (sceneRef.current) {
          sceneRef.current.remove(plane);
        }
      };
    };

    const handlePlaying = () => onPlaying();
    video.addEventListener('playing', handlePlaying, { once: true });
    if (video.readyState >= 3) { 
      onPlaying();
    }

    return () => {
      video.removeEventListener('playing', handlePlaying);
      cleanup?.();
    }
  }, [cvReady, stream, mode, onFrame, onResolutionChange, processFrameWithCv]);

  useEffect(() => {
    return () => {
      rendererRef.current?.dispose();
      videoTextureRef.current?.dispose();
    }
  }, []);

  return (
    <Card className="aspect-video w-full overflow-hidden relative flex items-center justify-center bg-muted/30 shadow-lg border-primary/20">
      {(isLoading || error) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-background/90 backdrop-blur-sm">
          {isLoading && !error && (
            <>
              <Loader2 className="animate-spin h-8 w-8 mb-4 text-primary" />
              <p className="text-lg text-muted-foreground">Initializing Viewer...</p>
              {mode !== 'raw' && mode !== 'sobel' && !cvReady && <p className="text-sm text-muted-foreground/70">Loading OpenCV library...</p>}
              {!stream && <p className="text-sm text-muted-foreground/70">Accessing camera...</p>}
            </>
          )}
          {error && (
            <>
              <AlertTriangle className="h-8 w-8 text-destructive mb-4" />
              <p className="text-lg text-destructive text-center max-w-sm">{error}</p>
            </>
          )}
        </div>
      )}
      <canvas ref={canvasRef} className="w-full h-full object-contain transition-opacity duration-500" style={{opacity: isLoading ? 0 : 1}} />
      <video ref={videoRef} playsInline className="hidden" />
    </Card>
  );
};

export default EdgeVisionViewer;
