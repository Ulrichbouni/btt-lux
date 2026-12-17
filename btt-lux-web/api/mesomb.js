// Endpoint : POST /api/mesomb/payment
// Cuerpo : { amount: number, user_id: string }
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  const { amount, user_id } = req.body;

  if (!amount || !user_id) {
    return res.status(400).json({ error: "Montant et user_id requis" });
  }

  try {
    const apiKey = process.env.MESOMB_API_KEY;

    // Intégration réelle MeSomb (à activer avec MESOMB_API_KEY)
    if (apiKey) {
      const mesombRes = await fetch(
        "https://business.mesomb.com/api/payment",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: amount,
            currency: "XAF",
            customer_id: user_id,
            callback_url: `${process.env.VERCEL_URL || ""}/api/mesomb/webhook`,
          }),
        }
      );

      const data = await mesombRes.json();

      if (!mesombRes.ok) {
        return res
          .status(mesombRes.status || 500)
          .json({ error: data.error || "Erreur API MeSomb" });
      }

      return res.status(200).json({
        message: "Paiement initié avec MeSomb",
        payment_url: data.payment_url || data.url || data.redirect_url,
        amount: amount,
        reference: data.reference || data.transaction_id,
        transaction_id: data.transaction_id,
      });
    }

    // Fallback simulation (développement sans clé API)
    const paymentUrl = `https://business.mesomb.com/pay?amount=${amount}&user=${user_id}`;

    res.status(200).json({
      message: "Paiement initié avec MeSomb (mode simulation)",
      payment_url: paymentUrl,
      amount: amount,
      reference: `SIM-${Date.now()}`,
      simulation: true,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Endpoint : POST /api/mesomb/webhook
// MeSomb appelle cette URL après paiement
export default async function webhook(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  try {
    const { reference, status, transaction_id, amount } = req.body;

    if (!reference) {
      return res.status(400).json({ error: "Référence manquante" });
    }

    // Mettre à jour le paiement dans Supabase (côté serveur avec service_role)
    // À adapter selon votre configuration Supabase admin
    res.status(200).json({
      message: "Webhook reçu",
      reference: reference,
      status: status || "en_attente",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
