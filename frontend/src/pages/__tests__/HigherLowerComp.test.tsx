import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import HigherLowerComp from "../../components/HigherLowerComp";

describe("HigherLowerComp", () => {
  const basePlayers = [
    { name: "Player A", cost: 10, img: "" },
    { name: "Player B", cost: 20, img: "" },
  ];

  beforeEach(() => {
    vi.spyOn(Math, "random").mockReturnValue(0); // keep shuffle deterministic
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("increments score and shows correct overlay on right guess", async () => {
    render(<HigherLowerComp initialPlayers={basePlayers} disableShuffle />);
    await waitFor(() => screen.getByText("Player B"));

    fireEvent.click(screen.getByText(/Higher ⬆/));

    await waitFor(() => {
      expect(screen.getAllByText(/Correct!/).length).toBeGreaterThan(0);
      expect(screen.getByText(/^Score:\s*1$/)).toBeInTheDocument();
    });
  });

  test("shows game over overlay on wrong guess", async () => {
    render(<HigherLowerComp initialPlayers={basePlayers} disableShuffle />);
    await waitFor(() => screen.getByText("Player B"));

    fireEvent.click(screen.getByText(/Lower ⬇/));

    await waitFor(() => {
      expect(screen.getByText(/Game Over/i)).toBeInTheDocument();
      expect(screen.getByText(/Your Score: 0/)).toBeInTheDocument();
    });
  });
});
