<template>
  <div class="container mx-auto px-6 py-12 md:py-20 flex flex-col items-center text-center">
    <!-- Hero Section -->
    <div class="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
        <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
        <span class="text-xs font-medium text-gray-300">AI-Powered Analysis v2.5</span>
      </div>
      
      <h1 class="text-5xl md:text-7xl font-bold tracking-tight">
        Find Your <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Perfect Style</span>
      </h1>
      
      <p class="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
        Upload your photo and let our advanced AI analyze your face shape, features, and preferences to recommend hairstyles that truly suit you.
      </p>
      
      <div class="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <router-link to="/analysis">
          <GlassButton variant="primary" class="!px-8 !py-4 !text-lg shadow-purple-500/20">
            Start Analysis
            <ArrowRight class="w-5 h-5" />
          </GlassButton>
        </router-link>
        <GlassButton variant="secondary" class="!px-8 !py-4 !text-lg">
          Explore Styles
        </GlassButton>
      </div>
    </div>

    <!-- Features Grid (Optional) -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full max-w-6xl">
       <GlassCard v-for="(feature, idx) in features" :key="idx" :hoverEffect="true" class="text-left space-y-4">
          <div class="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-purple-400">
             <component :is="feature.icon" class="w-6 h-6" />
          </div>
          <h3 class="text-xl font-semibold">{{ feature.title }}</h3>
          <p class="text-gray-400 text-sm leading-relaxed">{{ feature.description }}</p>
       </GlassCard>
    </div>
  </div>
</template>

<script setup>
import GlassButton from '../components/ui/GlassButton.vue';
import GlassCard from '../components/ui/GlassCard.vue';
import { ArrowRight, ScanFace, Wand2, Share2 } from 'lucide-vue-next';

const features = [
  {
    icon: ScanFace,
    title: 'Face Shape Analysis',
    description: 'Our AI precisely identifies your face shape (Oval, Square, Heart, etc.) to filter styles that balance your features.'
  },
  {
    icon: Wand2,
    title: 'Personalized Suggestions',
    description: 'Get tailored recommendations based on your hair texture, occasion, and personal preferences.'
  },
  {
    icon: Share2,
    title: 'Visualizations',
    description: 'See exactly how a new cut or color would look on you before you commit to the chop.'
  }
]
</script>

<style scoped>
@keyframes fade-in-up {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out forwards;
}
</style>
