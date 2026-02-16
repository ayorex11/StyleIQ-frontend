import { defineStore } from 'pinia';
import api from '../services/api';
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user')) || null);
  const token = ref(localStorage.getItem('token') || null);
  const loading = ref(false);
  const error = ref(null);
  const router = useRouter();

  const isAuthenticated = computed(() => !!token.value);

  async function login(email, password) {
    loading.value = true;
    error.value = null;
    try {
      // 1. Get Token
      // Use URLSearchParams for OAuth2PasswordRequestForm compatibility if needed, 
      // but backend supports JSON via /login/json endpoint
      const response = await api.post('/users/login/json', { email, password });
      
      token.value = response.data.access_token;
      localStorage.setItem('token', token.value);

      // 2. Get User Profile
      const profileResponse = await api.get('/users/me');
      user.value = profileResponse.data;
      localStorage.setItem('user', JSON.stringify(user.value));
      
      return true;
    } catch (err) {
      error.value = err.response?.data?.detail || 'Login failed';
      return false;
    } finally {
      loading.value = false;
    }
  }

  async function register(full_name, email, password) {
    loading.value = true;
    error.value = null;
    try {
      await api.post('/users/register', { full_name, email, password });
      // Auto login after register? Or redirect to login.
      // For now, let's just return success
      return true;
    } catch (err) {
      error.value = err.response?.data?.detail || 'Registration failed';
      return false;
    } finally {
      loading.value = false;
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    // router.push('/login'); // Handled by component usually
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout
  };
});
