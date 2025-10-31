class ApiService {
  baseUrl: string;
  fallbackUrl: string;
  timeout: number;

  constructor() {
    // Try HTTPS first, fallback to HTTP if needed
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
      console.log('Trying HTTPS endpoint:', url);
      console.log('Request config:', config);

      const response = await fetch(url, config);

      console.log('HTTPS Response:');
      console.log('- Status:', response.status);
      console.log('- StatusText:', response.statusText);
      console.log('- Headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('HTTPS Error response:', errorText);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const textResponse = await response.text();
        console.error('Non-JSON response:', textResponse);
        throw new Error('Response is not JSON');
      }

      const data = (await response.json()) as T;
      console.log('HTTPS Success:', data);
      return data;
    } catch (error: unknown) {
      console.error('HTTPS request failed:', error);

      // Try HTTP fallback
      url = `${this.fallbackUrl}${endpoint}`;
      console.log('Trying HTTP fallback:', url);

      try {
        const response = await fetch(url, config);

        console.log('HTTP Response:');
        console.log('- Status:', response.status);
        console.log('- Headers:', Object.fromEntries(response.headers.entries()));

        if (!response.ok) {
          const errorText = await response.text();
          console.error('HTTP Error response:', errorText);
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = (await response.json()) as T;
        console.log('HTTP Success:', data);
        return data;
      } catch (fallbackError: unknown) {
        console.error('HTTP fallback also failed:', fallbackError);
        // preserve original error messages when rethrowing
        const extractMessage = (e: unknown) => {
          if (e instanceof Error) return e.message;
          try {
            return JSON.stringify(e);
          } catch {
            return String(e);
          }
        };

        throw new Error(
          `Network error: Both HTTPS and HTTP requests failed. Backend: ${extractMessage(error)}, Fallback: ${extractMessage(fallbackError)}`
        );
      }
    }
  }

  async get<T = unknown>(endpoint: string): Promise<T> {
    return this.makeRequest<T>(endpoint, { method: 'GET' });
  }

  async getPlayerInfo<T = unknown>(player: { name: string }): Promise<T> {
    return this.get<T>(`/PlayerInfo/${player.name}`);
  }
}

// Create and export API service instance
const apiService = new ApiService();

export default apiService;

fetch('https://localhost:5000/api/test')
  .then(async response => {
    console.log('Status:', response.status);
    try {
      const data = await response.json();
      console.log('Fetched data:', data);
    } catch (err) {
      console.error('Failed to parse JSON:', err);
    }
  });
