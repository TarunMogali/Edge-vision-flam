# **App Name**: EdgeVision

## Core Features:

- Camera Feed Integration: Capture camera frames using TextureView or SurfaceTexture from the Android Camera API.
- OpenCV Frame Processing: Process captured frames using OpenCV C++ via JNI for edge detection or grayscale filtering.
- OpenGL ES Rendering: Render the processed image in real-time using OpenGL ES 2.0 as a texture.
- Web Viewer Display: Display a static sample processed frame and frame stats (FPS, resolution) in a TypeScript-based web page.
- Raw/Edge Toggle: Implement button to toggle between Raw camera feed and Edge-detected output.
- FPS Counter: Add an FPS counter to log frame processing time.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5), evoking technical precision.
- Background color: Dark gray (#303030), providing contrast.
- Accent color: Electric purple (#B388FF) to highlight interactive elements.
- Body and headline font: 'Inter', sans-serif for a clean, modern interface.
- Code font: 'Source Code Pro' for displaying code snippets and logs.
- Use minimalist icons representing camera, processing, and display functions.
- Modular project structure, with clear separation of concerns for each functional element.