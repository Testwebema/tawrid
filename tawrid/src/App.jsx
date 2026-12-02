import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Filter,
  Globe2,
  Handshake,
  LockKeyhole,
  LogIn,
  Menu,
  Package,
  Search,
  ShieldCheck,
  ShoppingBasket,
  Sprout,
  Truck,
  UsersRound,
  X,
} from "lucide-react";
import { apiRequest, getApiBaseUrl, setAccessToken } from "./services/api.js";
import "./styles.css";

const accountTypes = [
  { value: "ACHETEUR", label: "Acheteur professionnel", icon: ShoppingBasket },
  { value: "FOURNISSEUR", label: "Fournisseur", icon: Sprout },
  { value: "GROSSISTE", label: "Grossiste", icon: Building2 },
  { value: "DISTRIBUTEUR", label: "Distributeur", icon: Truck },
];

const buyerProfiles = [
  { value: "RESTAURANT", label: "Restaurant" },
  { value: "RESTAURANT_UNIVERSITAIRE", label: "Restaurant universitaire" },
  { value: "SUPERMARCHE", label: "Supermarché" },
  { value: "RESIDENCE_UNIVERSITAIRE", label: "Résidence universitaire" },
];

const categories = [
  { name: "Fruits & légumes", icon: Sprout, color: "mint" },
  { name: "Produits laitiers", icon: Package, color: "yellow" },
  { name: "Épicerie & céréales", icon: ShoppingBasket, color: "peach" },
  { name: "Viandes & volailles", icon: BadgeCheck, color: "rose" },
];

const wilayas = [
  "Toutes les wilayas",
  "Alger",
  "Oran",
  "Constantine",
  "Blida",
  "Sétif",
  "Béjaïa",
  "Tizi Ouzou",
  "Annaba",
];

const initialProductFilters = {
  search: "",
  category: "",
  wilaya: "",
};

function fetchProducts(filters) {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.category) params.set("category", filters.category);
  if (filters.wilaya) params.set("wilaya", filters.wilaya);
  return apiRequest(`/products${params.size ? `?${params}` : ""}`);
}

function fetchRequests() {
  return apiRequest("/orders");
}

function Logo({ onClick }) {
  return (
    <button className="brand" type="button" onClick={onClick} aria-label="TAWRID, accueil">
      <span className="brand-symbol">T</span>
      <span className="brand-name">tawrid<span>.</span></span>
    </button>
  );
}

