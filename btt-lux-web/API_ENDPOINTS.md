# Documentation des endpoints API BTT-LUX

Tous les endpoints sont des fonctions serverless (Vercel / Netlify Functions) situées dans le dossier `api/`.

---

## POST /api/health
Vérifie que l'API est en ligne.

**Requête :** aucun corps requis  
**Réponse :**
```json
{ "status": "ok" }
```

---

## POST /api/gemini
Interroge l'IA Gemini pour obtenir une réponse textuelle.

**Corps de la requête :**
```json
{ "question": "string" }
```

**Réponse :**
```json
{ "response": "string" }
```

**Erreurs possibles :**
- `405` : Méthode non autorisée
- `500` : Clé IA manquante ou erreur d'appel à l'API Google

**Variable d'environnement requise :** `GEMINI_API_KEY`

---

## POST /api/mesomb/payment
Initiate un paiement MeSomb pour un devis.

**Corps de la requête :**
```json
{ "amount": number, "user_id": string }
```

**Réponse (succès) :**
```json
{
  "message": "Paiement initié avec MeSomb",
  "payment_url": "https://business.mesomb.com/pay?amount=...&user=...",
  "amount": number
}
```

**Réponse (erreur) :**
- `405` : Méthode non autorisée
- `400` : Montant et user_id requis
- `500` : Erreur interne

**Variable d'environnement requise :** `MESOMB_API_KEY`

> ⚠️ Actuellement en mode simulation. L'URL de paiement est générée localement. Pour la production, décommentez le bloc d'appel à l'API MeSomb dans `api/mesomb.js` et adaptez selon leur documentation officielle.

---

## Variables d'environnement requises

| Variable | Description | Obligatoire |
|----------|-------------|-------------|
| `VITE_SUPABASE_URL` | URL du projet Supabase | Oui |
| `VITE_SUPABASE_ANON_KEY` | Clé publique anonyme Supabase | Oui |
| `GEMINI_API_KEY` | Clé API Google Gemini | Non (IA désactivée sinon) |
| `MESOMB_API_KEY` | Clé API MeSomb | Non (paiement simulé sinon) |

---