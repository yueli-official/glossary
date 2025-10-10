<template>
  <div
    class="min-h-screen flex flex-col bg-gradient-to-br from-background via-muted to-background text-foreground"
  >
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
      </nav>
    </header>

    <!-- Main Content -->
    <main class="flex-grow max-w-7xl mx-auto px-4 py-8 w-full">
      <router-view />
    </main>

    <!-- Footer -->
    <footer
      class="border-t border-border pt-6 pb-4 text-center text-sm text-muted-foreground select-none"
    >
      <div>
        Powered by
        <a
          href="https://www.yuelili.com"
          target="_blank"
          rel="noopener noreferrer"
          class="text-primary hover:underline"
        >
          月离万事屋
        </a>
      </div>
      <div class="mt-2">
        B站：
        <a
          href="https://space.bilibili.com/4279370"
          target="_blank"
          rel="noopener noreferrer"
          class="text-primary hover:underline"
        >
          https://space.bilibili.com/4279370
        </a>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
const route = useRoute()

const activeClass = 'text-primary border-b-2 border-primary pb-1'
const inactiveClass = 'text-muted-foreground hover:text-primary transition-colors'
</script>
