import Cookies from 'js-cookie';

export async function apiFetch<T>(input: RequestInfo, init: RequestInit = {}): Promise<T> {
  const idToken = await (await import('firebase/auth')).getIdToken((await import('./firebase')).auth.currentUser!, true).catch(() => '');
  const currentRole = Cookies.get('current-role');
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}${input}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers || {}),
      ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
      ...(currentRole ? { 'x-current-role': currentRole } : {}),
    },
    credentials: 'include',
  });
  if (res.status === 401) {
    const { signOut } = await import('firebase/auth');
    const { auth } = await import('./firebase');
    await signOut(auth);
    if (typeof window !== 'undefined') window.location.href = '/login';
    throw new Error('Unauthorized');
  }
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}


