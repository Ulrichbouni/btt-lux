import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { supabase } from "./supabase";
import { Plus, Home } from "lucide-react";
import PaymentPage from "./pages/PaymentPage";
import QuoteListPage from "./pages/QuoteListPage";

// ---------- Composant : Navbar ----------
function Navbar({ user }) {
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLogoutError("");
    setLoggingOut(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setLogoutError(error.message);
        return;
      }
      navigate("/login");
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "Impossible de se déconnecter.",
      );
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md">
      <div className="flex items-center gap-2">
        <Home size={24} /> <span className="font-bold text-xl">BTT-LUX</span>
      </div>
      <div className="flex items-center gap-4">
        {logoutError && (
          <span role="alert" className="text-sm">
            Échec de la déconnexion : {logoutError}
          </span>
        )}
        <Link to="/catalogue" className="hover:underline">
          Catalogue
        </Link>
        <Link to="/devis" className="hover:underline">
          Demander un devis
        </Link>
        {user && (
          <Link to="/mes-devis" className="hover:underline">
            Mes devis
          </Link>
        )}
        {user ? (
          <>
            <span>Bonjour, {user.email}</span>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm"
            >
              {loggingOut ? "Déconnexion..." : "Déconnexion"}
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100"
            >
              Connexion
            </Link>
            <Link
              to="/register"
              className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100 border border-blue-600"
            >
              S'inscrire
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

// ---------- Page : Connexion ----------
function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { error: err } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (err) {
        setError(err.message);
        return;
      }
      navigate("/catalogue");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Connexion
        </h1>
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-medium mb-1"
            >
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              className="w-full border p-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium mb-1"
            >
              Mot de passe
            </label>
            <input
              id="login-password"
              type="password"
              required
              className="w-full border p-2 rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
          >
            {loading ? "Chargement..." : "Se connecter"}
          </button>
        </form>
        <p className="text-center text-sm mt-4">
          Pas de compte ?{" "}
          <Link to="/register" className="text-blue-600">
            Créez-en un
          </Link>
        </p>
      </div>
    </div>
  );
}

// ---------- Page : Inscription ----------
function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { error: err } = await supabase.auth.signUp({ email, password });
      if (err) {
        setError(err.message);
        return;
      }
      navigate("/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Créer un compte
        </h1>
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label
              htmlFor="register-email"
              className="block text-sm font-medium mb-1"
            >
              Email
            </label>
            <input
              id="register-email"
              type="email"
              required
              className="w-full border p-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="register-password"
              className="block text-sm font-medium mb-1"
            >
              Mot de passe
            </label>
            <input
              id="register-password"
              type="password"
              required
              className="w-full border p-2 rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
          >
            {loading ? "Chargement..." : "S'inscrire"}
          </button>
        </form>
        <p className="text-center text-sm mt-4">
          Déjà un compte ?{" "}
          <Link to="/login" className="text-blue-600">
            Connectez-vous
          </Link>
        </p>
      </div>
    </div>
  );
}

// ---------- Page : Catalogue ----------
function CataloguePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const { data, error: fetchError } = await supabase
        .from("products")
        .select(
          "id, name, category, thickness, price_ttc, stock_status, created_at",
        )
        .order("created_at", { ascending: false });
      if (fetchError) throw fetchError;
      setProducts(data || []);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Impossible de charger les produits.",
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading)
    return <div className="text-center py-20">Chargement des produits...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Catalogue Produits</h1>
        <Link
          to="/devis"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus size={18} /> Nouveau devis
        </Link>
      </div>

      {error && (
        <p role="alert" className="text-center text-red-700">
          Impossible de charger les produits : {error}
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="border p-4 rounded-lg bg-white hover:shadow-md transition"
          >
            <h3 className="font-bold text-lg">{p.name}</h3>
            <p className="text-gray-600 text-sm">{p.category || ""}</p>
            <p className="text-gray-600 text-sm">{p.thickness || ""}</p>
            <p className="font-bold text-blue-600 mt-2">
              {p.price_ttc?.toFixed(2) || 0} € TTC
            </p>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded inline-block">
              {p.stock_status}
            </span>
          </div>
        ))}
        {!error && products.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            Aucun produit pour le moment.
          </p>
        )}
      </div>
    </div>
  );
}

