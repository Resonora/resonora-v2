import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { HandpanRentalService, RENTAL_SUPABASE_CONFIG } from './handpan-rental.service';

describe('HandpanRentalService', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('requests and returns the public rental catalogue', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: RENTAL_SUPABASE_CONFIG, useValue: { url: 'https://example.supabase.co', publishableKey: 'public-key' } }],
    });
    const items = [{ id: 1, name: 'Amara', scale: 'D Amara', description: 'Klang', image_url: null, is_available: false, next_available_date: null }];
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => items });
    vi.stubGlobal('fetch', fetchMock);
    const signal = new AbortController().signal;

    await expect(TestBed.inject(HandpanRentalService).list(signal)).resolves.toEqual(items);
    const [url, options] = fetchMock.mock.calls[0];
    expect(url.pathname).toBe('/rest/v1/rental_handpans');
    expect(options.headers.apikey).toBe('public-key');
    expect(options.signal).toBe(signal);
  });

  it('rejects invalid catalogue data instead of treating it as an empty list', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: RENTAL_SUPABASE_CONFIG, useValue: { url: 'https://example.supabase.co', publishableKey: 'public-key' } }],
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [{ id: 1 }] }));

    await expect(TestBed.inject(HandpanRentalService).list(new AbortController().signal))
      .rejects.toThrow('invalid data');
  });
});
