export interface HigherLowerPlayer {
  name: string;
  img: string;
  cost: number;
}

const placeholderImg = new URL("../Crille.png", import.meta.url).href;

export const higherLowerPlayers: HigherLowerPlayer[] = [
  { name: "Erling Haaland", cost: 180, img: placeholderImg },
  { name: "Jude Bellingham", cost: 150, img: placeholderImg },
  { name: "Kylian Mbappe", cost: 190, img: placeholderImg },
  { name: "Bukayo Saka", cost: 120, img: placeholderImg },
  { name: "Pedri", cost: 110, img: placeholderImg },
  { name: "Gavi", cost: 100, img: placeholderImg },
  { name: "Declan Rice", cost: 120, img: placeholderImg },
  { name: "Vinicius Junior", cost: 150, img: placeholderImg },
];
