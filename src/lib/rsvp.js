import { supabase } from './supabase.js';

// Table "rsvps": id, phone_number, guest_name, attendance ('yes' | 'no'), guest_count, wishes
// Returns { ok: true } or { ok: false, reason }.
export async function saveRsvp({ name, phone, attending, guests, wish }) {
  if (!supabase) return { ok: false, reason: 'not-configured' };

  const { error } = await supabase.from('rsvps').insert({
    guest_name: name.trim(),
    phone_number: phone.trim(),
    attendance: attending ? 'yes' : 'no',
    guest_count: attending ? guests : 1, // table requires 1-10; count only rows where attendance = 'yes'
    wishes: wish.trim() || null,
  });

  if (error) {
    if (error.code === '23505') return { ok: false, reason: 'duplicate' }; // phone number already replied
    console.error('RSVP save failed', error);
    return { ok: false, reason: 'error' };
  }
  return { ok: true };
}