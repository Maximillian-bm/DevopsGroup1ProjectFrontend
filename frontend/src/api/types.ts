/**
 * TypeScript types for Football API Backend
 * Generated from C# models in backend/src/api/models and backend/src/db/models
 */

// ==================== Player Types ====================

/**
 * Simple player response from backend /test or /{playerId} endpoints
 */
export interface SimplePlayer {
  name: string;
  age: number;
  height: string;
  nationality: string;
  marketValue: string;
  position: string;
  club: string;
  league: string;
}

/**
 * Basic club information for a player
 */
export interface Club {
  clubName: string;
  clubID: string;
  clubLogo: string;
}

/**
 * League information
 */
export interface League {
  leagueID: number;
  leagueName: string;
  leagueLogo: string;
}

/**
 * Transfer record for a player
 */
export interface Transfer {
  to: string;
  fee: string;
  from: string;
  type: string;
  season: string;
  marketValue: string;
  transferDate: string;
}

/**
 * Complete player model with profile and transfer information
 * Returned by:
 * - GET /api/players/{playerId}
 * - GET /api/players/{playerId}/with-logo
 * - GET /api/players/{playerId}/statistics
 *
 * Note: Backend uses PascalCase (C#) but ASP.NET Core serializes to camelCase by default
 */
export interface Player {
  id: number;
  name: string;
  logoUrl: string;
  age: number;
  height: string;
  nationality: string;
  marketValue: string;
  position: string;
  club: Club;
  league: League;
  transfers: Transfer[];
  latestTransfer: Transfer | null;
}

/**
 * Lightweight search suggestion returned by /players/search/suggestions
 */
export interface PlayerSuggestion {
  id: number;
  name: string;
  fullName?: string;
  logoUrl?: string;
  score: number;
  displayName: string;
}

// ==================== Transfer History Types ====================

/**
 * Detailed club information with logo
 */
export interface ClubDetails {
  name: string;
  logo: string;
  id: string;
}

/**
 * Transfer record enriched with club logos and IDs
 */
export interface TransferWithClubLogos {
  season: string;
  transferDate: string;
  type: string;
  fee: string;
  marketValue: string;
  fromClub: ClubDetails;
  toClub: ClubDetails;
}

/**
 * Response for player transfer history with enriched club data
 * Returned by: GET /api/{playerId}/transfer-history
 */
export interface TransferHistoryResponse {
  playerId: number;
  playerName: string;
  transfers: TransferWithClubLogos[];
}

// ==================== League Types ====================

/**
 * Country information for a league
 */
export interface Country {
  code: string;
  name: string;
  logo: string;
}

/**
 * Season information
 */
export interface Season {
  season: number;
}

/**
 * Complete league information
 * Returned by: GET /api/{leagueId}
 */
export interface LeagueInfo {
  id: number;
  logo: string;
  name: string;
  seasons: Season[];
  country: Country;
}

// ==================== Advanced Player Statistics Types ====================

/**
 * Player position
 */
export interface PlayerPosition {
  main: string;
}

/**
 * Current club information for player profile
 */
export interface PlayerClub {
  current: string;
}

/**
 * Player profile information
 */
export interface PlayerProfile {
  club: PlayerClub;
  height: string;
  birthDate: string;
  birthPlace: string;
  citizenship: string;
  position: PlayerPosition;
}

/**
 * Market value record for a player
 */
export interface PlayerMarketValue {
  age: number;
  club: string;
  value: number;
  currency: string;
  recordedDate: string;
}

/**
 * Transfer information (alternative format)
 */
export interface PlayerTransfer {
  to: string;
  fee: string;
  from: string;
  type: string;
  season: string;
  marketValue: string;
  transferDate: string;
}

/**
 * Detailed player with extended profile
 * Alternative format from Highlightly API
 */
