import { useEffect, useRef } from "react";

export default function ShaderBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) {
      console.warn("WebGL not supported by browse/context.");
      return;
    }

    // Vertex shader source
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment shader source (Slow-moving cinematic dark-navy gradient)
    const fsSource = `
      precision highp float;
      varying vec2 v_texCoord;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      void main() {
        vec2 uv = v_texCoord;
        
        // Dynamic influence from mouse pointer
        vec2 m = u_mouse / u_resolution;
        float distToMouse = distance(uv, m);
        float mouseGlow = smoothstep(0.4, 0.0, distToMouse) * 0.08;

        // Slow moving wave gradients
        float color1 = 0.5 + 0.5 * sin(u_time * 0.15 + uv.x * 2.5 + m.x * 0.5);
        float color2 = 0.5 + 0.5 * cos(u_time * 0.10 + uv.y * 3.2 + m.y * 0.5);
        
        vec3 deepNavy = vec3(0.02, 0.05, 0.11);     // Deep midnight space #051424 base
        vec3 blueAccent = vec3(0.08, 0.22, 0.44);   // #adc6ff style subtle blue glow
        vec3 purpleAccent = vec3(0.16, 0.08, 0.32); // #d0bcff style purple ambient gradient
        
        vec3 finalColor = mix(deepNavy, blueAccent, color1 * (0.18 + mouseGlow));
        finalColor = mix(finalColor, purpleAccent, color2 * (0.12 + mouseGlow));
        
        // Add a gentle vignette at the edges
        float vignette = uv.x * (1.1 - uv.x) * uv.y * (1.1 - uv.y);
        vignette = clamp(pow(16.0 * vignette, 0.25), 0.0, 1.0);
        finalColor *= mix(0.4, 1.0, vignette);

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const createShader = (type: number, source: string) => {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.error("Shader compilation error:", gl!.getShaderInfoLog(shader));
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = createShader(gl.VERTEX_SHADER, vsSource);
    const fragmentShader = createShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program linking error:", gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Set up vertex buffer
    const vertices = new Float32Array([
      -1, -1, 
       1, -1, 
      -1,  1, 
       1,  1
    ]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uMouse = gl.getUniformLocation(program, "u_mouse");

    // Track mouse coordinates
    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    let targetMouse = { x: canvas.width / 2, y: canvas.height / 2 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = 1.0 - (e.clientY - rect.top) / rect.height;
        targetMouse.x = nx * canvas.width;
        targetMouse.y = ny * canvas.height;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Track observer for dynamic canvas scaling
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const w = Math.floor(entry.contentRect.width || container.clientWidth || 1024);
        const h = Math.floor(entry.contentRect.height || container.clientHeight || 768);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          if (gl) gl.viewport(0, 0, w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let animationFrameId: number;
    let startTime = performance.now();

    const render = () => {
      if (!canvas || !gl) return;
      const t = performance.now() - startTime;

      // Soft interpolation (damping) for smooth mouse reaction
      mouse.x += (targetMouse.x - mouse.x) * 0.05;
      mouse.y += (targetMouse.y - mouse.y) * 0.05;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0.0, 0.0, 0.0, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      if (resizeObserver) resizeObserver.disconnect();
      if (gl) {
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        gl.deleteBuffer(buffer);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 w-full h-full overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full pointer-events-none opacity-65" />
    </div>
  );
}
