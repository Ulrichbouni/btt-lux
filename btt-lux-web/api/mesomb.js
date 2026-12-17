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
    // TODO : Remplace par la vraie API MeSomb
    // Voici un exemple de structure (à adapter selon la doc MeSomb) :
    /*
    const mesombRes = await fetch('https://business.mesomb.com/api/payment', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.MESOMB_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: amount,
        currency: 'XAF',
        customer_id: user_id,
        callback_url: `${process.env.VERCEL_URL}/api/mesomb/webhook`
      })
    })
    const data = await mesombRes.json()
    */

    // Simulation pour mise en production immédiate :
    const paymentUrl = `https://business.mesomb.com/pay?amount=${amount}&user=${user_id}`;

    res.status(200).json({
      message: "Paiement initié avec MeSomb",
      payment_url: paymentUrl,
      amount: amount,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Endpoint : POST /api/mesomb/webhook
// MeSomb appelle cette URL après paiement
// export default async function webhook(req, res) { ... }
