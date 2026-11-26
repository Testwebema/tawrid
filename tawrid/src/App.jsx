import React, { useState } from "react";
import {
  Home,
  UserRound,
  ArrowRight,
  Sprout,
  Warehouse,
  Truck,
  ConciergeBell,
  GraduationCap,
  ShoppingCart,
  Building2,
  ShieldCheck,
  ChartNoAxesCombined,
  Leaf,
  Menu,
  X,
} from "lucide-react";
import "./styles.css";

const spaces = [
  { title: "Fournisseurs", description: "Proposez vos produits", icon: Sprout },
  { title: "Grossistes", description: "Vendez en gros", icon: Warehouse },
  { title: "Distributeurs", description: "Diffusez vos produits", icon: Truck },
  { title: "Restaurants", description: "Approvisionnez votre cuisine", icon: ConciergeBell },
  {
    title: "Restaurants Universitaires",
    description: "Équipez vos cuisines",
    icon: GraduationCap,
  },
  { title: "Supermarchés", description: "Gérez vos achats", icon: ShoppingCart },
  {
    title: "Résidences Universitaires",
    description: "Accédez à vos approvisionnements",
    icon: Building2,
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    text: "Une chaîne d'approvisionnement plus efficace",
  },
  {
    icon: ChartNoAxesCombined,
    text: "Des transactions sécurisées",
  },
  {
    icon: Truck,
    text: "Une logistique optimisée",
  },
  {
    icon: Leaf,
    text: "Moins de gaspillage alimentaire",
  },
];

function SpaceCard({ item }) {
  const Icon = item.icon;

  return (
    <button
      className="space-card"
      onClick={() => alert(`Espace ${item.title} à connecter`)}
    >
      <Icon className="space-icon" />

      <h3>{item.title}</h3>

      <p>{item.description}</p>

      <span className="circle-arrow">
        <ArrowRight size={20} />
      </span>
    </button>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const scrollToSpaces = () => {
    document.getElementById("spaces")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="page-shell">

      {/* NAVBAR */}
      <header className="navbar">

        <a href="#" className="brand">
          <span className="brand-mark">
            <span>T</span>
          </span>

          <span className="brand-word">TAWRID</span>
        </a>

        <span className="nav-divider" />

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#" className="home-link">
            <Home size={25} />
            <span>Accueil</span>
          </a>

          <button
            className="login-btn"
            onClick={() => setLoginOpen(true)}
          >
            <UserRound size={21} />
            Se connecter
          </button>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </header>

      {/* HERO */}
      <main>

        <section className="hero">

          <div className="hero-copy">

            <div className="welcome">
              Bienvenue sur
            </div>

            <div className="title-wrap">
              <h1>TAWRID</h1>
            </div>

            <p className="hero-subtitle">
              Une plateforme numérique intégrée de gestion
              <br className="desktop-break" />
              de la chaîne d'approvisionnement agroalimentaire
            </p>

            <button className="cta" onClick={scrollToSpaces}>
              Choisir votre espace
              <ArrowRight size={22} />
            </button>

          </div>

          <div
            className="hero-image"
            role="img"
            aria-label="Agriculture et produits frais"
          />

        </section>

        {/* ESPACES */}

        <section
          id="spaces"
          className="spaces-grid"
        >
          {spaces.map((item) => (
            <SpaceCard
              key={item.title}
              item={item}
            />
          ))}
        </section>

        {/* AVANTAGES */}

        <section className="benefits-bar">

          {benefits.map(({ icon: Icon, text }) => (
            <div className="benefit" key={text}>

              <Icon className="benefit-icon" />

              <p>{text}</p>

            </div>
          ))}

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">
        © {new Date().getFullYear()} TAWRID
        · La chaîne agroalimentaire connectée
      </footer>

      {/* MODAL CONNEXION */}

      {loginOpen && (

        <div
          className="modal-backdrop"
          onClick={() => setLoginOpen(false)}
        >

          <div
            className="login-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setLoginOpen(false)}
            >
              <X />
            </button>

            <h2>Connexion TAWRID</h2>

            <p>
              Connectez-vous à votre espace professionnel.
            </p>

            <label>
              Email
              <input
                type="email"
                placeholder="nom@exemple.com"
              />
            </label>

            <label>
              Mot de passe
              <input
                type="password"
                placeholder="Votre mot de passe"
              />
            </label>

            <button
              className="cta modal-submit"
              onClick={() =>
                alert("Connexion à relier au backend")
              }
            >
              Se connecter
              <ArrowRight size={20} />
            </button>

            <small>
              Formulaire de démonstration
            </small>

          </div>

        </div>
      )}

    </div>
  );
}
