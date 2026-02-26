import { useEffect, useState } from 'react';
import UniverseBackground from './components/UniverseBackground';
import './App.css';


// Product Data - Total 15 products
const products = [
  {
    id: 1,
    name: "AeroBreeze Pro",
    description: "Ventilador de torre inteligente con 3 velocidades, silencioso y diseño vanguardista.",
    price: "$120.000",
    image: "/assets/fan.png"
  },
  {
    id: 2,
    name: "BrewMaster Elite",
    description: "Cafetera expreso profesional con espumador automático. Despierta con el mejor aroma.",
    price: "$250.000",
    image: "/assets/coffee.png"
  },
  {
    id: 3,
    name: "ThermaGlow X",
    description: "Calefactor eléctrico inteligente de bajo consumo. Mantén tu hogar cálido todo el invierno.",
    price: "$95.000",
    image: "/assets/heater.png"
  },
  {
    id: 4,
    name: "Vortex Blend 2000",
    description: "Licuadora de alta potencia con cuchillas de titanio y panel táctil. Prepara smoothies perfectos.",
    price: "$140.000",
    image: "/assets/blender.png"
  },
  {
    id: 5,
    name: "CrystalWave Micro",
    description: "Microondas de última generación con acabado en cristal negro y tecnología de cocción uniforme.",
    price: "$180.000",
    image: "/assets/microwave.png"
  },
  {
    id: 6,
    name: "GoldenToast Pro",
    description: "Tostadora de diseño retro-moderno con 4 ranuras y control de tostado digital.",
    price: "$65.000",
    image: "/assets/6.png"
  },
  {
    id: 7,
    name: "PureAir Zen",
    description: "Purificador de aire con filtro HEPA 13 y sensor de calidad en tiempo real. Respira pureza.",
    price: "$195.000",
    image: "/assets/7.png"
  },
  {
    id: 8,
    name: "RoboClean Alpha",
    description: "Aspiradora robot con navegación láser y fregado inteligente. Olvídate de limpiar.",
    price: "$450.000",
    image: "/assets/8.png"
  },
  {
    id: 9,
    name: "AquaBoil Glass",
    description: "Pava eléctrica de borosilicato con iluminación LED azul y base de acero inoxidable.",
    price: "$55.000",
    image: "/assets/9.png"
  },
  {
    id: 10,
    name: "ZestPress Pro",
    description: "Exprimidor profesional de alta extracción. Jugo fresco cada mañana sin esfuerzo.",
    price: "$85.000",
    image: "/assets/10.png"
  },
  {
    id: 11,
    name: "CrispAir Fryer",
    description: "Freidora de aire de gran capacidad. Sabor frito con un 85% menos de grasa.",
    price: "$130.000",
    image: "/assets/15.png"
  },
  {
    id: 12,
    name: "SilentWash Elite",
    description: "Lavavajillas ultra silencioso con panel táctil oculto y eficiencia energética A+++.",
    price: "$580.000",
    image: "/assets/11.png"
  },
  {
    id: 13,
    name: "SonicStream 10kg",
    description: "Lavarropas inteligente con lavado al vapor y motor Inverter ultra duradero.",
    price: "$650.000",
    image: "/assets/12.png"
  },
  {
    id: 14,
    name: "NordicChill Fridge",
    description: "Heladera Side-by-Side con dispensador de agua y hielo. El centro de tu cocina.",
    price: "$1.200.000",
    image: "/assets/13.png"
  },
  {
    id: 15,
    name: "SteamGlide Ultra",
    description: "Plancha de vapor profesional con suela de cerámica y golpe de vapor potente.",
    price: "$75.000",
    image: "/assets/14.png"
  }
];

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [heroDimmed, setHeroDimmed] = useState(false);   // <-- nuevo

  // Handle WhatsApp button click
  const handleWhatsApp = (e, productName) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent modal from closing if button is inside
    const sellerPhoneNumber = "1234567890";
    const message = `Hola, me interesa comprar el producto: ${productName}. Me podrían dar más información?`;
    const whatsappUrl = `https://wa.me/${sellerPhoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  useEffect(() => {
    // Nav scroll effect
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // Si ya pasamos la altura del hero, atenuamos
      const heroHeight = document.querySelector(".hero")?.offsetHeight || 0;
      setHeroDimmed(window.scrollY > heroHeight - 100);
    };
    window.addEventListener('scroll', handleScroll);

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = `opacity 0.6s ease, transform 0.6s cubic-bezier(0.1, 0.8, 0.2, 1) ${index * 0.1}s`;
      observer.observe(card);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [selectedProduct]); // Re-run observation when list might re-render

  // Click en “Ver Catálogo”
  const goToProducts = (e) => {
    e.preventDefault();
    setHeroDimmed(true);
    document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Fondo animado */}
      <UniverseBackground dim={heroDimmed} />

      {/* Orbes de fondo (ya existían) */}
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="logo">
            <img src="/assets/logo.png" alt="ElectroGlass Logo" className="logo-img" />
            <span>ElectroGlass</span>
          </a>
          <ul className="nav-links">
            <li><a href="#productos" className="btn-nav">Productos</a></li>
          </ul>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content glass-panel">
          <h1>El Futuro del <span>Hogar</span></h1>
          <p>Descubre nuestra selección premium de electrodomésticos con diseño inteligente y eficiencia superior.</p>
          <a href="#productos" className="btn-primary">Ver Catálogo</a>
        </div>
      </header>

      <main id="productos" className="products-section">
        <div className="section-title">
          <h2>Nuestros Productos</h2>
          <div className="title-underline"></div>
        </div>

        <div className="products-grid">
          {products.map(product => (
            <article key={product.id} className="product-card glass-panel">
              <div
                className="card-img-wrapper"
                onClick={() => setSelectedProduct(product)}
              >
                <img src={product.image} alt={product.name} />
              </div>
              <div className="card-content">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="card-footer">
                  <span className="price">{product.price}</span>
                  <a
                    href="#"
                    className="btn-whatsapp"
                    onClick={(e) => handleWhatsApp(e, product.name)}
                  >
                    Comprar
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Modal Overlay */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <button className="btn-close" onClick={() => setSelectedProduct(null)}>&times;</button>

            <div className="modal-img-wrapper">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </div>

            <div className="modal-details">
              <h2>{selectedProduct.name}</h2>
              <p>{selectedProduct.description}</p>
              <div className="modal-price-row">
                <span className="price">{selectedProduct.price}</span>
                <a
                  href="#"
                  className="btn-whatsapp"
                  onClick={(e) => handleWhatsApp(e, selectedProduct.name)}
                >
                  Comprar Ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer glass-panel">
        <p>&copy; 2026 ElectroGlass. Todos los derechos reservados.</p>
      </footer>
    </>
  );
}

export default App;