function ApiState({ title, message, onRetry, compact = false }) {
  return (
    <div className={`api-state${compact ? " api-state--compact" : ""}`} role="status">
      <span className="api-state-icon"><Globe2 size={20} /></span>
      <div>
        <h3>{title}</h3>
        <p>{message}</p>
        {onRetry && (
          <button className="text-button" type="button" onClick={onRetry}>
            Réessayer <ArrowRight size={15} />
          </button>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  autoComplete,
  min,
  step,
  minLength,
  children,
}) {
  return (
    <label className="form-field" htmlFor={name}>
      <span>{label}{required && <span className="required-mark"> *</span>}</span>
      {children || (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          min={min}
          step={step}
          minLength={minLength}
        />
      )}
    </label>
  );
}

function Header({ view, setView, openAuth }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (nextView) => {
    setView(nextView);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo onClick={() => navigate("home")} />
        <span className="header-divider" />
        <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Navigation principale">
          <button
            type="button"
            className={`nav-link${view === "home" ? " nav-link--active" : ""}`}
            onClick={() => navigate("home")}
          >
            Accueil
          </button>
          <button
            type="button"
            className={`nav-link${view === "catalog" ? " nav-link--active" : ""}`}
            onClick={() => navigate("catalog")}
          >
            Le catalogue
          </button>
          <button
            type="button"
            className={`nav-link${view === "supplier" ? " nav-link--active" : ""}`}
            onClick={() => navigate("supplier")}
          >
            Espace vendeur
          </button>
          <button
            type="button"
            className={`nav-link${view === "requests" ? " nav-link--active" : ""}`}
            onClick={() => navigate("requests")}
          >
            Mes demandes
          </button>
        </nav>
        <div className="header-actions">
          <button type="button" className="login-link" onClick={() => openAuth("login")}>
            <LogIn size={17} /> Connexion
          </button>
          <button type="button" className="button button--small" onClick={() => openAuth("register")}>
            Rejoindre TAWRID <ArrowRight size={16} />
          </button>
        </div>
        <button
          className="mobile-menu"
          type="button"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function HomePage({ setView, openAuth, setFilters }) {
  const openCatalog = (category = "") => {
    setFilters({ ...initialProductFilters, category });
    setView("catalog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <main>
        <section className="hero-section">
          <div className="hero-photo" aria-hidden="true" />
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> LA PLATEFORME B2B AGROALIMENTAIRE</div>
            <h1>Le bon produit.<br /><span>Le bon partenaire.</span></h1>
            <p className="hero-description">
              Approvisionnez votre activité auprès de professionnels de confiance,
              partout en Algérie.
            </p>
            <div className="hero-actions">
              <button className="button" type="button" onClick={() => openCatalog()}>
                Découvrir les produits <ArrowRight size={18} />
              </button>
              <button className="button button--light" type="button" onClick={() => openCatalog()}>
                Trouver un fournisseur <ArrowUpRight size={17} />
              </button>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack" aria-hidden="true">
                <span>F</span><span>G</span><span>A</span><span><UsersRound size={14} /></span>
              </div>
              <p><strong>Un réseau professionnel</strong><br />au service de votre activité</p>
            </div>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon"><Handshake size={20} /></span>
            <span><strong>Des échanges directs</strong><br />entre professionnels</span>
          </div>
          <div className="hero-decoration" aria-hidden="true">DZ</div>
        </section>

        <section className="trust-strip" aria-label="Les engagements TAWRID">
          <div><ShieldCheck size={18} /><span>Des professionnels vérifiés</span></div>
          <div><Globe2 size={18} /><span>Un réseau 100% algérien</span></div>
          <div><Handshake size={18} /><span>Une relation directe</span></div>
          <div><LockKeyhole size={18} /><span>Vos échanges protégés</span></div>
        </section>

        <section className="section category-section" id="categories">
          <div className="section-heading">
            <div>
              <span className="section-kicker">EXPLOREZ LE RÉSEAU</span>
              <h2>Qu’achetez-vous aujourd’hui&nbsp;?</h2>
              <p>Parcourez les grandes familles de produits alimentaires.</p>
            </div>
            <button type="button" className="text-button" onClick={() => openCatalog()}>
              Voir le catalogue <ArrowRight size={16} />
            </button>
          </div>
          <div className="category-grid">
            {categories.map(({ name, icon: Icon, color }) => (
              <button
                type="button"
                className="category-card"
                key={name}
                onClick={() => openCatalog(name)}
              >
                <span className={`category-icon category-icon--${color}`}><Icon size={22} /></span>
                <span className="category-card-copy"><strong>{name}</strong><small>Explorer les offres</small></span>
                <ArrowUpRight className="category-arrow" size={18} />
              </button>
            ))}
          </div>
        </section>

        <section className="section how-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">SIMPLE ET PROFESSIONNEL</span>
              <h2>Votre approvisionnement, simplifié.</h2>
              <p>Une expérience conçue pour les réalités des professionnels algériens.</p>
            </div>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span><Search size={22} />
              <h3>Trouvez les bons produits</h3>
              <p>Explorez les offres et identifiez les partenaires adaptés à vos besoins.</p>
            </article>
            <article className="step-card">
              <span className="step-number">02</span><Handshake size={22} />
              <h3>Échangez en direct</h3>
              <p>Présentez votre besoin et prenez contact avec le professionnel.</p>
            </article>
            <article className="step-card">
              <span className="step-number">03</span><Check size={22} />
              <h3>Développez votre réseau</h3>
              <p>Centralisez vos démarches professionnelles sur une même plateforme.</p>
            </article>
          </div>
        </section>

        <section className="join-banner">
          <div className="join-banner-icon"><UsersRound size={23} /></div>
          <div>
            <span className="section-kicker">VOUS ÊTES PROFESSIONNEL ?</span>
            <h2>Faites grandir votre activité avec TAWRID.</h2>
            <p>Rejoignez le réseau et présentez votre activité aux bons partenaires.</p>
          </div>
          <button className="button button--white" type="button" onClick={() => openAuth("register")}>
            Rejoindre TAWRID <ArrowRight size={17} />
          </button>
        </section>
      </main>
      <Footer />
    </>
  );
}

function CatalogPage({ filters, setFilters, openAuth }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  const [query, setQuery] = useState(filters.search);
  const [activeFilters, setActiveFilters] = useState(filters);

  useEffect(() => {
    let active = true;
    fetchProducts(activeFilters)
      .then((result) => {
        if (active) setProducts(Array.isArray(result) ? result : result?.items || []);
      })
      .catch((error) => {
        if (active) {
          setProducts([]);
          setApiError(error);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeFilters]);

  const retryProducts = () => {
    setLoading(true);
    setApiError(null);
    setActiveFilters({ ...activeFilters });
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const nextFilters = { ...activeFilters, search: query.trim() };
    setLoading(true);
    setApiError(null);
    setFilters(nextFilters);
    setActiveFilters(nextFilters);
  };

  const changeFilter = (key, value) => {
    const nextFilters = { ...activeFilters, [key]: value };
    setLoading(true);
    setApiError(null);
    setFilters(nextFilters);
    setActiveFilters(nextFilters);
  };

  return (
    <>
      <main className="workspace-main">
        <div className="page-intro">
          <div>
            <span className="section-kicker">LE MARCHÉ TAWRID</span>
            <h1>Catalogue professionnel</h1>
            <p>Repérez les produits et partenaires qui font avancer votre activité.</p>
          </div>
          <button className="button" type="button" onClick={() => openAuth("register")}>
            Rejoindre le réseau <ArrowRight size={17} />
          </button>
        </div>
        <div className="catalog-layout">
          <aside className="filter-panel">
            <div className="filter-title"><Filter size={18} /><strong>Affiner la recherche</strong></div>
            <form onSubmit={submitSearch}>
              <label className="form-field" htmlFor="catalog-search">
                <span>Produit ou fournisseur</span>
                <span className="input-with-icon"><Search size={17} /><input id="catalog-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex. tomates fraîches" /></span>
              </label>
              <label className="form-field" htmlFor="catalog-category">
                <span>Catégorie</span>
                <span className="select-wrap">                <select id="catalog-category" value={activeFilters.category} onChange={(event) => changeFilter("category", event.target.value)}><option value="">Toutes les catégories</option>{categories.map(({ name }) => <option value={name} key={name}>{name}</option>)}</select><ChevronDown size={16} /></span>
              </label>
              <label className="form-field" htmlFor="catalog-wilaya">
                <span>Wilaya</span>
                <span className="select-wrap"><select id="catalog-wilaya" value={activeFilters.wilaya} onChange={(event) => changeFilter("wilaya", event.target.value)}>{wilayas.map((wilaya) => <option value={wilaya === "Toutes les wilayas" ? "" : wilaya} key={wilaya}>{wilaya}</option>)}</select><ChevronDown size={16} /></span>
              </label>
              <button className="button filter-submit" type="submit"><Search size={16} /> Rechercher</button>
            </form>
            <div className="filter-local-note"><Globe2 size={15} /> Recherche par wilaya en Algérie</div>
          </aside>
          <section className="catalog-results" aria-live="polite">
            <div className="results-heading">
              <div><h2>Offres disponibles</h2><p>{loading ? "Chargement des offres…" : `${products.length} offre${products.length === 1 ? "" : "s"}`}</p></div>
              <label className="sort-control" htmlFor="catalog-sort">Trier par <select id="catalog-sort" disabled><option>Pertinence</option></select><ChevronDown size={15} /></label>
            </div>
            {loading ? (
              <div className="loading-list" role="status" aria-label="Chargement des offres"><span /><span /><span /></div>
            ) : apiError ? (
              <ApiState
                title="Le catalogue n’est pas encore connecté"
                message={apiError.status === 404
                  ? "Les offres seront affichées ici dès que l’API produits sera disponible. Aucun produit de démonstration n’est présenté comme une offre réelle."
                  : apiError.message}
                onRetry={retryProducts}
              />
            ) : products.length === 0 ? (
              <ApiState title="Aucune offre pour le moment" message="Aucun produit ne correspond à ces critères. Modifiez la recherche ou revenez plus tard." />
            ) : (
              <div className="product-grid">
                {products.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="product-image">
                      {product.imageUrl ? <img src={product.imageUrl} alt={product.name} loading="lazy" /> : <Package size={32} />}
                      {product.category?.name && <span className="product-category">{product.category.name}</span>}
                    </div>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <p>{product.company?.name || "Professionnel TAWRID"}</p>
                      <div className="product-price">{Number(product.price).toLocaleString("fr-DZ")} <small>DA / {product.unit || "unité"}</small></div>
                      <button className="button button--outline button--full" type="button" onClick={() => openAuth("login")}>Demander des informations <ArrowRight size={15} /></button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function SupplierPage({ openAuth }) {
  const [profileSubmitting, setProfileSubmitting] = useState(false);
  const [profileMessage, setProfileMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const submitProfile = async (event) => {
    event.preventDefault();
    setProfileSubmitting(true);
    setProfileMessage(null);
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      await apiRequest("/companies", { method: "POST", body: values });
      setProfileMessage({ type: "success", text: "Votre profil professionnel a été envoyé." });
      form.reset();
    } catch (error) {
      setProfileMessage({ type: "error", text: error.message });
    } finally {
      setProfileSubmitting(false);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      await apiRequest("/products", {
        method: "POST",
        body: {
          ...values,
          price: Number(values.price),
          quantity: values.quantity ? Number(values.quantity) : undefined,
        },
      });
      setMessage({ type: "success", text: "Votre offre a été envoyée." });
      form.reset();
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <main className="workspace-main">
        <div className="page-intro">
          <div><span className="section-kicker">ESPACE PARTENAIRE</span><h1>Présentez votre activité</h1><p>Créez votre profil professionnel et partagez vos offres avec le réseau.</p></div>
          <span className="approval-badge"><ShieldCheck size={16} /> Compte vendeur soumis à validation</span>
        </div>
        <div className="supplier-layout">
          <aside className="supplier-side-card">
            <span className="supplier-side-icon"><Sprout size={24} /></span>
            <h2>Votre savoir-faire mérite d’être vu.</h2>
            <p>Complétez votre profil, puis présentez vos produits aux acheteurs professionnels du réseau TAWRID.</p>
            <div className="supplier-side-steps"><span><Check size={14} /> Profil professionnel</span><span><Check size={14} /> Offres produits</span><span><Clock3 size={14} /> Validation du compte</span></div>
            <button className="text-button" type="button" onClick={() => openAuth("register")}>Créer mon compte vendeur <ArrowRight size={15} /></button>
          </aside>
          <div className="supplier-forms">
            <section className="form-card">
              <div className="form-card-heading"><div><h2>Profil professionnel</h2><p>Présentez votre entreprise et votre activité.</p></div><span className="form-card-icon"><Building2 size={19} /></span></div>
              <form className="form-grid" onSubmit={submitProfile}>
                <Field label="Nom de l’entreprise" name="name" required placeholder="Votre entreprise" />
                <label className="form-field" htmlFor="company-business-type"><span>Secteur d’activité *</span><span className="select-wrap"><select id="company-business-type" name="businessType" required defaultValue=""><option value="" disabled>Choisir une activité</option>{accountTypes.map(({ value, label }) => <option value={value} key={value}>{label}</option>)}</select><ChevronDown size={16} /></span></label>
                <Field label="Adresse e-mail professionnelle" name="email" type="email" required placeholder="contact@entreprise.dz" />
                <Field label="Téléphone" name="phone" type="tel" required placeholder="+213 5XX XX XX XX" />
                <Field label="Wilaya / localisation" name="address" required placeholder="Ex. Blida, Algérie" />
                <Field label="N° d’immatriculation" name="registrationNumber" placeholder="Optionnel" />
                <label className="form-field form-field--wide" htmlFor="company-description"><span>Description de l’activité</span><textarea id="company-description" name="description" rows="3" placeholder="Présentez votre entreprise, votre savoir-faire et votre zone d’activité." /></label>
                {profileMessage && <p className={`form-message form-message--${profileMessage.type}`} role="status">{profileMessage.text}</p>}
                <div className="form-actions form-field--wide"><p><LockKeyhole size={14} /> Profil envoyé à l’API TAWRID.</p><button className="button" type="submit" disabled={profileSubmitting}>{profileSubmitting ? "Envoi…" : "Enregistrer mon profil"} <ArrowRight size={16} /></button></div>
              </form>
            </section>
            <section className="form-card">
              <div className="form-card-heading"><div><h2>Ajouter une offre</h2><p>Décrivez le produit que vous souhaitez proposer.</p></div><span className="form-card-icon"><Package size={19} /></span></div>
              <form className="form-grid" onSubmit={submit}>
                <Field label="Nom du produit" name="name" required placeholder="Ex. Tomates fraîches" />
                <label className="form-field" htmlFor="product-category"><span>Catégorie *</span><span className="select-wrap"><select id="product-category" name="category" required defaultValue=""><option value="" disabled>Choisir une catégorie</option>{categories.map(({ name }) => <option value={name} key={name}>{name}</option>)}</select><ChevronDown size={16} /></span></label>
                <Field label="Prix indicatif (DA)" name="price" type="number" min="0" step="0.01" required placeholder="0" />
                <label className="form-field" htmlFor="product-unit"><span>Unité de vente *</span><span className="select-wrap"><select id="product-unit" name="unit" required defaultValue="kg"><option value="kg">Kilogramme (kg)</option><option value="g">Gramme (g)</option><option value="L">Litre (L)</option><option value="unité">Unité / pièce</option><option value="caisse">Caisse</option><option value="carton">Carton</option><option value="sac">Sac</option><option value="paquet">Paquet</option><option value="pack">Pack</option><option value="palette">Palette</option></select><ChevronDown size={16} /></span></label>
                <Field label="Quantité disponible" name="quantity" type="number" min="0" step="0.01" placeholder="Indiquez le stock" />
                <Field label="Wilaya" name="wilaya" placeholder="Ex. Blida" />
                <label className="form-field form-field--wide" htmlFor="product-description"><span>Description</span><textarea id="product-description" name="description" rows="3" placeholder="Présentez votre produit, son origine ou ses conditions de vente." /></label>
                <Field label="Lien vers une photo" name="imageUrl" type="url" placeholder="https://" />
                {message && <p className={`form-message form-message--${message.type}`} role="status">{message.text}</p>}
                <div className="form-actions form-field--wide"><p><LockKeyhole size={14} /> Offre envoyée à l’API TAWRID.</p><button className="button" type="submit" disabled={submitting}>{submitting ? "Envoi…" : "Publier mon offre"} <ArrowRight size={16} /></button></div>
              </form>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function RequestsPage({ openAuth }) {
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  const loadRequests = () => {
    setLoading(true);
    setApiError(null);
    fetchRequests()
      .then(() => setApiError(null))
      .catch((error) => setApiError(error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let active = true;
    fetchRequests()
      .then(() => {
        if (active) setApiError(null);
      })
      .catch((error) => {
        if (active) setApiError(error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <main className="workspace-main requests-page">
        <div className="page-intro"><div><span className="section-kicker">VOTRE ACTIVITÉ</span><h1>Mes demandes</h1><p>Retrouvez ici le suivi de vos demandes d’approvisionnement.</p></div><button className="button button--light" type="button" onClick={() => openAuth("login")}><LogIn size={16} /> Se connecter</button></div>
        <section className="requests-card">
          <span className="requests-illustration"><Clock3 size={25} /></span>
          {loading ? <p className="requests-loading" role="status">Vérification de vos demandes…</p> : apiError ? (
            <ApiState
              title="Le suivi des demandes n’est pas encore disponible"
              message={apiError.status === 404
                ? "L’API de commandes et d’historique n’est pas encore implémentée. Aucune demande locale ou fictive ne sera affichée."
                : apiError.message}
              onRetry={loadRequests}
              compact
            />
          ) : <><h2>Connectez-vous pour suivre vos demandes</h2><p>Le suivi est associé à votre compte professionnel.</p><button className="button button--small" type="button" onClick={() => openAuth("login")}>Se connecter <ArrowRight size={15} /></button></>}
        </section>
        <div className="request-status-legend"><span><i className="status-dot status-dot--pending" /> En attente</span><span><i className="status-dot status-dot--accepted" /> Confirmée</span><span><i className="status-dot status-dot--done" /> Terminée</span></div>
      </main>
      <Footer />
    </>
  );
}

function AuthPage({ mode, openAuth, setView }) {
  const [accountType, setAccountType] = useState("ACHETEUR");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage("");
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
    const body = mode === "login"
      ? { email: values.email, password: values.password }
      : { ...values, accountType };

    try {
      const result = await apiRequest(endpoint, { method: "POST", body });
      if (result?.accessToken) setAccessToken(result.accessToken);
      setView("home");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <button className="auth-back" type="button" onClick={() => setView("home")}><ArrowLeft size={16} /> Retour à l’accueil</button>
      <section className="auth-card">
        <div className="auth-aside">
          <Logo onClick={() => setView("home")} />
          <span className="section-kicker">LE RÉSEAU DES PROS DE L’AGROALIMENTAIRE</span>
          <h1>{mode === "login" ? "Ravi de vous retrouver." : "Rejoignez le réseau."}</h1>
          <p>{mode === "login" ? "Connectez-vous à votre espace professionnel TAWRID." : "Créez votre compte et développez vos relations professionnelles."}</p>
          <div className="auth-assurance"><ShieldCheck size={18} /> Un espace pensé pour les professionnels algériens.</div>
        </div>
        <div className="auth-form-side">
          <div className="auth-form-heading"><span className="section-kicker">{mode === "login" ? "VOTRE ESPACE" : "INSCRIPTION PROFESSIONNELLE"}</span><h2>{mode === "login" ? "Connexion" : "Créer un compte"}</h2><p>{mode === "login" ? "Saisissez vos identifiants pour continuer." : "Commencez par vos informations de compte."}</p></div>
          <form onSubmit={submit}>
            {mode === "register" && (
              <>
                <fieldset className="account-type-fieldset">
                  <legend>Vous êtes…</legend>
                  <div className="account-type-grid">
                    {accountTypes.map(({ value, label, icon: Icon }) => (
                      <button type="button" key={value} className={`account-type${accountType === value ? " account-type--selected" : ""}`} aria-pressed={accountType === value} onClick={() => setAccountType(value)}>
                        <Icon size={18} /><span>{label}</span>{accountType === value && <Check size={14} />}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <Field label="Nom complet" name="fullName" required placeholder="Votre nom et prénom" autoComplete="name" />
                <Field label="Téléphone" name="phone" type="tel" placeholder="+213 5XX XX XX XX" autoComplete="tel" />
                {accountType === "ACHETEUR" && (
                  <Field label="Votre activité" name="businessType" required>
                    <span className="select-wrap"><select id="businessType" name="businessType" required defaultValue=""><option value="" disabled>Sélectionnez votre activité</option>{buyerProfiles.map(({ value, label }) => <option value={value} key={value}>{label}</option>)}</select><ChevronDown size={16} /></span>
                  </Field>
                )}
              </>
            )}
            <Field label="Adresse e-mail professionnelle" name="email" type="email" required placeholder="vous@entreprise.dz" autoComplete="email" />
            <Field label="Mot de passe" name="password" type="password" minLength={mode === "login" ? undefined : 8} required placeholder="8 caractères minimum" autoComplete={mode === "login" ? "current-password" : "new-password"} />
            {errorMessage && <p className="form-message form-message--error" role="alert">{errorMessage}</p>}
            <button className="button button--full auth-submit" type="submit" disabled={submitting}>{submitting ? "Veuillez patienter…" : mode === "login" ? "Se connecter" : "Créer mon compte"} <ArrowRight size={17} /></button>
            <p className="auth-security"><LockKeyhole size={14} /> Vos données sont transmises de façon sécurisée.</p>
          </form>
          <div className="auth-switch">{mode === "login" ? "Vous n’avez pas encore de compte ?" : "Vous avez déjà un compte ?"}{" "}<button type="button" onClick={() => openAuth(mode === "login" ? "register" : "login")}>{mode === "login" ? "Rejoindre TAWRID" : "Se connecter"}</button></div>
        </div>
      </section>
      <p className="auth-api-note"><CircleHelp size={15} /> L’inscription et la connexion seront disponibles dès la mise en service de l’API.</p>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#top" onClick={(event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}>
        <span className="brand-symbol">T</span>
        <span className="brand-name">tawrid<span>.</span></span>
      </a>
      <span>La plateforme qui rapproche les professionnels de l’agroalimentaire.</span>
      <small>© {new Date().getFullYear()} TAWRID · Algérie</small>
    </footer>
  );
}

export default function App() {
  const [view, setView] = useState("home");
  const [authMode, setAuthMode] = useState(null);
  const [filters, setFilters] = useState(initialProductFilters);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setView("auth");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigate = (nextView) => {
    setAuthMode(null);
    setView(nextView);
  };

  return (
    <div className="app-shell" id="top">
      <div className="topline"><span>La plateforme B2B de l’agroalimentaire en Algérie</span><span><Globe2 size={13} /> Algérie <ArrowDown size={12} /></span></div>
      {view !== "auth" && <Header view={view} setView={navigate} openAuth={openAuth} />}
      {view === "home" && <HomePage setView={navigate} openAuth={openAuth} setFilters={setFilters} />}
      {view === "catalog" && <CatalogPage filters={filters} setFilters={setFilters} openAuth={openAuth} />}
      {view === "supplier" && <SupplierPage openAuth={openAuth} />}
      {view === "requests" && <RequestsPage openAuth={openAuth} />}
      {view === "auth" && <AuthPage mode={authMode || "login"} openAuth={openAuth} setView={navigate} />}
      <div className="api-footer-note"><span className="api-status-dot" /> API TAWRID : <code>{getApiBaseUrl()}</code> · Les offres et demandes réelles s’afficheront lorsque les modules API seront disponibles.</div>
    </div>
  );
}
