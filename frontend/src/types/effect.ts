// types/effect.ts
export interface EffectNames {
  en: string
  ja: string
  zh: string
}

export interface EffectCategories {
  en: string
  ja: string
  zh: string
}

export interface EffectParameter {
  matchName: string
  names: EffectNames
  defaultValue: any
}

export interface Effect {
  matchName: string
  names: EffectNames
  categories: EffectCategories
  parameters: Record<string, EffectParameter>
}

export type Plugins = Record<string, Effect>
