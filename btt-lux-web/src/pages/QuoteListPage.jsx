import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase";

/**
 * Page "Mes devis" : liste tous les devis de l'utilisateur connecté.
 * Permet d'accéder au détail ou au paiement d'un devis.
 */
export default function QuoteListPage() {
  const navigate = useNavigate();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchQuotes();
  }, []);

  async function fetchQuotes() {
    try {
      const { data, error: fetchError } = await supabase
        .from("quotes")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;
      setQuotes(data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Impossible de charger les devis."
      );
    } finally {
      setLoading(false);
    }
  }

  function formatDate(dateString) {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("fr-FR");
  }

  function formatPrice(value) {
    if (value == null) return "—";
    return value.toFixed(2) + " €";
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Chargement de vos devis...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-700">{error}</h1>
        <Link to="/catalogue" className="text-blue-600 mt-4 inline-block">
          Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mes devis</h1>
        <Link
          to="/devis"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Nouveau devis
        </Link>
      </div>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>
      )}

      {quotes.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <p className="text-gray-500">Aucun devis pour le moment.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 font-semibold text-gray-600">ID</th>
                <th className="p-4 font-semibold text-gray-600">Ville</th>
                <th className="p-4 font-semibold text-gray-600">Surface</th>
                <th className="p-4 font-semibold text-gray-600">Panneaux</th>
                <th className="p-4 font-semibold text-gray-600">Total</th>
                <th className="p-4 font-semibold text-gray-600">Statut</th>
                <th className="p-4 font-semibold text-gray-600">Date</th>
                <th className="p-4 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q) => (
                <tr key={q.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-900">
                    #{q.id.slice(0, 8)}
                  </td>
                  <td className="p-4 text-sm">{q.city}</td>
                  <td className="p-4 text-sm">{q.surface} m²</td>
                  <td className="p-4 text-sm">{q.panel_count}</td>
                  <td className="p-4 text-sm font-medium">
                    {formatPrice(q.total_final || q.estimated_cost)}
                  </td>
                  <td className="p-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        q.status === "payé"
                          ? "bg-green-100 text-green-700"
                          : q.status === "envoye"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {q.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-600">{formatDate(q.created_at)}</td>
                  <td className="p-4 text-sm">
                    <div className="flex gap-2">
                      {q.status !== "payé" && (
                        <button
                          onClick={() => navigate(`/paiement/${q.id}`)}
                          className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
                        >
                          Payer
                        </button>
                      )}
                      <Link
                        to={`/devis/${q.id}`}
                        className="px-3 py-1 text-blue-600 text-xs hover:underline"
                      >
                        Détails
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}