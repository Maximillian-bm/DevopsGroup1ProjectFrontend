import type {Player, LeagueInfo, TransferHistoryResponse} from './types';

class ApiService {
  baseUrl: string;
  fallbackUrl: string;
  timeout: number;

  constructor() {
    this.baseUrl = 'https://localhost:5000/api';
    this.fallbackUrl = 'https://localhost:5001/api';
    this.timeout = 10000;
  }

  async makeRequest<T = unknown>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      mode: 'cors',
      credentials: 'omit',
    } as RequestInit;

    const config: RequestInit = { ...defaultOptions, ...options };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('HTTPS request failed:', error);
      throw error;
    }
  }

  async get<T = unknown>(endpoint: string): Promise<T> {
    return this.makeRequest<T>(endpoint, { method: 'GET' });
  }

  async getPlayerStats(playerId: number): Promise<Player> {
    return this.get<Player>(`/${playerId}`);
  }

  async getClubInfo<T = unknown>(clubName: string): Promise<T> {
    return this.get<T>(`/${clubName}`);
  }

  async getPlayerWithClubLogo(playerId: number): Promise<Player> {
    return this.get<Player>(`/${playerId}/with-logo`);
  }

  async getPlayerLeagueAndClub(playerId: number): Promise<Player> {
    return this.get<Player>(`/${playerId}/statistics`);
  }

  async getLeagueInfo(leagueName: string): Promise<LeagueInfo> {
    return this.get<LeagueInfo>(`/${leagueName}`);
  }

  async getTransferHistory(playerId: number): Promise<TransferHistoryResponse> {
    return this.get<TransferHistoryResponse>(`/${playerId}/transfer-history`);
  }
}

const apiService = new ApiService();

export default apiService;
