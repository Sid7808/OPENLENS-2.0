export interface LoginCredentials{
    email: string;
    password: string;
}

export interface AuthUser{
    id:string;
    email: string;
    name: string;
}

export interface AuthResponse {
    token: string;
    user: AuthUser;
}


const  API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
// Toggle mock mode via .env (VITE_USE_MOCK_AUTH=false) once backend is ready

const USE_MOCK_AUTH = import.meta.env.VITE_MOCK_AUTH !== 'false';
const TOKEN_KEY = 'openlens_token' ; 
const USER_KEY = 'opelens_user';


export const authService = {
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        if(USE_MOCK_AUTH) {
            return mockLogin(credentials);

        }
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(credentials),
        });
         if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Login Failed');
         }

         const data: AuthResponse = await response.json();
         localStorage.setItem(TOKEN_KEY, data.token);
         localStorage.setItem(USER_KEY, JSON.stringify(data.user));
         return data;
        },
        async loginWithGoogle() {
            if (USE_MOCK_AUTH) {
                const mockData: AuthResponse = {
                    token: 'mock-google-jwt-token',
                    user: {id: '1', email: 'google.user@openlens.ai', name: 'Google User'},
                };
                localStorage.setItem(TOKEN_KEY, mockData.token);
                localStorage.setItem(USER_KEY, JSON.stringify(mockData.user));
                return mockData;
        }

        window.location.href = `{API_BASE_URL}/auth/google`;
        },
        
        logout() {
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem(USER_KEY);

        },

        isAuthenticated(): boolean{
            return Boolean(localStorage.getItem(TOKEN_KEY));
        },

        getCurrentUser(): AuthUser | null {
            const raw  = localStorage.getItem(USER_KEY);
            return raw ?  (JSON.parse(raw)as AuthUser) : null;
        },        
};

/* ================= MOCK LOGIN HELPER ================= */

async function mockLogin({email, password }: LoginCredentials):
Promise<AuthResponse> {
    // Simulate network delay 
    await new Promise((resolve) => setTimeout(resolve, 600));
    if(email.toLowerCase() === 'unknown@company.com' || password.length < 6) {
        throw new Error('Invalid email or password');
    }
    const data: AuthResponse = {
        token: 'mock-jwt-openlens',
        user: {
            id: '1',
            email,
            name: email.split('@')[0],
        },
    };

    localStorage.setItem(TOKEN_KEY , data.token )
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    return data;
}