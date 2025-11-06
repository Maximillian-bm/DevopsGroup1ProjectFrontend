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
    let url = `${this.baseUrl}${endpoint}`;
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

  async getPlayerStats<T = unknown>(playerId: number): Promise<T> {
    return this.get<T>(`/${playerId}`);
  }

  async getClubInfo<T = unknown>(clubName: string): Promise<T> {
    return this.get<T>(`/${clubName}`);
  }

  async getPlayerWithClubLogo<T = unknown>(playerId: number): Promise<T> {
    return this.get<T>(`/${playerId}/with-logo`);
  }

  async getPlayerLeagueAndClub<T = unknown>(playerId: number): Promise<T> {
    return this.get<T>(`/${playerId}/statistics`);
  }

  async getLeagueInfo<T = unknown>(leagueName: string): Promise<T> {
    return this.get<T>(`/${leagueName}`);
  }
}

const apiService = new ApiService();

export default apiService;
