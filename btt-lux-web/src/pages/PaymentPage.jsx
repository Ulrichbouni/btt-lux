import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase";

/**
 * Page de paiement MeSomb.
 * Permet à l'utilisateur de payer un devis et d'enregistrer le paiement.
 */
export default function PaymentPage({ quoteId }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quote, setQuote] = useState(null);
  const [paymentInitiated, setPaymentInitiated] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState("");

  useEffect(() => {
    loadQuote();
  }, [quoteId]);

  async function loadQuote() {
    try {
      const { data, error: fetchError } = await supabase
        .from("quotes")
        .select("*")
        .eq("id", quoteId)
        .single();

      if (fetchError) throw fetchError;
      setQuote(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Impossible de charger le devis."
      );
    } finally {
      setLoading(false);
    }
  }

  async function initiatePayment() {
    if (!quote) return;

    setError("");
    try {
      const response = await fetch("/api/mesomb/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: quote.total_final || quote.estimated_cost || 0,
          user_id: quote.user_id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Échec du paiement");
      }

      setPaymentUrl(data.payment_url);
      setPaymentInitiated(true);

      // Enregistrer le paiement en attente dans Supabase
      await supabase.from("payments").insert({
        user_id: quote.user_id,
        quote_id: quote.id,
        method: "mesomb",
        amount: quote.total_final || quote.estimated_cost || 0,
        reference: data.reference || `PAY-${quote.id}`,
        status: "en_attente",
        payment_data: data,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors du paiement.");
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Chargement du devis...
      </div>
    );
  }

  if (error || !quote) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-700">{error || "Devis introuvable"}</h1>
        <Link to="/catalogue" className="text-blue-600 mt-4 inline-block">
          Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h1 className="text-2xl font-bold mb-4">Paiement du devis</h1>
        <p className="text-gray-600 mb-4">
          Devis #{quote.id.slice(0, 8)} — {quote.city}
        </p>
        <div className="bg-gray-50 p-4 rounded mb-6 space-y-2">
          <div className="flex justify-between">
            <span>Surface :</span>
            <span className="font-medium">{quote.surface} m²</span>
          </div>
          <div className="flex justify-between">
            <span>Panneaux :</span>
            <span className="font-medium">{quote.panel_count}</span>
          </div>
          <div className="flex justify-between text-blue-600 font-bold">
            <span>Montant total :</span>
            <span>{quote.total_final || quote.estimated_cost || 0} €</span>
          </div>
        </div>

        {!paymentInitiated ? (
          <button
            onClick={initiatePayment}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 disabled:opacity-50 font-medium"
          >
            {loading ? "Initialisation..." : "Payer avec MeSomb"}
          </button>
        ) : (
          <>
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
              ✅ Paiement initié avec MeSomb !
            </div>
            <a
              href={paymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 font-medium text-center inline-block"
            >
              Ouvrir le portail de paiement MeSomb
            </a>
            <p className="text-sm text-gray-500 text-center mt-4">
              Une fois le paiement effectué, vous serez redirigé automatiquement.
            </p>
            <button
              onClick={() => navigate("/catalogue")}
              className="mt-4 text-blue-600 hover:underline"
            >
              Retour au catalogue
            </button>
          </>
        )}
      </div>
    </div>
  );
}