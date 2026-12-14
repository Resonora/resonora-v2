import { Injectable, InjectionToken, inject } from '@angular/core';

export interface RentalHandpan {
  id: number;
  name: string;
  scale: string;
  description: string;
  image_url: string | null;
  is_available: boolean;
  next_available_date: string | null;
}

export const RENTAL_SUPABASE_CONFIG = new InjectionToken('Rental Supabase configuration', {
  providedIn: 'root',
  factory: () => ({
    url: 'https://mfmlyujgmmylxtjwjtqe.supabase.co',
    publishableKey: 'sb_publishable_7eSWc14EeyQjYD6HSxXQwA_rYf0GrGA',
  }),
});

function isRentalHandpan(value: unknown): value is RentalHandpan {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item['id'] === 'number' &&
    typeof item['name'] === 'string' &&
    typeof item['scale'] === 'string' &&
    typeof item['description'] === 'string' &&
    (item['image_url'] === null || typeof item['image_url'] === 'string') &&
    typeof item['is_available'] === 'boolean' &&
    (item['next_available_date'] === null || typeof item['next_available_date'] === 'string')
  );
}

@Injectable({ providedIn: 'root' })
export class HandpanRentalService {
  private readonly config = inject(RENTAL_SUPABASE_CONFIG);

  async list(signal: AbortSignal): Promise<RentalHandpan[]> {
    if (!this.config.url || !this.config.publishableKey) {
      throw new Error('Supabase rental catalogue is not configured');
    }

    const url = new URL('/rest/v1/rental_handpans', this.config.url);
    url.searchParams.set('select', 'id,name,scale,description,image_url,is_available,next_available_date');
    url.searchParams.set('order', 'name.asc');
    const response = await fetch(url, {
      headers: {
        apikey: this.config.publishableKey,
      },
      signal,
    });
    if (!response.ok) {
      throw new Error(`Supabase rental catalogue returned HTTP ${response.status}`);
    }
    const data: unknown = await response.json();
    if (!Array.isArray(data) || !data.every(isRentalHandpan)) {
      throw new Error('Supabase rental catalogue returned invalid data');
    }
    return data;
  }
}
