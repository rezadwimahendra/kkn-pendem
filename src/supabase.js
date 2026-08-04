import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = () => {
  return Boolean(supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('https://'));
};

export const supabase = isSupabaseConfigured() 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

/**
 * Fetch all gallery items from Supabase table 'galeri'
 */
export async function fetchGallerySupabase() {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('galeri')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase galeri fetch error:', error);
      return null;
    }
    return data;
  } catch (e) {
    console.warn('Supabase connection error:', e);
    return null;
  }
}

/**
 * Insert a new gallery item to Supabase table 'galeri'
 */
export async function insertGallerySupabase(item) {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('galeri')
      .insert([
        {
          id: item.id || Date.now(),
          title: item.title,
          tag: item.tag,
          path: item.path
        }
      ])
      .select();

    if (error) throw error;
    return data;
  } catch (e) {
    console.error('Error inserting to Supabase galeri:', e);
    throw e;
  }
}

/**
 * Update an existing gallery item in Supabase table 'galeri'
 */
export async function updateGallerySupabase(id, item) {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('galeri')
      .update({
        title: item.title,
        tag: item.tag,
        path: item.path
      })
      .eq('id', id)
      .select();

    if (error) throw error;
    return data;
  } catch (e) {
    console.error('Error updating Supabase galeri:', e);
    throw e;
  }
}

/**
 * Delete a gallery item from Supabase table 'galeri'
 */
export async function deleteGallerySupabase(id) {
  if (!supabase) return null;
  try {
    const { error } = await supabase
      .from('galeri')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (e) {
    console.error('Error deleting from Supabase galeri:', e);
    throw e;
  }
}
