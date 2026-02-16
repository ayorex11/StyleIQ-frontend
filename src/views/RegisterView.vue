<template>
  <div class="container mx-auto px-6 py-20 flex justify-center items-center min-h-[80vh]">
    <GlassCard class="w-full max-w-md p-8 sm:p-10 space-y-8 relative overflow-hidden">
      <!-- Glow effect -->
      <div class="absolute -bottom-20 -left-20 w-40 h-40 bg-pink-500/30 rounded-full blur-3xl"></div>
      
      <div class="text-center space-y-2">
        <h2 class="text-3xl font-bold">Create Account</h2>
        <p class="text-gray-400">Join StyleIQ to discover your look</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-6">
        <GlassInput 
          v-model="fullName" 
          type="text" 
          placeholder="John Doe" 
          label="Full Name" 
          required 
        />

        <GlassInput 
          v-model="email" 
          type="email" 
          placeholder="name@example.com" 
          label="Email Address" 
          required 
        />
        
        <GlassInput 
          v-model="password" 
          type="password" 
          placeholder="••••••••" 
          label="Password" 
          required 
        />
        
        <div v-if="auth.error" class="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
           {{ auth.error }}
        </div>

        <GlassButton variant="primary" class="w-full !py-3" :loading="auth.loading">
          Sign Up
        </GlassButton>
      </form>
      
      <div class="text-center text-sm text-gray-400">
        Already have an account? 
        <router-link to="/login" class="text-purple-400 hover:text-purple-300 font-medium ml-1">Sign in</router-link>
      </div>
    </GlassCard>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';
import GlassCard from '../components/ui/GlassCard.vue';
import GlassButton from '../components/ui/GlassButton.vue';
import GlassInput from '../components/ui/GlassInput.vue';

const auth = useAuthStore();
const router = useRouter();
const fullName = ref('');
const email = ref('');
const password = ref('');

const handleRegister = async () => {
  const success = await auth.register(fullName.value, email.value, password.value);
  if (success) {
    // Optionally auto-login then redirect
    await auth.login(email.value, password.value);
    router.push('/analysis');
  }
};
</script>
