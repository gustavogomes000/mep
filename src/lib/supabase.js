import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://chubiwxlokwiwsyjbpan.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNodWJpd3hsb2t3aXdzeWpicGFuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExNTk4ODksImV4cCI6MjA5NjczNTg4OX0.4fMnNN8cQWwOP2pYAVJHqi-e43w9BRwwmDAx98Jrpfw';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Get public URL for a file in Supabase Storage
 */
export function getPublicUrl(bucket, path) {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

/**
 * List all files in a bucket folder
 */
export async function listFiles(bucket, folder = '') {
  const { data, error } = await supabase.storage.from(bucket).list(folder, {
    limit: 100,
    sortBy: { column: 'name', order: 'asc' },
  });
  if (error) {
    console.error('Error listing files:', error);
    return [];
  }
  return data;
}

/**
 * Photo categories for the Netflix-style carousels
 */
export const photoCategories = [
  {
    id: 'destaques',
    title: '🔥 Em Alta: Nossos Melhores Momentos',
    photos: [1, 3, 5, 7, 10, 14, 17, 20, 22, 25],
  },
  {
    id: 'aventuras',
    title: '🌊 Aventuras Juntos',
    photos: [2, 4, 6, 8, 11, 13, 16],
  },
  {
    id: 'momentos',
    title: '💑 Momentos a Dois',
    photos: [9, 12, 15, 18, 21, 23, 24],
  },
  {
    id: 'sorrisos',
    title: '😊 Sorrisos que Iluminam',
    photos: [1, 5, 10, 14, 17, 20, 25],
  },
  {
    id: 'timeline',
    title: '💖 Nossa História de Amor',
    photos: Array.from({ length: 25 }, (_, i) => i + 1),
  },
];

/**
 * Get photo URL from Supabase Storage
 */
export function getPhotoUrl(photoNumber) {
  const paddedNum = String(photoNumber).padStart(2, '0');
  return getPublicUrl('fotos', `foto-${paddedNum}.jpeg`);
}

/**
 * Get music URL from Supabase Storage
 */
export function getMusicUrl() {
  return getPublicUrl('musica', 'musica.mpeg');
}
