<template>
  <div class="min-h-screen bg-gradient-to-br from-background via-muted to-background">
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Header -->
      <header class="text-center mb-12">
        <h1
          class="text-3xl md:text-4xl font-bold text-foreground mb-3 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60"
        >
          效果字典搜索
        </h1>
        <p class="text-base text-muted-foreground max-w-2xl mx-auto">先选择语言 再进行搜索喔~</p>
      </header>

      <!-- Search Section -->
      <div class="max-w-4xl mx-auto mb-8">
        <div class="bg-card/50 backdrop-blur-lg rounded-3xl p-6 border border-border shadow-2xl">
          <!-- Search Input -->
          <div class="relative mb-6">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索效果名称、分类或参数..."
              class="input-base w-full px-4 py-3 text-base rounded-xl"
              @input="performSearch"
            />
            <SearchIcon
              class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
            />
          </div>

          <!-- Language Switch -->
          <div class="flex justify-center mb-6">
            <div class="bg-muted rounded-full p-1 border border-border">
              <button
                v-for="lang in languages"
                :key="lang.code"
                @click="currentLanguage = lang.code"
                :class="[
                  'px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300',
                  currentLanguage === lang.code
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent',
                ]"
              >
                {{ lang.name }}
              </button>
            </div>
          </div>

          <!-- Category Filters -->
          <div class="flex flex-wrap gap-3 justify-center">
            <button
              v-for="category in availableCategories"
              :key="category"
              @click="toggleCategoryFilter(category)"
              :class="[
                'px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border',
                selectedCategories.includes(category)
                  ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                  : 'bg-secondary text-secondary-foreground border-border hover:bg-accent hover:text-accent-foreground',
              ]"
            >
              {{ category }}
              <span v-if="selectedCategories.includes(category)" class="ml-2">✓</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Search Statistics -->
      <div class="text-center mb-8" v-if="searchQuery || selectedCategories.length > 0">
        <div class="bg-card/50 backdrop-blur-lg rounded-xl p-3 inline-block border border-border">
          <p class="text-card-foreground text-sm">
            找到 <span class="font-bold text-primary">{{ filteredEffects.length }}</span> 个匹配结果
          </p>
        </div>
      </div>

      <!-- Effects Grid -->
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <div
          v-for="effect in paginatedEffects"
          :key="effect.matchName"
          class="group bg-card backdrop-blur-lg rounded-xl p-4 border border-border hover:bg-card/80 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-lg"
          @click="selectEffect(effect)"
        >
          <!-- Effect Name -->
          <h3
            class="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300"
            v-html="highlightText(getEffectName(effect))"
          ></h3>

          <EffectIcon
            class="absolute right-3 top-5 w-5 h-5 text-muted-foreground mx-auto mb-3"
          ></EffectIcon>

          <!-- Category -->
          <div class="mb-3">
            <span
              class="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs font-medium border border-border"
            >
              {{ getCategoryName(effect) }}
            </span>
          </div>

          <!-- Match Name -->
          <div class="mb-2">
            <span
              class="text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded border border-border"
            >
              {{ effect.matchName }}
            </span>
          </div>

          <!-- Parameters Count -->
          <div class="info-row text-muted-foreground text-xs">
            <span>参数数量</span>
            <span class="font-medium text-primary">{{
              Object.keys(effect.parameters).length
            }}</span>
          </div>
        </div>
      </div>

      <!-- Load More Button -->
      <div class="text-center mt-8" v-if="filteredEffects.length > displayCount">
        <button
          @click="loadMore"
          class="btn-primary-sm px-6 py-2 rounded-xl shadow-md hover:shadow-lg transform hover:scale-105"
        >
          加载更多 ({{ filteredEffects.length - displayCount }} 个剩余)
        </button>
      </div>

      <!-- No Results -->
      <div
        v-if="filteredEffects.length === 0 && (searchQuery || selectedCategories.length > 0)"
        class="text-center py-12"
      >
        <div
          class="bg-card backdrop-blur-lg rounded-xl p-8 border border-border max-w-md mx-auto shadow-xl"
        >
          <SearchIcon class="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h3 class="text-xl font-semibold text-card-foreground mb-2">未找到匹配结果</h3>
          <p class="text-muted-foreground text-sm mb-4">尝试调整搜索条件或清除过滤器</p>
          <button @click="clearFilters" class="btn-primary-sm rounded-xl">清除所有过滤器</button>
        </div>
      </div>
    </div>

    <!-- Effect Detail Modal -->
    <div
      v-if="selectedEffect"
      class="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      @click="closeModal"
    >
      <div
        class="bg-popover rounded-xl p-8 max-w-4xl w-[48rem] max-h-[80vh] overflow-y-auto border border-border shadow-xl"
        @click.stop
      >
        <!-- Close Button -->
        <div class="flex justify-end mb-4">
          <button @click="closeModal" class="icon-btn">
            <XIcon class="w-5 h-5" />
          </button>
        </div>

        <!-- Effect Name Section -->
        <div class="mb-6">
          <div class="flex items-start justify-between mb-2">
            <h2 class="text-2xl font-bold text-popover-foreground">
              {{ selectedEffect.names.zh }}
            </h2>
            <span
              class="text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded border border-border ml-4"
            >
              {{ selectedEffect.matchName }}
            </span>
          </div>
          <div class="text-sm text-muted-foreground space-y-1">
            <div><span class="font-medium">English:</span> {{ selectedEffect.names.en }}</div>
            <div><span class="font-medium">日本語:</span> {{ selectedEffect.names.ja }}</div>
          </div>
        </div>

        <!-- Divider -->
        <div class="border-t border-border my-6"></div>

        <!-- Category Section -->
        <div class="mb-6">
          <h3 class="text-lg font-semibold text-popover-foreground mb-2">分类</h3>
          <div class="mb-2">
            <span
              class="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-md text-sm font-medium border border-border"
            >
              {{ selectedEffect.categories.zh }}
            </span>
          </div>
          <div class="text-sm text-muted-foreground space-y-1">
            <div><span class="font-medium">English:</span> {{ selectedEffect.categories.en }}</div>
            <div><span class="font-medium">日本語:</span> {{ selectedEffect.categories.ja }}</div>
          </div>
        </div>

        <!-- Divider -->
        <div class="border-t border-border my-6"></div>

        <!-- Parameters Section -->
        <div>
          <h3 class="text-lg font-semibold text-popover-foreground mb-4">参数列表</h3>
          <div class="space-y-4">
            <div
              v-for="(param, key) in selectedEffect.parameters"
              :key="key"
              class="bg-card rounded-lg p-5 border border-border"
            >
              <!-- Parameter Name -->
              <div class="flex items-start justify-between mb-3">
                <h4 class="text-lg font-semibold text-primary">{{ param.names.zh }}</h4>
                <span
                  class="text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded border border-border ml-4"
                >
                  {{ param.matchName }}
                </span>
              </div>

              <!-- English & Japanese -->
              <div class="mb-3 text-sm text-muted-foreground space-y-1">
                <div><span class="font-medium">English:</span> {{ param.names.en }}</div>
                <div><span class="font-medium">日本語:</span> {{ param.names.ja }}</div>
              </div>

              <!-- Default Value -->
              <div class="pt-2 border-t border-border">
                <div class="flex items-center gap-2">
                  <span class="text-sm text-muted-foreground font-medium">默认值:</span>
                  <span
                    class="text-sm font-mono text-accent-foreground bg-accent px-3 py-1.5 rounded"
                  >
                    {{ formatDefaultValue(param.defaultValue) }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Effect } from '@/types/effect'

