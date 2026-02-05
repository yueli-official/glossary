<template>
  <div class="flex flex-col justify-center items-center min-h-[60vh] px-4 text-center">
    <h1
      class="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60 mb-6"
    >
      欢迎来到视觉效果字典
    </h1>
    <p class="max-w-3xl text-muted-foreground text-lg md:text-xl mb-10">
      这里汇聚了各种视觉效果的详细信息和参数设置，帮助你快速查找、了解和应用效果。
    </p>

    <router-link
      to="/effects"
      class="btn-primary w-48 px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
    >
      进入AE效果字典
    </router-link>

    <p class="text-muted-foreground mt-10 max-w-md px-4 text-sm md:text-base">
      更多字典尽情期待...
    </p>
  </div>
</template>

<script setup lang="ts"></script>