export interface FootballPlayer {
  id: number;
  name: string;
  fullName: string;
  profile: PlayerProfile;
  transfers: PlayerTransfer[];
  marketValue: PlayerMarketValue[];
}

/**
 * Competition statistics for a player
 */
export interface PlayerCompetitionStatistics {
  club: string;
  type: string;
  goals: number;
  league: string;
  season: string;
  assists: number;
  gamesPlayed: number;
  yellowCards: number;
  minutesPlayed: number;
}

/**
 * Club statistics
 */
export interface ClubStatistics {
  club: string;
}

/**
 * Profile for player statistics
 */
export interface PlayerStatisticsProfile {
  club: PlayerClub;
  height: string;
  birthDate: string;
  citizenship: string;
  position: PlayerProfile;
}

/**
 * Detailed player statistics including competition and club data
 */
export interface PlayerStatistics {
  id: number;
  name: string;
  fullName: string;
  profile: PlayerStatisticsProfile;
  perCompetition: PlayerCompetitionStatistics[];
  perClub: ClubStatistics[];
}

// ==================== API Error Response ====================

/**
 * Standard error response from the API
 */
export interface ApiError {
  message: string;
  statusCode?: number;
}

// ==================== Type Guards ====================

/**
 * Type guard to check if response is an error
 */
export function isApiError(response: unknown): response is ApiError {
  return (
    typeof response === 'object' &&
    response !== null &&
    'message' in response &&
    typeof (response as ApiError).message === 'string'
  );
}

/**
 * Type guard to check if a player has a latest transfer
 */
export function hasLatestTransfer(player: Player): player is Player & { latestTransfer: Transfer } {
  return player.latestTransfer !== null;
}

/**
 * Convert SimplePlayer to Player format for Footdle game
 */
export function convertSimplePlayerToPlayer(simplePlayer: SimplePlayer, id: number): Player {
  return {
    id: id,
    name: simplePlayer.name,
    logoUrl: "", // Not available in simple format
    age: simplePlayer.age,
    height: simplePlayer.height,
    nationality: simplePlayer.nationality,
    marketValue: simplePlayer.marketValue,
    position: simplePlayer.position,
    club: {
      clubName: simplePlayer.club,
      clubID: "",
      clubLogo: ""
    },
    league: {
      leagueID: 0,
      leagueName: simplePlayer.league,
      leagueLogo: ""
    },
    transfers: [],
    latestTransfer: null
  };
}

// ==================== Footdle Game Types ====================

/**
 * Comparison result for Footdle game
 */
export type ComparisonResult = "Match" | "Higher" | "Lower" | "NoMatch";

/**
 * Player comparison details for Footdle
 */
export interface FootdlePlayerComparison {
  nation: ComparisonResult;
  position: ComparisonResult;
  club: ComparisonResult;
  league: ComparisonResult;
  transfer: ComparisonResult;
  age: ComparisonResult;
  height: ComparisonResult;
  guessedNation: string;
  guessedPosition: string;
  guessedClub: string;
  guessedClubLogo?: string | null; // URL to club logo image (optional)
  guessedLeague: string;
  guessedLeagueLogo?: string | null; // URL to league logo image (optional)
  guessedTransferPrice: string;
  guessedAge: number | null;
  guessedHeight: number | null;
}

/**
 * Response from Footdle guess endpoint
 */
export interface FootdleComparisonResponse {
  isCorrect: boolean;
  correctPlayerId: number | null;
  comparison: FootdlePlayerComparison;
}

/**
 * Daily player info for Footdle (admin/debug)
 */
export interface FootdleDailyPlayerInfo {
  playerId: number;
  playerName: string;
  date: string;
}

/**
 * Request body for Footdle guess
 */
export interface FootdleGuessRequest {
  playerId: number;
}

/**
 * Reset time information for Footdle
 */
export interface FootdleResetTimeInfo {
  nextResetTime: string;
  millisecondsUntilReset: number;
  resetHourUtc: number;
}
