// Public Supabase client configuration (only anon key used on client)
const SUPABASE_URL = 'https://apksnqurndxqebndqwlk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_UtZOaY6rRyAzq4NseY5XkA_mEcR7WF3';

// Use sessionStorage so the session is scoped to the browser tab
const sessionStorageAdapter = {
    getItem: (key) => window.sessionStorage.getItem(key),
    setItem: (key, value) => window.sessionStorage.setItem(key, value),
    removeItem: (key) => window.sessionStorage.removeItem(key)
};

// Initialize Supabase client (relies on CDN script that exposes `supabase.createClient`)
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        persistSession: true,
        storage: sessionStorageAdapter,
        detectSessionInUrl: false
    }
});

// Expose globally as `supabase` for existing pages
window.supabase = _supabase;

// Helper: require authentication on a page. Redirects to index.html if no session.
// Usage: await requireAuth();
async function requireAuth() {
    try {
        const { data } = await _supabase.auth.getSession();
        const user = data?.session?.user || null;
        const isIndex = /(^|\/)index\.html$/.test(location.pathname) || location.pathname === '/' || location.pathname === '';
        if (!user && !isIndex) {
            location.href = 'index.html';
            throw new Error('Not authenticated');
        }
        return user;
    } catch (err) {
        // If any error, redirect (unless on index)
        const isIndex = /(^|\/)index\.html$/.test(location.pathname) || location.pathname === '/' || location.pathname === '';
        if (!isIndex) location.href = 'index.html';
        throw err;
    }
}

// Expose helper for pages
window.requireAuth = requireAuth;

function setClientProfile(profile) {
    try {
        window.sessionStorage.setItem('ateliercv_profile', JSON.stringify({
            id: profile.id,
            full_name: profile.full_name,
            role: profile.role
        }));
    } catch (err) {
        console.warn('sessionStorage error', err);
    }
}

function getClientProfile() {
    try {
        const raw = window.sessionStorage.getItem('ateliercv_profile');
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

async function requireAuthWithProfile() {
    const user = await requireAuth();
    let profile = getClientProfile();
    if (profile && profile.id === user.id) {
        return { user, profile };
    }
    const { data, error } = await _supabase.from('profiles').select('id,full_name,role').eq('id', user.id).single();
    if (error) {
        throw error;
    }
    setClientProfile(data);
    return { user, profile: data };
}

async function requireAdmin() {
    const { user, profile } = await requireAuthWithProfile();
    if (!profile || profile.role !== 'admin') {
        window.location.href = 'profil.html';
        throw new Error('Admin access required');
    }
    return { user, profile };
}

window.setClientProfile = setClientProfile;
window.getClientProfile = getClientProfile;
window.requireAuthWithProfile = requireAuthWithProfile;
window.requireAdmin = requireAdmin;
