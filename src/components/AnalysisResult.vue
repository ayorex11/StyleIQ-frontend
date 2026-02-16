<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
    <!-- Left Column: Image & Core Stats -->
    <div class="space-y-8">
      <GlassCard class="overflow-hidden p-0 relative group">
        <img :src="getImageUrl(analysis.image_url)" alt="Analyzed Face" class="w-full h-auto object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
           <p class="text-white font-medium">{{ analysis.occasion }} Look</p>
        </div>
      </GlassCard>

      <div class="grid grid-cols-2 gap-4">
        <GlassCard class="text-center py-4">
           <span class="block text-xs text-gray-400 uppercase tracking-wider">Face Shape</span>
           <span class="block text-xl font-bold text-purple-400">{{ analysis.face_shape || 'Unknown' }}</span>
        </GlassCard>
        <GlassCard class="text-center py-4">
           <span class="block text-xs text-gray-400 uppercase tracking-wider">Skin Tone</span>
           <span class="block text-xl font-bold text-pink-400">{{ analysis.skin_tone || 'Unknown' }}</span>
        </GlassCard>
      </div>
    </div>

    <!-- Right Column: Recommendations -->
    <div class="space-y-6">
      <h3 class="text-2xl font-bold flex items-center gap-2">
        <Sparkles class="w-6 h-6 text-yellow-400" />
        Recommended Styles
      </h3>

      <div class="space-y-4">
        <GlassCard 
          v-for="(style, index) in analysis.recommendations" 
          :key="index"
          class="space-y-3 transition-all hover:bg-white/10"
        >
          <div class="flex justify-between items-start">
            <h4 class="text-lg font-bold">{{ style.style_name }}</h4>
            <span class="text-xs px-2 py-1 rounded-full bg-white/10 border border-white/10 text-gray-300">
               {{ style.styling_difficulty }}
            </span>
          </div>
          
          <p class="text-gray-300 text-sm leading-relaxed">{{ style.description }}</p>
          
          <div class="flex flex-wrap gap-2 pt-2">
             <span v-for="prod in style.products_needed" :key="prod" class="text-xs text-gray-400 bg-black/20 px-2 py-1 rounded">
               {{ prod }}
             </span>
          </div>

          <div class="pt-4 flex gap-3">
             <GlassButton 
                variant="secondary" 
                class="w-full text-sm"
                @click="visualize(index)"
                :loading="visualizingIndex === index"
                :disabled="visualizingIndex !== null && visualizingIndex !== index"
             >
                <Eye class="w-4 h-4" /> Visualize This Style
             </GlassButton>
          </div>
        </GlassCard>
      </div>
    </div>

    <!-- Visualization Modal -->
    <Teleport to="body">
      <Transition name="modal">
       <div v-if="vizImage" class="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" @click="closeViz">
          <div class="relative max-w-2xl w-full transform transition-all" @click.stop>
             <!-- Close Button -->
             <button @click="closeViz" class="absolute -top-12 right-0 bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors text-white z-50 hover:rotate-90 duration-300">
               <X class="w-6 h-6" />
             </button>
             
             <!-- Image Container -->
             <div class="relative rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.25)] border border-white/20 group">
                <div class="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 pointer-events-none"></div>
                <img :src="vizImage" class="w-full h-auto" />
                
                <!-- Download Overlay -->
                <div class="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <a :href="vizImage" download="styleiq-visualization.jpg" class="inline-flex items-center gap-2 px-8 py-3 bg-white text-black rounded-xl font-bold hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all">
                     <Download class="w-5 h-5" /> Save Image
                  </a>
                </div>
             </div>
          </div>
       </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import GlassCard from './ui/GlassCard.vue';
import GlassButton from './ui/GlassButton.vue';
import { Sparkles, Eye, X, Download } from 'lucide-vue-next';
import api from '../services/api';

const props = defineProps({
  analysis: {
    type: Object,
    required: true
  }
});

const visualizingIndex = ref(null);
const vizImage = ref(null);
const vizPrompt = ref('');

const getImageUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `http://localhost:8000${path}`;
};

const visualize = async (index) => {
  visualizingIndex.value = index;
  try {
    const response = await api.post(`/analysis/${props.analysis.id}/visualize`, null, {
      params: { style_index: index }
    });
    vizImage.value = getImageUrl(response.data.image_url);
    vizPrompt.value = response.data.prompt;
    
    // Preload image
    const img = new Image();
    img.src = vizImage.value;
  } catch (err) {
    console.error("Visualization failed", err);
    alert("Failed to generate visualization. Please try again.");
  } finally {
    visualizingIndex.value = null;
  }
};

const closeViz = () => {
  vizImage.value = null;
};
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Modal Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .transform,
.modal-leave-active .transform {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); /* Ease out quartish */
}

.modal-enter-from .transform,
.modal-leave-to .transform {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}
</style>
