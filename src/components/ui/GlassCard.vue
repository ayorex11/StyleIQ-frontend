<template>
  <div 
    class="glass-card rounded-2xl p-6 border border-white/10 bg-white/5 backdrop-blur-md shadow-xl transition-all duration-300"
    :class="hoverEffect ? 'hover:bg-white/10 hover:shadow-2xl hover:-translate-y-1' : ''"
  >
    <slot></slot>
  </div>
</template>

<script setup>
defineProps({
  hoverEffect: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.glass-card {
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
}
</style>
