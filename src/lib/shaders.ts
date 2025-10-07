export const sobelVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const sobelFragmentShader = `
  uniform sampler2D uTexture;
  uniform vec2 uResolution;
  varying vec2 vUv;

  void main() {
    vec2 texel = vec2(1.0 / uResolution.x, 1.0 / uResolution.y);

    // Grayscale conversion
    float gray = dot(texture2D(uTexture, vUv).rgb, vec3(0.299, 0.587, 0.114));

    // Sobel operator
    float Gx = 
        -1.0 * dot(texture2D(uTexture, vUv + vec2(-1.0, -1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         0.0 * dot(texture2D(uTexture, vUv + vec2( 0.0, -1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         1.0 * dot(texture2D(uTexture, vUv + vec2( 1.0, -1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
        -2.0 * dot(texture2D(uTexture, vUv + vec2(-1.0,  0.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         0.0 * dot(texture2D(uTexture, vUv + vec2( 0.0,  0.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         2.0 * dot(texture2D(uTexture, vUv + vec2( 1.0,  0.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
        -1.0 * dot(texture2D(uTexture, vUv + vec2(-1.0,  1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         0.0 * dot(texture2D(uTexture, vUv + vec2( 0.0,  1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         1.0 * dot(texture2D(uTexture, vUv + vec2( 1.0,  1.0) * texel).rgb, vec3(0.299, 0.587, 0.114));
    
    float Gy = 
        -1.0 * dot(texture2D(uTexture, vUv + vec2(-1.0, -1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
        -2.0 * dot(texture2D(uTexture, vUv + vec2( 0.0, -1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
        -1.0 * dot(texture2D(uTexture, vUv + vec2( 1.0, -1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         0.0 * dot(texture2D(uTexture, vUv + vec2(-1.0,  0.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         0.0 * dot(texture2D(uTexture, vUv + vec2( 0.0,  0.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         0.0 * dot(texture2D(uTexture, vUv + vec2( 1.0,  0.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         1.0 * dot(texture2D(uTexture, vUv + vec2(-1.0,  1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         2.0 * dot(texture2D(uTexture, vUv + vec2( 0.0,  1.0) * texel).rgb, vec3(0.299, 0.587, 0.114)) +
         1.0 * dot(texture2D(uTexture, vUv + vec2( 1.0,  1.0) * texel).rgb, vec3(0.299, 0.587, 0.114));

    float magnitude = sqrt(Gx * Gx + Gy * Gy);

    gl_FragColor = vec4(vec3(magnitude), 1.0);
  }
`;
