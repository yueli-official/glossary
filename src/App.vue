<script setup lang="ts">
import FooterArea from './components/FooterArea.vue'
import HeaderArea from './components/HeaderArea.vue'
</script>

<template>
  <div
    class="min-h-screen flex flex-col bg-gradient-to-br from-background via-muted to-background text-foreground"
  >
    <HeaderArea></HeaderArea>

    <!-- Main Content -->
    <main class="flex-grow max-w-7xl mx-auto px-4 py-8 w-full">
      <router-view />
    </main>

    <FooterArea></FooterArea>
  </div>
</template>
