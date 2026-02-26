import { useEffect, useState } from "react";
import "./index.css";
import UniverseBackground from "./components/UniverseBackground";

function App() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [heroDimmed, setHeroDimmed] = useState(false);   // <-- nuevo

    // Detectar scroll para atenuar el hero
    useEffect(() => {
        const handleScroll = () => {
            const navbar = document.querySelector(".navbar");
            if (window.scrollY > 50) navbar.classList.add("scrolled");
            else navbar.classList.remove("scrolled");

            // Si ya pasamos la altura del hero, atenuamos
            const heroHeight = document.querySelector(".hero")?.offsetHeight || 0;
            setHeroDimmed(window.scrollY > heroHeight - 100);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Click en “Ver Catálogo”
    const goToProducts = (e) => {
        e.preventDefault();
        setHeroDimmed(true);
        document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" });
    };

    // … resto del código (handleWhatsApp, etc.) …

    return (
        <>
            {/* Fondo animado */}
            <UniverseBackground dim={heroDimmed} />

            {/* Orbes de fondo (ya existían) */}
            <div className="bg-orb orb-1"></div>
            <div className="bg-orb orb-2"></div>
            <div className="bg-orb orb-3"></div>

            {/* NAVBAR */}
            <nav className="navbar"> … </nav>

            {/* HERO */}
            <header className="hero">
                <div className="hero-content glass-panel">
                    <h1>El Futuro del <span>Hogar</span></h1>
                    <p>Descubre nuestra selección premium de electrodomésticos con diseño inteligente y eficiencia superior.</p>
                    {/* Cambiamos el onClick para usar goToProducts */}
                    <a href="#productos" className="btn-primary" onClick={goToProducts}>Ver Catálogo</a>
                </div>
            </header>

            {/* … resto del markup (productos, modal, footer) … */}
        </>
    );
}