import { useBaseStore } from '@/stores/store'
import { SearchIcon, EffectIcon, XIcon } from '@/icons/index'

const { effectsData } = useBaseStore()

const loadMoreCount = 48

// 响应式数据
const searchQuery = ref('')
const currentLanguage = ref<'en' | 'ja' | 'zh'>('zh')
const selectedCategories = ref<string[]>([])
const displayCount = ref(loadMoreCount)
const selectedEffect = ref<Effect | null>(null)

// 语言选项
const languages = [
  { code: 'zh' as const, name: '中文' },
  { code: 'en' as const, name: 'English' },
  { code: 'ja' as const, name: '日本語' },
]

// 计算属性
const allEffects = computed(() => Object.values(effectsData))

const availableCategories = computed(() => {
  const categories = new Set<string>()
  allEffects.value.forEach((effect) => {
    categories.add(getCategoryName(effect))
  })
  return Array.from(categories).sort()
})

const filteredEffects = computed(() => {
  let effects = allEffects.value

  // 分类过滤
  if (selectedCategories.value.length > 0) {
    effects = effects.filter((effect) => selectedCategories.value.includes(getCategoryName(effect)))
  }

  // 搜索过滤
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim()
    effects = effects.filter((effect) => {
      // 搜索效果名称
      const name = getEffectName(effect).toLowerCase()
      if (name.includes(query)) return true

      // 搜索分类
      const category = getCategoryName(effect).toLowerCase()
      if (category.includes(query)) return true

      // 搜索参数名称
      const paramNames = Object.values(effect.parameters)
        .map((param) => getParameterName(param).toLowerCase())
        .join(' ')
      if (paramNames.includes(query)) return true

      return false
    })
  }

  return effects
})

const paginatedEffects = computed(() => {
  return filteredEffects.value.slice(0, displayCount.value)
})

// 方法
const getEffectName = (effect: Effect): string => {
  return effect.names[currentLanguage.value] || effect.names.en
}

const getCategoryName = (effect: Effect): string => {
  return effect.categories[currentLanguage.value] || effect.categories.en
}

const getParameterName = (param: any): string => {
  return param.names[currentLanguage.value] || param.names.en
}

const highlightText = (text: string): string => {
  if (!searchQuery.value.trim()) return text

  const regex = new RegExp(`(${searchQuery.value.trim()})`, 'gi')
  return text.replace(
    regex,
    '<span class="bg-accent text-accent-foreground px-1 rounded">$1</span>',
  )
}

const formatDefaultValue = (value: any): string => {
  if (value === null || value === undefined) return 'null'
  if (typeof value === 'string') return `"${value}"`
  return String(value)
}

const performSearch = () => {
  displayCount.value = loadMoreCount // 重置显示数量
}

const toggleCategoryFilter = (category: string) => {
  const index = selectedCategories.value.indexOf(category)
  if (index > -1) {
    selectedCategories.value.splice(index, 1)
  } else {
    selectedCategories.value.push(category)
  }
  displayCount.value = loadMoreCount // 重置显示数量
}

const loadMore = () => {
  displayCount.value += loadMoreCount
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedCategories.value = []
  displayCount.value = loadMoreCount
}

const selectEffect = (effect: Effect) => {
  selectedEffect.value = effect
}

const closeModal = () => {
  selectedEffect.value = null
}
</script>