// ---------- Page : Devis ----------
function QuotePage() {
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [surface, setSurface] = useState("");
  const [panelCount, setPanelCount] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const surfaceValue = Number(surface);
    const panelCountValue = Number(panelCount);
    if (!Number.isFinite(surfaceValue) || surfaceValue <= 0) {
      setError("La surface doit être supérieure à zéro.");
      return;
    }
    if (!Number.isInteger(panelCountValue) || panelCountValue <= 0) {
      setError("Le nombre de panneaux doit être un entier supérieur à zéro.");
      return;
    }

    setSubmitting(true);
    try {
      const { error: submitError } = await supabase.from("quotes").insert({
        city,
        address,
        surface: surfaceValue,
        panel_count: panelCountValue,
      });
      if (submitError) throw submitError;
      setSuccess(true);
      setTimeout(() => navigate("/catalogue"), 2000);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Impossible d'envoyer la demande.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Demander un devis</h1>

      {success ? (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          ✅ Devis envoyé avec succès ! Nous revenons vers vous bientôt.
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow space-y-4"
        >
          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded">{error}</div>
          )}

          <div>
            <label
              htmlFor="quote-city"
              className="block text-sm font-medium mb-1"
            >
              Ville
            </label>
            <input
              id="quote-city"
              type="text"
              required
              className="w-full border p-2 rounded"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="quote-address"
              className="block text-sm font-medium mb-1"
            >
              Adresse
            </label>
            <input
              id="quote-address"
              type="text"
              required
              className="w-full border p-2 rounded"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="quote-surface"
                className="block text-sm font-medium mb-1"
              >
                Surface (m²)
              </label>
              <input
                id="quote-surface"
                type="number"
                min="0.1"
                step="any"
                required
                className="w-full border p-2 rounded"
                value={surface}
                onChange={(e) => setSurface(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="quote-panel-count"
                className="block text-sm font-medium mb-1"
              >
                Nombre de panneaux
              </label>
              <input
                id="quote-panel-count"
                type="number"
                min="1"
                step="1"
                required
                className="w-full border p-2 rounded"
                value={panelCount}
                onChange={(e) => setPanelCount(e.target.value)}
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 font-medium"
          >
            {submitting ? "Envoi en cours..." : "Envoyer la demande"}
          </button>
        </form>
      )}
      <p className="mt-4 text-center text-sm text-gray-500">
        <Link to="/catalogue" className="text-blue-600">
          ← Retour au catalogue
        </Link>
      </p>
    </div>
  );
}

// ---------- Contexte d'authentification simple ----------
function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let receivedAuthEvent = false;
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!active) return;
        receivedAuthEvent = true;
        setUser(session?.user ?? null);
        setError("");
        setLoading(false);
      },
    );

    supabase.auth
      .getSession()
      .then(({ data: { session }, error: sessionError }) => {
        if (!active || receivedAuthEvent) return;
        if (sessionError) {
          setError(sessionError.message);
        } else {
          setUser(session?.user ?? null);
        }
        setLoading(false);
      })
      .catch((sessionError) => {
        if (!active || receivedAuthEvent) return;
        setError(
          sessionError instanceof Error
            ? sessionError.message
            : "Impossible de vérifier la session.",
        );
        setLoading(false);
      });

    return () => {
      active = false;
      authListener?.subscription?.unsubscribe?.();
    };
  }, []);

  return { user, loading, error };
}

// ---------- Application principale ----------
export default function App() {
  const { user, loading, error } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Chargement...
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="flex items-center justify-center h-screen">
        Impossible de vérifier la session : {error}
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar user={user} />
        <Routes>
          <Route
            path="/login"
            element={!user ? <LoginPage /> : <Navigate to="/catalogue" />}
          />
          <Route
            path="/register"
            element={!user ? <RegisterPage /> : <Navigate to="/catalogue" />}
          />
          <Route path="/" element={<Navigate to="/catalogue" replace />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route
            path="/devis"
            element={
              user ? (
                <QuotePage />
              ) : (
                <div className="text-center py-20">
                  Veuillez vous{" "}
                  <Link to="/login" className="text-blue-600">
                    connecter
                  </Link>{" "}
                  pour demander un devis.
                </div>
              )
            }
          />
          <Route path="/mes-devis" element={<QuoteListPage />} />
          <Route path="/paiement/:id" element={<PaymentPage />} />
          <Route
            path="*"
            element={
              <div className="text-center py-20">
                <h1 className="text-2xl font-bold mb-4">Page introuvable</h1>
                <Link to="/catalogue" className="text-blue-600">
                  Retour au catalogue
                </Link>
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
