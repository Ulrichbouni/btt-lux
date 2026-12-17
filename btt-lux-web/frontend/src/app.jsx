import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { supabase } from "./supabaseClient";
import {
  User,
  LogOut,
  Home,
  Plus,
  ShoppingCart,
  Calculator,
  FileText,
  ShieldCheck,
  Phone,
} from "lucide-react";

function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  return { user, loading };
}

function Navbar({ user }) {
  const navigate = useNavigate();

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-2 font-bold text-xl">
        <Home size={24} /> BTT-LUX
      </Link>
      <div className="flex items-center gap-4">
        <Link to="/catalogue" className="hover:underline">
          Catalogue
        </Link>
        <Link to="/calculateur" className="hover:underline">
          <Calculator size={16} /> Calculateur
        </Link>
        {user ? (
          <>
            <span className="hidden sm:inline">Bonjour {user.email}</span>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded text-sm"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-white text-blue-600 px-3 py-1.5 rounded hover:bg-gray-100 text-sm"
            >
              Connexion
            </Link>
            <Link
              to="/register"
              className="bg-white text-blue-600 px-3 py-1.5 rounded border border-blue-600 hover:bg-gray-100 text-sm"
            >
              S'inscrire
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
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
        <form onSubmit={handleSubmit} className="space-y-4">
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
            {loading ? "..." : "Se connecter"}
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

function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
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
        <form onSubmit={handleSubmit} className="space-y-4">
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
            {loading ? "..." : "S'inscrire"}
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

function CataloguePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        setProducts(data || []);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-20">Chargement...</div>;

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
              {Number(p.price_ttc || 0).toFixed(2)} € TTC
            </p>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
              {p.stock_status}
            </span>
          </div>
        ))}
        {products.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            Aucun produit.
          </p>
        )}
      </div>
    </div>
  );
}

function DevisPage({ user }) {
  const [form, setForm] = useState({
    city: "",
    address: "",
    surface: "",
    panels: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { error: err } = await supabase.from("quotes").insert({
      user_id: user.id,
      city: form.city,
      address: form.address,
      floor: 0,
      surface: parseFloat(form.surface) || 0,
      panel_count: parseInt(form.panels) || 0,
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
          ✅ Devis envoyé ! Nous revenons vers vous.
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
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Adresse</label>
            <input
              type="text"
              required
              className="w-full border p-2 rounded"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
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
                value={form.surface}
                onChange={(e) => setForm({ ...form, surface: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Panneaux</label>
              <input
                type="number"
                required
                className="w-full border p-2 rounded"
                value={form.panels}
                onChange={(e) => setForm({ ...form, panels: e.target.value })}
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 font-medium"
          >
            Envoyer le devis
          </button>
        </form>
      )}
      <p className="mt-4 text-center">
        <Link to="/catalogue" className="text-blue-600">
          ← Retour
        </Link>
      </p>
    </div>
  );
}

function CalculateurPage() {
  const [surface, setSurface] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const calculer = async () => {
    if (!surface) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: `Calcule le nombre de panneaux isolants nécessaires pour ${surface} m² avec une épaisseur standard de 80mm. Donne le prix estimé total en FCFA.`,
        }),
      });
      const data = await res.json();
      setResult(data.response || "Erreur de calcul");
    } catch (e) {
      setError("Erreur de connexion à l'IA");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Calculateur IA</h1>
      <div className="bg-white p-6 rounded-lg shadow space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Surface à isoler (m²)
          </label>
          <input
            type="number"
            className="w-full border p-2 rounded"
            value={surface}
            onChange={(e) => setSurface(e.target.value)}
          />
        </div>
        <button
          onClick={calculer}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Calcul..." : "Calculer avec l'IA"}
        </button>
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded">{error}</div>
        )}
        {result && (
          <div className="bg-blue-50 border border-blue-200 p-4 rounded">
            <p className="text-blue-800">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function PaiementPage({ user }) {
  const [montant, setMontant] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const payer = async () => {
    if (!montant) return;
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch("/api/mesomb/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: parseFloat(montant), user_id: user.id }),
      });
      const data = await res.json();
      setStatus(data.message || "Paiement initié");
      if (data.payment_url) {
        window.open(data.payment_url, "_blank");
      }
    } catch (e) {
      setStatus("Erreur paiement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Paiement MeSomb</h1>
      <div className="bg-white p-6 rounded-lg shadow space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Montant (FCFA)
          </label>
          <input
            type="number"
            className="w-full border p-2 rounded"
            value={montant}
            onChange={(e) => setMontant(e.target.value)}
          />
        </div>
        <button
          onClick={payer}
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "..." : "Payer avec Mobile Money"}
        </button>
        {status && (
          <div
            className={`p-3 rounded ${status.includes("succès") || status.includes("initi") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
          >
            {status}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        Chargement...
      </div>
    );

  return (
    <BrowserRouter>
      <div className="min-h-screen">
        {user && <Navbar user={user} />}
        <Routes>
          <Route
            path="/login"
            element={
              !user ? <LoginPage /> : <Navigate to="/catalogue" replace />
            }
          />
          <Route
            path="/register"
            element={
              !user ? <RegisterPage /> : <Navigate to="/catalogue" replace />
            }
          />
          <Route path="/" element={<Navigate to="/catalogue" replace />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route
            path="/devis"
            element={
              user ? (
                <DevisPage user={user} />
              ) : (
                <div className="text-center py-20">
                  Veuillez vous{" "}
                  <Link to="/login" className="text-blue-600">
                    connecter
                  </Link>
                </div>
              )
            }
          />
          <Route path="/calculateur" element={<CalculateurPage />} />
          <Route
            path="/paiement"
            element={
              user ? (
                <PaiementPage user={user} />
              ) : (
                <div className="text-center py-20">
                  Veuillez vous connecter.
                </div>
              )
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
