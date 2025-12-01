export interface LaunchState {
  email: string;
  isSubmitting: boolean;
  isSuccess: boolean;
}

export interface HintState {
  text: string;
  isLoading: boolean;
  error: string | null;
}

export interface Subscriber {
  email: string;
  timestamp: string;
  userAgent?: string;
}

export type Language = 'en' | 'ar' | 'fr';

export type ViewState = 'landing' | 'login' | 'dashboard';