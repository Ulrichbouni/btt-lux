import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { supabase } from "./supabase";
import {
  LogOut,
  User,
  Plus,
  Home,
  ShoppingCart,
  ChevronRight,
} from "lucide-react";

// ---------- Composant : Navbar ----------
function Navbar({ user }: { user: any }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md">
      <div className="flex items-center gap-2">
        <Home size={24} /> <span className="font-bold text-xl">BTT-LUX</span>
      </div>
      <div className="flex items-center gap-4">
        <Link to="/catalogue" className="hover:underline">
          Catalogue
        </Link>
        <Link to="/devis" className="hover:underline">
          Demander un devis
        </Link>
        {user ? (
          <>
            <span>Bonjour, {user.email}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm"
            >
              Déconnexion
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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error: err } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (err) {
      setError(err.message);
      setLoading(false);
      return;
    }
    navigate("/catalogue");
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
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full border p-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Mot de passe
            </label>
            <input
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

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error: err } = await supabase.auth.signUp({ email, password });
    if (err) {
      setError(err.message);
      setLoading(false);
      return;
    }
    navigate("/login");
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
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full border p-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Mot de passe
            </label>
            <input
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
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error) setProducts(data || []);
    setLoading(false);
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
        {products.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            Aucun produit pour le moment.
          </p>
        )}
      </div>
    </div>
  );
}

// ---------- Page : Devis ----------
function QuotePage({ user }: { user: any }) {
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [surface, setSurface] = useState("");
  const [panelCount, setPanelCount] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const { error: err } = await supabase.from("quotes").insert({
      user_id: user.id,
      city,
      address,
      floor: 0,
      surface: parseFloat(surface) || 0,
      panel_count: parseInt(panelCount) || 0,
      unit_price: 0,
      estimated_cost: 0,
      total_final: 0,
      status: "envoye",
    });
    if (err) {
      setError(err.message);
      return;
    }
    setSuccess(true);
    setTimeout(() => navigate("/catalogue"), 2000);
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
            <label className="block text-sm font-medium mb-1">Ville</label>
            <input
              type="text"
              required
              className="w-full border p-2 rounded"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Adresse</label>
            <input
              type="text"
              required
              className="w-full border p-2 rounded"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Surface (m²)
              </label>
              <input
                type="number"
                required
                className="w-full border p-2 rounded"
                value={surface}
                onChange={(e) => setSurface(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Nombre de panneaux
              </label>
              <input
                type="number"
                required
                className="w-full border p-2 rounded"
                value={panelCount}
                onChange={(e) => setPanelCount(e.target.value)}
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 font-medium"
          >
            Envoyer la demande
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

// ---------- Page : Protégée (vérifie connexion) ----------
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <div className="text-center py-20">Redirection...</div>;
  return <>{children}</>;
}

// ---------- Contexte d'authentification simple ----------
function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      },
    );
    return () => authListener?.subscription?.unsubscribe?.();
  }, []);

  return { user, loading };
}

// ---------- Application principale ----------
export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Chargement...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        {user && <Navbar user={user} />}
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
                <QuotePage user={user} />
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
        </Routes>
      </div>
    </BrowserRouter>
  );
}

// Petit composant Navigate manquant dans l'import ci-dessus, on l'ajoute :
import { Navigate } from "react-router-dom";
