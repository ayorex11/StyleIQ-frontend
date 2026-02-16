<template>
  <button
    class="
      px-6 py-2.5 rounded-xl font-medium transition-all duration-300
      flex items-center justify-center gap-2
      focus:outline-none focus:ring-2 focus:ring-purple-500/50
    "
    :class="variants[variant]"
    :disabled="loading || disabled"
  >
    <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <slot></slot>
  </button>
</template>

<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: 'primary', // primary, secondary, danger, ghost
    validator: (value) => ['primary', 'secondary', 'danger', 'ghost'].includes(value)
  },
  loading: Boolean,
  disabled: Boolean
})

const variants = {
  primary: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-purple-500/30 hover:scale-[1.02] active:scale-95 border border-transparent',
  secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/10 backdrop-blur-sm shadow-sm hover:shadow-md active:scale-95',
  danger: 'bg-red-500/80 hover:bg-red-500 text-white border border-transparent hover:shadow-red-500/30 active:scale-95',
  ghost: 'bg-transparent hover:bg-white/5 text-gray-300 hover:text-white active:scale-95'
}
</script>
