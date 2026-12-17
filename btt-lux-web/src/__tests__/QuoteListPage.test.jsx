import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import QuoteListPage from "../pages/QuoteListPage";

vi.mock("../supabase", () => {
  const mockOrder = vi.fn(() =>
    Promise.resolve({
      data: [
        {
          id: "q1",
          city: "Douala",
          surface: 100,
          panel_count: 5,
          total_final: 50000,
          estimated_cost: 48000,
          status: "envoye",
          created_at: "2026-01-15T10:00:00Z",
        },
        {
          id: "q2",
          city: "Yaoundé",
          surface: 80,
          panel_count: 4,
          total_final: null,
          estimated_cost: 38000,
          status: "payé",
          created_at: "2026-01-10T14:30:00Z",
        },
      ],
      error: null,
    })
  );

  return {
    supabase: {
      from: vi.fn(() => ({
        select: vi.fn(() => ({
          order: mockOrder,
        })),
      })),
    },
  };
});

const renderWithRouter = (component) =>
  render(<MemoryRouter>{component}</MemoryRouter>);

describe("QuoteListPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("affiche la liste des devis de l'utilisateur", async () => {
    renderWithRouter(<QuoteListPage />);
    expect(await screen.findByText(/Mes devis/)).toBeInTheDocument();
    expect(await screen.findByText(/Douala/)).toBeInTheDocument();
    expect(await screen.findByText(/Yaoundé/)).toBeInTheDocument();
    expect(await screen.findByText(/50000\.00 €/)).toBeInTheDocument();
  });

  it("affiche un bouton Payer pour les devis non payés", async () => {
    renderWithRouter(<QuoteListPage />);
    await screen.findByText(/Payer/);
  });

  it("n'affiche pas de bouton Payer pour un devis déjà payé", async () => {
    // Le deuxième devis a status "payé", donc pas de bouton Payer pour lui
    renderWithRouter(<QuoteListPage />);
    await screen.findByText(/Payer/);
    const payerButtons = await screen.findAllByText(/Payer/);
    expect(payerButtons.length).toBe(1); // seulement le premier devis
  });
});