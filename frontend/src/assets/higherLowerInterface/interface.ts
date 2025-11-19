export interface HigherLowerPlayer {
  name: string;
  img: string;
  cost: number;
}

export const higherLowerPlaceholderImg = new URL(
  "../Crille.png",
  import.meta.url,
).href;

export const higherLowerPlayers: HigherLowerPlayer[] = [
  { name: "Erling Haaland", cost: 180, img: higherLowerPlaceholderImg },
  { name: "Jude Bellingham", cost: 150, img: higherLowerPlaceholderImg },
  { name: "Kylian Mbappe", cost: 190, img: higherLowerPlaceholderImg },
  { name: "Bukayo Saka", cost: 120, img: higherLowerPlaceholderImg },
  { name: "Pedri", cost: 110, img: higherLowerPlaceholderImg },
  { name: "Gavi", cost: 100, img: higherLowerPlaceholderImg },
  { name: "Declan Rice", cost: 120, img: higherLowerPlaceholderImg },
  { name: "Vinicius Junior", cost: 150, img: higherLowerPlaceholderImg },
];
