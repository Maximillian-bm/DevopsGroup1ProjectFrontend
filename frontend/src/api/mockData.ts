import type { Player } from "./types";

/**
 * Mock player data for testing the Footdle game
 * Use these players before connecting to the real API
 */

export const mockPlayers: Player[] = [
  {
    id: 1,
    name: "Erling Haaland",
    logoUrl: "https://img.a.transfermarkt.technology/portrait/big/418560-1694609670.jpg",
    age: 24,
    height: "1.95m",
    nationality: "Norway",
    marketValue: "€200.00m",
    position: "Centre-Forward",
    club: {
      clubName: "Manchester City",
      clubID: "281",
      clubLogo: "https://tmssl.akamaized.net/images/wappen/head/281.png"
    },
    league: {
      leagueID: 1,
      leagueName: "Premier League",
      leagueLogo: "https://tmssl.akamaized.net/images/logo/header/gb1.png"
    },
    transfers: [
      {
        to: "Manchester City",
        fee: "€60.00m",
        from: "Borussia Dortmund",
        type: "Transfer",
        season: "22/23",
        marketValue: "€150.00m",
        transferDate: "Jul 1, 2022"
      }
    ],
    latestTransfer: {
      to: "Manchester City",
      fee: "€60.00m",
      from: "Borussia Dortmund",
      type: "Transfer",
      season: "22/23",
      marketValue: "€150.00m",
      transferDate: "Jul 1, 2022"
    }
  },
  {
    id: 2,
    name: "Kylian Mbappé",
    logoUrl: "https://img.a.transfermarkt.technology/portrait/big/342229-1682683695.jpg",
    age: 25,
    height: "1.78m",
    nationality: "France",
    marketValue: "€180.00m",
    position: "Left Winger",
    club: {
      clubName: "Real Madrid",
      clubID: "418",
      clubLogo: "https://tmssl.akamaized.net/images/wappen/head/418.png"
    },
    league: {
      leagueID: 2,
      leagueName: "LaLiga",
      leagueLogo: "https://tmssl.akamaized.net/images/logo/header/es1.png"
    },
    transfers: [
      {
        to: "Real Madrid",
        fee: "Free transfer",
        from: "Paris Saint-Germain",
        type: "Transfer",
        season: "24/25",
        marketValue: "€180.00m",
        transferDate: "Jul 1, 2024"
      }
    ],
    latestTransfer: {
      to: "Real Madrid",
      fee: "Free transfer",
      from: "Paris Saint-Germain",
      type: "Transfer",
      season: "24/25",
      marketValue: "€180.00m",
      transferDate: "Jul 1, 2024"
    }
  },
  {
    id: 3,
    name: "Kevin De Bruyne",
    logoUrl: "https://img.a.transfermarkt.technology/portrait/big/88755-1682683550.jpg",
    age: 33,
    height: "1.81m",
    nationality: "Belgium",
    marketValue: "€25.00m",
    position: "Attacking Midfield",
    club: {
      clubName: "Manchester City",
      clubID: "281",
      clubLogo: "https://tmssl.akamaized.net/images/wappen/head/281.png"
    },
    league: {
      leagueID: 1,
      leagueName: "Premier League",
      leagueLogo: "https://tmssl.akamaized.net/images/logo/header/gb1.png"
    },
    transfers: [
      {
        to: "Manchester City",
        fee: "€76.00m",
        from: "VfL Wolfsburg",
        type: "Transfer",
        season: "15/16",
        marketValue: "€55.00m",
        transferDate: "Aug 30, 2015"
      }
    ],
    latestTransfer: {
      to: "Manchester City",
      fee: "€76.00m",
      from: "VfL Wolfsburg",
      type: "Transfer",
      season: "15/16",
      marketValue: "€55.00m",
      transferDate: "Aug 30, 2015"
    }
  },
  {
    id: 4,
    name: "Vinicius Junior",
    logoUrl: "https://img.a.transfermarkt.technology/portrait/big/371998-1692880259.jpg",
    age: 24,
    height: "1.76m",
    nationality: "Brazil",
    marketValue: "€200.00m",
    position: "Left Winger",
    club: {
      clubName: "Real Madrid",
      clubID: "418",
      clubLogo: "https://tmssl.akamaized.net/images/wappen/head/418.png"
    },
    league: {
      leagueID: 2,
      leagueName: "LaLiga",
      leagueLogo: "https://tmssl.akamaized.net/images/logo/header/es1.png"
    },
    transfers: [
      {
        to: "Real Madrid",
        fee: "€46.00m",
        from: "CR Flamengo",
        type: "Transfer",
        season: "18/19",
        marketValue: "€20.00m",
        transferDate: "Jul 20, 2018"
      }
    ],
    latestTransfer: {
      to: "Real Madrid",
      fee: "€46.00m",
      from: "CR Flamengo",
      type: "Transfer",
      season: "18/19",
      marketValue: "€20.00m",
      transferDate: "Jul 20, 2018"
    }
  },
  {
    id: 5,
    name: "Robert Lewandowski",
    logoUrl: "https://img.a.transfermarkt.technology/portrait/big/38253-1682683062.jpg",
    age: 36,
    height: "1.85m",
    nationality: "Poland",
    marketValue: "€15.00m",
    position: "Centre-Forward",
    club: {
      clubName: "FC Barcelona",
      clubID: "131",
      clubLogo: "https://tmssl.akamaized.net/images/wappen/head/131.png"
    },
    league: {
      leagueID: 2,
      leagueName: "LaLiga",
      leagueLogo: "https://tmssl.akamaized.net/images/logo/header/es1.png"
    },
    transfers: [
      {
        to: "FC Barcelona",
        fee: "€45.00m",
        from: "Bayern Munich",
        type: "Transfer",
        season: "22/23",
        marketValue: "€45.00m",
        transferDate: "Jul 16, 2022"
      }
    ],
    latestTransfer: {
      to: "FC Barcelona",
      fee: "€45.00m",
      from: "Bayern Munich",
      type: "Transfer",
      season: "22/23",
      marketValue: "€45.00m",
      transferDate: "Jul 16, 2022"
    }
  },
  {
    id: 6,
    name: "Mohamed Salah",
    logoUrl: "https://img.a.transfermarkt.technology/portrait/big/148455-1667830074.jpg",
    age: 32,
    height: "1.75m",
    nationality: "Egypt",
    marketValue: "€55.00m",
    position: "Right Winger",
    club: {
      clubName: "Liverpool FC",
      clubID: "31",
      clubLogo: "https://tmssl.akamaized.net/images/wappen/head/31.png"
    },
    league: {
      leagueID: 1,
      leagueName: "Premier League",
      leagueLogo: "https://tmssl.akamaized.net/images/logo/header/gb1.png"
    },
    transfers: [
      {
        to: "Liverpool FC",
        fee: "€42.00m",
        from: "AS Roma",
        type: "Transfer",
        season: "17/18",
        marketValue: "€35.00m",
        transferDate: "Jul 1, 2017"
      }
    ],
    latestTransfer: {
      to: "Liverpool FC",
      fee: "€42.00m",
      from: "AS Roma",
      type: "Transfer",
      season: "17/18",
      marketValue: "€35.00m",
      transferDate: "Jul 1, 2017"
    }
  },
  {
    id: 7,
    name: "Jude Bellingham",
    logoUrl: "https://img.a.transfermarkt.technology/portrait/big/581678-1694609670.jpg",
    age: 21,
    height: "1.86m",
    nationality: "England",
    marketValue: "€180.00m",
    position: "Attacking Midfield",
    club: {
      clubName: "Real Madrid",
      clubID: "418",
      clubLogo: "https://tmssl.akamaized.net/images/wappen/head/418.png"
    },
    league: {
      leagueID: 2,
      leagueName: "LaLiga",
      leagueLogo: "https://tmssl.akamaized.net/images/logo/header/es1.png"
    },
    transfers: [
      {
        to: "Real Madrid",
        fee: "€103.00m",
        from: "Borussia Dortmund",
        type: "Transfer",
        season: "23/24",
        marketValue: "€120.00m",
        transferDate: "Jun 14, 2023"
      }
    ],
    latestTransfer: {
      to: "Real Madrid",
      fee: "€103.00m",
      from: "Borussia Dortmund",
      type: "Transfer",
      season: "23/24",
      marketValue: "€120.00m",
      transferDate: "Jun 14, 2023"
    }
  },
  {
    id: 8,
    name: "Harry Kane",
    logoUrl: "https://img.a.transfermarkt.technology/portrait/big/132098-1664436254.jpg",
    age: 31,
    height: "1.88m",
    nationality: "England",
    marketValue: "€90.00m",
    position: "Centre-Forward",
    club: {
      clubName: "Bayern Munich",
      clubID: "27",
      clubLogo: "https://tmssl.akamaized.net/images/wappen/head/27.png"
    },
    league: {
      leagueID: 3,
      leagueName: "Bundesliga",
      leagueLogo: "https://tmssl.akamaized.net/images/logo/header/l1.png"
    },
    transfers: [
      {
        to: "Bayern Munich",
        fee: "€100.00m",
        from: "Tottenham Hotspur",
        type: "Transfer",
        season: "23/24",
        marketValue: "€90.00m",
        transferDate: "Aug 12, 2023"
      }
    ],
    latestTransfer: {
      to: "Bayern Munich",
      fee: "€100.00m",
      from: "Tottenham Hotspur",
      type: "Transfer",
      season: "23/24",
      marketValue: "€90.00m",
      transferDate: "Aug 12, 2023"
    }
  }
];

/**
 * Get a random player from the mock data
 */
export function getRandomMockPlayer(): Player {
  const randomIndex = Math.floor(Math.random() * mockPlayers.length);
  return mockPlayers[randomIndex];
}

/**
 * Get a player by ID from mock data
 */
export function getMockPlayerById(id: number): Player | undefined {
  return mockPlayers.find(player => player.id === id);
}

/**
 * Search for players by name (case-insensitive partial match)
 */
export function searchMockPlayersByName(query: string): Player[] {
  const lowerQuery = query.toLowerCase();
  return mockPlayers.filter(player =>
    player.name.toLowerCase().includes(lowerQuery)
  );
}
