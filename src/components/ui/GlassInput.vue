<template>
  <div class="flex flex-col gap-1.5 w-full">
    <label v-if="label" class="text-sm text-gray-300 font-medium ml-1">
      {{ label }}
    </label>
    <div class="relative">
      <input
        v-bind="$attrs"
        :type="showPassword ? 'text' : type"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        class="
          w-full px-4 py-3 rounded-xl
          bg-white/5 border border-white/10
          text-white placeholder-gray-500
          focus:outline-none focus:border-purple-500/50 focus:bg-white/10 focus:ring-1 focus:ring-purple-500/50
          transition-all duration-300
        "
        :class="{ 
          'border-red-500/50 focus:border-red-500 focus:ring-red-500/20': error,
          'pr-10': type === 'password'
        }"
      />
      <button 
        v-if="type === 'password'"
        type="button"
        @click="showPassword = !showPassword"
        class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors focus:outline-none"
      >
        <Eye v-if="!showPassword" class="w-4 h-4" />
        <EyeOff v-else class="w-4 h-4" />
      </button>
    </div>
    <span v-if="error" class="text-xs text-red-400 ml-1">{{ error }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Eye, EyeOff } from 'lucide-vue-next';

defineProps({
  label: String,
  modelValue: [String, Number],
  error: String,
  type: {
    type: String,
    default: 'text'
  }
})
defineEmits(['update:modelValue'])

const showPassword = ref(false);
</script>
