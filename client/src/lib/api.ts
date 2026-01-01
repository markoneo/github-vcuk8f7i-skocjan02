export interface User {
  id: number;
  email: string;
}

export interface AuthResponse {
  user: User;
}

export interface BookingData {
  pickupLocation: string;
  phoneNumber: string;
  date: string;
  time: string;
  passengers: number;
  vehicleType: string;
  price: string;
}

export interface QuoteData {
  address: string;
  people: number;
  date: string;
  time: string;
  email: string;
  phone: string;
}

class ApiClient {
  private baseUrl = '/api';

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  async signup(email: string, password: string): Promise<AuthResponse> {
    return this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async signin(email: string, password: string): Promise<AuthResponse> {
    return this.request('/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async signout(): Promise<{ message: string }> {
    return this.request('/auth/signout', {
      method: 'POST',
    });
  }

  async getUser(): Promise<AuthResponse> {
    return this.request('/auth/me');
  }

  async createBooking(booking: BookingData): Promise<{ booking: any }> {
    return this.request('/bookings', {
      method: 'POST',
      body: JSON.stringify(booking),
    });
  }

  async getBookings(): Promise<{ bookings: any[] }> {
    return this.request('/bookings');
  }

  async createQuote(quote: QuoteData): Promise<{ quote: any }> {
    return this.request('/quotes', {
      method: 'POST',
      body: JSON.stringify(quote),
    });
  }

  async createCheckoutSession(data: {
    amount: number;
    success_url: string;
    cancel_url: string;
  }): Promise<{ sessionId: string; url: string }> {
    return this.request('/stripe/create-checkout-session', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export const api = new ApiClient();