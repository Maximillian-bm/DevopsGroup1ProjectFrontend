import type {
	Player,
	LeagueInfo,
	PlayerSuggestion,
	TransferHistoryResponse,
	SimplePlayer,
	FootdleComparisonResponse,
	FootdleDailyPlayerInfo,
	FootdleGuessRequest,
	FootdleResetTimeInfo
} from './types';

class ApiService {
	baseUrl: string;
	timeout: number;

	constructor() {
		// Use environment variable if available, otherwise default to localhost
		// In Docker: VITE_API_BASE_URL=http://api:5000/api
		// In local dev: VITE_API_BASE_URL=http://localhost:5000/api (or use default)
		this.baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
		this.timeout = 10000;
	}

	async makeRequest<T = unknown>(endpoint: string, options: RequestInit = {}): Promise<T> {
		const url = `${this.baseUrl}${endpoint}`;
		console.log(this.baseUrl)
		const defaultOptions: RequestInit = {
			headers: {
				'Content-Type': 'application/json',
				'Accept': 'application/json',
			},
			mode: 'cors',
			credentials: 'omit',
		} as RequestInit;

		const config: RequestInit = {...defaultOptions, ...options};

		try {
			const response = await fetch(url, config);
			if (!response.ok) {
				const errorBody = await response.text().catch(() => "");
				const errorMessage = errorBody?.trim().length
					? `${response.statusText} - ${errorBody}`
					: response.statusText;
				throw new Error(`HTTP ${response.status}: ${errorMessage}`);
			}
			return await response.json();
		} catch (error) {
			console.error('API request failed:', error);
			throw error;
		}
	}

	async get<T = unknown>(endpoint: string): Promise<T> {
		return this.makeRequest<T>(endpoint, {method: 'GET'});
	}

	async post<T = unknown>(endpoint: string, data: unknown): Promise<T> {
		return this.makeRequest<T>(endpoint, {
			method: 'POST',
			body: JSON.stringify(data)
		});
	}

	async getPlayerStats(playerId: number): Promise<Player> {
		return this.get<Player>(`/players/${playerId}`);
	}

	async getPlayerWithClubLogo(playerId: number): Promise<Player> {
		return this.get<Player>(`/players/${playerId}/with-logo`);
	}

	async getPlayerLeagueAndClub(playerId: number): Promise<Player> {
		return await this.get<Player>(`/players/${playerId}/statistics`);
	}

	async getTransferHistory(playerId: number): Promise<TransferHistoryResponse> {
		return this.get<TransferHistoryResponse>(`/players/${playerId}/transfer-history`);
	}

	async getClubInfo<T = unknown>(clubName: string): Promise<T> {
		return this.get<T>(`/clubs/${clubName}`);
	}

	async getClubInfoById<T = unknown>(clubId: string): Promise<T> {
		return this.get<T>(`/clubs/byId/${clubId}`);
	}

	async getLeagueInfo(leagueId: number): Promise<LeagueInfo> {
		return this.get<LeagueInfo>(`/leagues/${leagueId}`);
	}

	async searchPlayerByName(name: string): Promise<Player> {
		return this.get<Player>(`/players/search?name=${encodeURIComponent(name)}`);
	}

	async searchPlayerSuggestions(name: string, limit = 5): Promise<PlayerSuggestion[]> {
		const params = new URLSearchParams({
			name,
			limit: limit.toString(),
		});

		return this.get<PlayerSuggestion[]>(`/players/search/suggestions?${params.toString()}`);
	}

	async getHigherLowerPlayers(): Promise<SimplePlayer[]> {
		return this.get<SimplePlayer[]>('/test');
	}

	// ==================== Footdle Game Endpoints ====================

	/**
	 * Submit a guess for today's Footdle game
	 * @param playerId The ID of the player being guessed
	 * @returns Comparison result between guessed player and correct player
	 */
	async submitFootdleGuess(playerId: number): Promise<FootdleComparisonResponse> {
		const request: FootdleGuessRequest = { playerId };
		return this.post<FootdleComparisonResponse>('/footdle/guess', request);
	}

	/**
	 * Get info about today's daily player (for admin/debugging)
	 * @returns Information about today's Footdle player
	 */
	async getDailyFootdlePlayer(): Promise<FootdleDailyPlayerInfo> {
		return this.get<FootdleDailyPlayerInfo>('/footdle/daily-player');
	}

	/**
	 * Get information about when the daily player will reset
	 * @returns Reset time information
	 */
	async getFootdleResetTime(): Promise<FootdleResetTimeInfo> {
		return this.get<FootdleResetTimeInfo>('/footdle/reset-time');
	}
}

const apiService = new ApiService();

export default apiService;
