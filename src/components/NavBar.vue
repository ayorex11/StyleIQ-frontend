<template>
  <nav class="fixed top-0 w-full z-50 transition-all duration-300" :class="isScrolled ? 'bg-black/20 backdrop-blur-md border-b border-white/5' : 'bg-transparent'">
    <div class="container mx-auto px-6 py-4 flex justify-between items-center">
      <router-link to="/" class="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent hover:scale-105 transition-transform">
        StyleIQ
      </router-link>

      <div class="hidden md:flex items-center gap-8">
        <router-link to="/" class="text-sm font-medium text-gray-300 hover:text-white transition-colors">Home</router-link>
        <template v-if="auth.isAuthenticated">
          <router-link to="/analysis" class="text-sm font-medium text-gray-300 hover:text-white transition-colors">Analysis</router-link>
          <div class="relative group">
             <button class="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                {{ auth.user?.full_name || 'Account' }}
                <ChevronDown class="w-4 h-4" />
             </button>
             <div class="absolute right-0 mt-2 w-48 py-2 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                <a @click="handleLogout" class="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white cursor-pointer">Sign Out</a>
             </div>
          </div>
        </template>
        <template v-else>
           <router-link to="/login" class="text-sm font-medium text-gray-300 hover:text-white transition-colors">Sign In</router-link>
           <router-link to="/register">
             <GlassButton variant="primary" class="!py-2 !px-4 text-xs">Get Started</GlassButton>
           </router-link>
        </template>
      </div>

      <!-- Mobile Menu Button (Placeholder) -->
      <button class="md:hidden text-white">
        <Menu class="w-6 h-6" />
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import GlassButton from './ui/GlassButton.vue';
import { Menu, ChevronDown } from 'lucide-vue-next';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const router = useRouter();
const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

const handleLogout = () => {
  auth.logout();
  router.push('/login');
};

onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>
