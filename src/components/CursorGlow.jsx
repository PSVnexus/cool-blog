import React, { useEffect, useRef, useState } from 'react';

export default function CursorGlow() {
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });
  const lastMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class for the trail
    class Particle {
      constructor(x, y, isClick = false) {
        this.x = x;
        this.y = y;
        // Random velocity
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        // Rarity scale for sizes
        this.size = Math.random() * (isClick ? 8 : 4) + 1;
        // Fade parameters
        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.015;
        // Color variation between lavender and cyan
        this.hue = Math.random() > 0.5 ? 260 : 180; // Lavender (260) or Cyan (180)
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
      }

      draw(c) {
        c.save();
        c.globalAlpha = this.alpha;
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        // Create glowing radial gradient
        const grad = c.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        grad.addColorStop(0, `hsla(${this.hue}, 100%, 70%, 1)`);
        grad.addColorStop(1, `hsla(${this.hue}, 100%, 50%, 0)`);
        c.fillStyle = grad;
        c.shadowColor = `hsla(${this.hue}, 100%, 50%, 1)`;
        c.shadowBlur = this.size * 2;
        c.fill();
        c.restore();
      }
    }

    let particles = [];

    // Track mouse
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      // Update actual DOM pointer
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }

      // Generate particles based on movement
      const dist = Math.hypot(
        mouse.current.x - lastMouse.current.x,
        mouse.current.y - lastMouse.current.y
      );

      if (dist > 3) {
        particles.push(new Particle(mouse.current.x, mouse.current.y));
        if (particles.length > 150) particles.shift();
        lastMouse.current.x = mouse.current.x;
        lastMouse.current.y = mouse.current.y;
      }
    };

    const handleMouseDown = () => {
      // Spawn burst of particles
      for (let i = 0; i < 15; i++) {
        particles.push(new Particle(mouse.current.x, mouse.current.y, true));
      }
    };

    // Hover listeners
    const handleMouseOver = (e) => {
      const target = e.target;
      // If hover on links, buttons, interactive cards
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('.inventory-slot') ||
        target.closest('.photo-wrapper') ||
        target.closest('.portal-card') ||
        target.closest('.btn-glass')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseover', handleMouseOver);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particles.forEach((particle, index) => {
        particle.update();
        if (particle.alpha <= 0) {
          particles.splice(index, 1);
        } else {
          particle.draw(ctx);
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className={`custom-cursor ${isHovering ? 'hovering' : ''}`}
      />
      <canvas ref={canvasRef} className="cursor-trail" />
    </>
  );
}
