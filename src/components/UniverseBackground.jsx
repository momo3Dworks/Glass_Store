import { useEffect, useRef } from "react";
import "./UniverseBackground.css";

export default function UniverseBackground({ dim }) {
    const canvasRef = useRef(null);
    const particles = useRef([]);

    // Configuración de partículas ("Viaje espacial")
    const SETTINGS = {
        count: 450,
        maxDepth: 1000,
        speed: 1.5,           // Velocidad de avance (Z disminuye)
        baseFov: 400,         // Campo de visión para proyectar de 3D a 2D
        colors: ["#ffffff", "#e0f7fa", "#ffebee", "#fff3e0", "#86a8e7", "#00ffcc"]
    };

    // Crea una partícula con coordenadas 3D y propiedades de iluminación
    const createParticle = (w, h, randomZ = false) => ({
        x: (Math.random() - 0.5) * w * 3, // Dispersión amplia en X
        y: (Math.random() - 0.5) * h * 3, // Dispersión amplia en Y
        z: randomZ ? Math.random() * SETTINGS.maxDepth + 1 : SETTINGS.maxDepth,
        size: Math.random() * 1.5 + 2.5,
        color: SETTINGS.colors[Math.floor(Math.random() * SETTINGS.colors.length)],
        twinkleSpeed: Math.random() * 0.04 + 0.01,
        phase: Math.random() * Math.PI * 2,
        hasEmission: Math.random() > 0.6 // 40% de las estrellas tienen fuerte emisión
    });

    // Inicializa partículas
    const init = (w, h) => {
        particles.current = [];
        for (let i = 0; i < SETTINGS.count; i++) {
            particles.current.push(createParticle(w, h, true));
        }
    };

    // Dibuja cada frame
    const draw = (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const centerX = w / 2;
        const centerY = h / 2;

        particles.current.forEach(p => {
            // "Viajar" hacia el frente (Z disminuye progresivamente)
            p.z -= SETTINGS.speed;

            // Si la partícula rebasó la cámara, la reciclamos enviándola al fondo
            if (p.z <= 0) {
                Object.assign(p, createParticle(w, h, false));
                return;
            }

            // Proyección 3D a coordenadas 2D de la pantalla
            const scale = SETTINGS.baseFov / p.z;
            const screenX = centerX + p.x * scale;
            const screenY = centerY + p.y * scale;

            // Si sale del viewport una vez proyectada, la reciclamos para mantener la densidad
            if (screenX < -100 || screenX > w + 100 || screenY < -100 || screenY > h + 100) {
                Object.assign(p, createParticle(w, h, false));
                return;
            }

            // --- Efectos Visuales ---
            // 1. Titilar (Twinkle): Fase de oscilación para la opacidad
            p.phase += p.twinkleSpeed;
            // Opacidad varía con el titileo pero también empieza difuminada cuando está muy atrás (Depth Fading)
            const baseOpacity = 0.3 + Math.sin(p.phase) * 0.7; // Va de 0.3 a 1.0
            const depthOpacity = 1 - (p.z / SETTINGS.maxDepth); // Aparece gradualmente desde el fondo
            const finalOpacity = baseOpacity * depthOpacity;

            // 2. Escala visual de acuerdo a la distancia 3D
            const currentSize = p.size * scale * 0.6;

            // 3. Simular Foco de Cámara: Lejos = desenfocadas, Cerca = enfocadas
            const baseBlur = (p.z / SETTINGS.maxDepth) * 4;

            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, finalOpacity));
            ctx.fillStyle = p.color;

            // 4. Emisión: Las partículas marcadas brillan fuertemente intermitentemente
            if (p.hasEmission) {
                const emissionGlow = (0.5 + Math.sin(p.phase) * 0.5) * 12;
                ctx.shadowBlur = baseBlur + emissionGlow;
                ctx.shadowColor = p.color;
            } else {
                ctx.shadowBlur = baseBlur;
                ctx.shadowColor = p.color;
            }

            ctx.beginPath();
            ctx.arc(screenX, screenY, Math.max(0.1, currentSize), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    };

    // Loop de animación
    const animate = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const { width, height } = canvas;

        draw(ctx, width, height);
        requestAnimationFrame(animate);
    };

    // Resize del canvas
    const resize = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init(canvas.width, canvas.height);
    };

    useEffect(() => {
        resize();
        window.addEventListener("resize", resize);
        animate();

        return () => window.removeEventListener("resize", resize);
    }, []);

    // Clase para atenuar
    const className = dim ? "universe dimmed" : "universe";

    return <canvas ref={canvasRef} className={className} />;
}
