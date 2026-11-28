import { environment } from '../../../environments/environment';

export function photoUrl(photo?: string | null): string {
  if (!photo) return '';
  if (photo.startsWith('http') || photo.startsWith('data:')) return photo;
  const base = environment.apiUrl.replace(/\/api\/?$/, '');
  return base + (photo.startsWith('/') ? photo : '/storage/' + photo);
}
