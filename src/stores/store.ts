import { reactive } from 'vue'
import { defineStore } from 'pinia'
import effectsDataJson from './effects_data.json'
import type { Plugins } from '@/types/effect'

function normalizeEffectData(data: any): Plugins {
  const newData: Plugins = {}
  for (const key in data) {
    const effect = data[key]
    const category = effect.categories?.en?.toLowerCase?.() || ''

    if (['unknown', '_obsolete', 'obsolete'].includes(category)) {
      continue
    }

    effect.names = {
      en: effect.names?.en || '',
      ja: effect.names?.ja || '',
      zh: effect.names?.zh || '',
    }

    for (const pKey in effect.parameters) {
      const param = effect.parameters[pKey]
      param.names = {
        en: param.names?.en || '',
        ja: param.names?.ja || '',
        zh: param.names?.zh || '',
      }
    }

    newData[key] = effect
  }
  return newData
}

export const useBaseStore = defineStore('useBase', () => {
  const effectsData = reactive<Plugins>(normalizeEffectData(effectsDataJson as unknown))

  return { effectsData }
})
