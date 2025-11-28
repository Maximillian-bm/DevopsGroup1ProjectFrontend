import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../pages/Home";
import GameHub from "../pages/GameHub";
import HigherLower from "../pages/HigherLower";
import ImgGuess from "../pages/ImgGuess";
import Footdle from "../pages/Footdle";
import TransferPage from "../pages/TransferPage";

vi.mock("../../components/PageTitle", () => ({
  __esModule: true,
  default: ({ text }: { text: string }) => <h1>{text}</h1>,
}));

vi.mock("../../components/NavCircles", () => ({
  __esModule: true,
  default: () => <div data-testid="nav-circles" />,
}));

vi.mock("../../components/HigherLowerComp", () => ({
  __esModule: true,
  default: () => <div data-testid="higher-lower-comp" />,
}));

vi.mock("../../components/ImgGuessComp", () => ({
  __esModule: true,
  default: () => <div data-testid="img-guess-comp" />,
}));

vi.mock("../../components/footdle/GuessFootballer", () => ({
  __esModule: true,
  default: () => <div data-testid="guess-footballer" />,
}));

vi.mock("../../components/transfer/GuessTransfer", () => ({
  __esModule: true,
  default: ({ correctPlayer }: { correctPlayer: { name: string } }) => (
    <div data-testid="guess-transfer">Guess: {correctPlayer.name}</div>
  ),
}));

vi.mock("../../api/api", () => ({
  __esModule: true,
  default: {
    getFootdleResetTime: vi.fn().mockResolvedValue({
      nextResetTime: new Date(Date.now() + 10_000).toISOString(),
    }),
    getPlayerWithClubLogo: vi.fn().mockResolvedValue({
      id: 1,
      name: "Mock Player",
      logoUrl: "",
      age: 0,
      height: "",
      nationality: "",
      marketValue: "",
      position: "",
      club: { clubName: "", clubID: "", clubLogo: "" },
      league: { leagueID: 0, leagueName: "", leagueLogo: "" },
      transfers: [],
      latestTransfer: null,
    }),
    getTransferHistory: vi.fn().mockResolvedValue({
      playerId: 1,
      playerName: "Mock Player",
      transfers: [
        {
          season: "",
          transferDate: "",
          type: "",
          fee: "",
          marketValue: "",
          fromClub: { id: "1", name: "Club A", logo: "" },
          toClub: { id: "2", name: "Club B", logo: "" },
        },
      ],
    }),
  },
}));

describe("Page smoke tests", () => {
  test("Home renders play link", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText(/Play/i)).toBeInTheDocument();
  });

  test("GameHub lists game cards", () => {
    render(
      <MemoryRouter>
        <GameHub />
      </MemoryRouter>
    );
    expect(screen.getByText(/Games/i)).toBeInTheDocument();
    expect(screen.getAllByRole("link").length).toBeGreaterThanOrEqual(1);
  });

  test("HigherLower mounts game component", () => {
    render(
      <MemoryRouter>
        <HigherLower />
      </MemoryRouter>
    );
    expect(screen.getByText(/Higher or Lower/i)).toBeInTheDocument();
    expect(screen.getByTestId("higher-lower-comp")).toBeInTheDocument();
  });

  test("ImgGuess shows guess component", () => {
    render(
      <MemoryRouter>
        <ImgGuess />
      </MemoryRouter>
    );
    expect(screen.getByText(/Footdle/i)).toBeInTheDocument();
    expect(screen.getByTestId("img-guess-comp")).toBeInTheDocument();
  });

  test("Footdle renders countdown area", async () => {
    render(
      <MemoryRouter>
        <Footdle />
      </MemoryRouter>
    );
    await waitFor(() =>
      expect(screen.getByText(/Next player in/i)).toBeInTheDocument()
    );
    expect(screen.getByTestId("guess-footballer")).toBeInTheDocument();
  });

  test("TransferPage shows transfer game content", async () => {
    render(
      <MemoryRouter>
        <TransferPage />
      </MemoryRouter>
    );
    await waitFor(() =>
      expect(screen.getByTestId("guess-transfer")).toBeInTheDocument()
    );
    expect(screen.getByText(/Transfer Guessing Game/i)).toBeInTheDocument();
  });
});
