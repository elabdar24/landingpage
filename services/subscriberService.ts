
import { Subscriber } from '../types';

const API_URL = 'http://localhost:3001/api/subscribers';

/**
 * Adds a new subscriber.
 * Tries the backend API first, falls back to localStorage if API is unreachable.
 */
export const addSubscriber = async (email: string, userAgent: string): Promise<boolean> => {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, userAgent })
    });
    
    if (res.ok) return true;
    if (res.status === 400) throw new Error("Email already exists");
    throw new Error('Server error');
  } catch (e) {
    console.warn("Backend unavailable, using LocalStorage fallback:", e);
    
    // Fallback: LocalStorage
    try {
      const existing: Subscriber[] = JSON.parse(localStorage.getItem('waitlist') || '[]');
      // Simple duplicate check
      if (!existing.some(s => s.email === email)) {
        existing.push({
          email,
          timestamp: new Date().toISOString(),
          userAgent
        });
        localStorage.setItem('waitlist', JSON.stringify(existing));
      }
      return true;
    } catch (localError) {
      console.error("LocalStorage failed", localError);
      return false;
    }
  }
};

/**
 * Gets all subscribers.
 * Tries the backend API first, falls back to localStorage.
 */
export const getSubscribers = async (): Promise<Subscriber[]> => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Server error');
    return await res.json();
  } catch (e) {
    console.warn("Backend unavailable, using LocalStorage fallback:", e);
    return JSON.parse(localStorage.getItem('waitlist') || '[]');
  }
};

/**
 * Clears all subscribers.
 */
export const clearSubscribers = async (): Promise<boolean> => {
  try {
    const res = await fetch(API_URL, { method: 'DELETE' });
    if (res.ok) {
        // Also clear local just in case they switch modes
        localStorage.removeItem('waitlist');
        return true;
    }
    throw new Error('Server error');
  } catch (e) {
    console.warn("Backend unavailable, using LocalStorage fallback:", e);
    localStorage.removeItem('waitlist');
    return true;
  }
};
