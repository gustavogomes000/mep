import { getPhotoUrl, getMusicUrl } from './supabase';

describe('Supabase Helper Functions', () => {
  test('getPhotoUrl formats single-digit photo numbers with padded zeros', () => {
    const url = getPhotoUrl(5);
    expect(url).toBe('https://chubiwxlokwiwsyjbpan.supabase.co/storage/v1/object/public/fotos/foto-05.jpeg');
  });

  test('getPhotoUrl formats two-digit photo numbers correctly', () => {
    const url = getPhotoUrl(22);
    expect(url).toBe('https://chubiwxlokwiwsyjbpan.supabase.co/storage/v1/object/public/fotos/foto-22.jpeg');
  });

  test('getMusicUrl formats the music file URL correctly', () => {
    const url = getMusicUrl();
    expect(url).toBe('https://chubiwxlokwiwsyjbpan.supabase.co/storage/v1/object/public/musica/musica.mpeg');
  });
});
