<template>
  <!-- Header -->
  <header class="bg-card border-b border-border shadow-sm">
    <nav class="max-w-7xl mx-auto px-6 py-4 flex items-center space-x-8">
      <RouterLink
        to="/"
        class="font-semibold text-lg"
        :class="route.path === '/' ? activeClass : inactiveClass"
      >
        主页
      </RouterLink>
      <RouterLink
        to="/effects"
        class="font-semibold text-lg"
        :class="route.path === '/effects' ? activeClass : inactiveClass"
      >
        AE效果字典
      </RouterLink>
      <RouterLink
        to="/particular"
        class="font-semibold text-lg"
        :class="route.path === '/particular' ? activeClass : inactiveClass"
      >
        P粒子
      </RouterLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
const route = useRoute()

const activeClass = 'text-primary border-b-2 border-primary pb-1'
const inactiveClass = 'text-muted-foreground hover:text-primary transition-colors'
</script>
