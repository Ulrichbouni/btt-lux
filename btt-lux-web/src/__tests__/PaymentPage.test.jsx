import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PaymentPage from "../pages/PaymentPage";

// Mock de Supabase
vi.mock("../supabase", () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn(() =>
            Promise.resolve({
              data: {
                id: "q123",
                user_id: "u456",
                city: "Douala",
                surface: 100,
                panel_count: 5,
                total_final: 50000,
                estimated_cost: 48000,
              },
              error: null,
            })
          ),
        })),
      })),
      insert: vi.fn(() =>
        Promise.resolve({ data: null, error: null })
      ),
    })),
  },
}));

global.fetch = vi.fn();

const renderWithRouter = (component) =>
  render(<MemoryRouter>{component}</MemoryRouter>);

describe("PaymentPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("affiche le montant et le bouton de paiement", async () => {
    renderWithRouter(<PaymentPage quoteId="q123" />);
    await screen.findByText(/Paiement du devis/);
    await screen.findByText(/50000 €/);
    await screen.findByText(/Payer avec MeSomb/);
  });

  it("initie le paiement et affiche l'URL MeSomb", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        payment_url: "https://business.mesomb.com/pay?amount=50000&user=u456",
        reference: "PAY-q123",
      }),
    });

    renderWithRouter(<PaymentPage quoteId="q123" />);

    // Attendre la fin du chargement, puis cliquer sur "Payer avec MeSomb"
    await screen.findByText(/Payer avec MeSomb/);
    fireEvent.click(screen.getByText(/Payer avec MeSomb/));

    await screen.findByText(/Ouvrir le portail de paiement MeSomb/);
    expect(fetch).toHaveBeenCalledWith("/api/mesomb/payment", expect.anything());
  });
});