<template>
  <div class="container mx-auto px-6 py-12 min-h-[80vh]">
    <div class="max-w-5xl mx-auto">
      
      <!-- Upload & Form Section -->
      <transition name="fade" mode="out-in">
        <div v-if="!result" class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center" key="form">
          <!-- Text -->
          <div class="space-y-6">
            <h1 class="text-4xl md:text-5xl font-bold leading-tight">
              Ready to <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Transform?</span>
            </h1>
            <p class="text-gray-400 text-lg">
              Upload a clear selfie. Our AI will analyze your features and suggest styles that enhance your natural beauty.
            </p>
            
            <form @submit.prevent="handleSubmit" class="space-y-6 mt-8">
               <GlassInput 
                 v-model="occasion" 
                 label="Occasion" 
                 placeholder="e.g. Wedding, Date Night, Professional" 
                 required
               />

               <GlassInput 
                 v-model="preferences" 
                 label="Any preferences? (Optional)" 
                 placeholder="e.g. 'I prefer shorter hair' or 'Low maintenance'" 
               />
               
               <GlassButton variant="primary" class="w-full !py-4 text-lg" :loading="loading" :disabled="!file">
                 {{ loading ? 'Analyzing...' : 'Analyze My Style' }}
               </GlassButton>
            </form>
          </div>

          <!-- Upload Box -->
          <div 
             class="relative aspect-square rounded-3xl border-2 border-dashed border-white/20 bg-white/5 flex flex-col items-center justify-center cursor-pointer transition-all hover:border-purple-500/50 hover:bg-white/10 group overflow-hidden"
             @click="triggerUpload"
             @dragover.prevent="isDragging = true"
             @dragleave.prevent="isDragging = false"
             @drop.prevent="handleDrop"
             :class="{ 'border-purple-500 bg-purple-500/10': isDragging }"
          >
             <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="handleFileSelect" />
             
             <img v-if="previewUrl" :src="previewUrl" class="absolute inset-0 w-full h-full object-cover" />
             
             <div v-if="!previewUrl" class="text-center space-y-4 p-6">
                <div class="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                   <Upload class="w-10 h-10 text-purple-400" />
                </div>
                <div>
                   <p class="font-medium text-lg">Click or drop image</p>
                   <p class="text-sm text-gray-500 mt-1">JPG, PNG up to 10MB</p>
                </div>
             </div>

             <!-- Overlay for change -->
             <div v-if="previewUrl" class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p class="font-medium">Change Photo</p>
             </div>
          </div>
        </div>

        <!-- Results Section -->
        <AnalysisResult v-else :analysis="result" key="result" />
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Upload } from 'lucide-vue-next';
import GlassButton from '../components/ui/GlassButton.vue';
import GlassInput from '../components/ui/GlassInput.vue';
import AnalysisResult from '../components/AnalysisResult.vue';
import api from '../services/api';

const fileInput = ref(null);
const file = ref(null);
const previewUrl = ref(null);
const isDragging = ref(false);
const loading = ref(false);
const result = ref(null);

const occasion = ref('');
const preferences = ref('');

const triggerUpload = () => fileInput.value.click();

const handleFile = (selectedFile) => {
  if (selectedFile && selectedFile.type.startsWith('image/')) {
    file.value = selectedFile;
    previewUrl.value = URL.createObjectURL(selectedFile);
  }
};

const handleFileSelect = (e) => handleFile(e.target.files[0]);
const handleDrop = (e) => {
  isDragging.value = false;
  handleFile(e.dataTransfer.files[0]);
};

const handleSubmit = async () => {
  if (!file.value) return;
  
  loading.value = true;
  const formData = new FormData();
  formData.append('file', file.value);
  formData.append('occasion', occasion.value);
  if (preferences.value) {
    formData.append('user_preferences', preferences.value);
  }

  try {
    const response = await api.post('/analysis/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    result.value = response.data;
  } catch (err) {
    console.error("Analysis failed", err);
    alert(err.response?.data?.detail || "Analysis failed. Please try again.");
  } finally {
    loading.value = false;
  }
};
</script>
