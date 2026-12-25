import { defineStore } from 'pinia'
import { ref, computed, readonly } from 'vue'
import { Config, UserInfo } from './bindings.ts'
import { CurrentNavName } from './AppContent.vue'
import { ProgressData } from './panes/DownloadPane/DownloadPane.vue'

export const useStore = defineStore('store', () => {
  const config = ref<Config>()
  const userInfo = ref<UserInfo>()
  const currentNavName = ref<CurrentNavName>('search')
  const downloadSpeed = ref<string>('')

  const { progresses, updateProgresses } = useProgresses()
  const uncompletedProgressesCount = computed<number>(() => {
    return Array.from(progresses.value.values()).filter(({ state }) => state !== 'Completed').length
  })

  return {
    config,
    currentNavName,
    userInfo,
    progresses,
    updateProgresses,
    uncompletedProgressesCount,
    downloadSpeed,
  }
})

function useProgresses() {
  // 內部的高頻更新狀態
  const _progresses = new Map<string, ProgressData>()
  // 對外暴露的響應式狀態
  const progresses = ref<Map<string, ProgressData>>(new Map())

  // 用於確保在同一渲染幀內只安排一次UI更新
  let isUpdateScheduled = false

  // 將 `_progresses` 的內容更新到 `progresses` 中，並觸發重新渲染
  const updateProgressesOnFrame = () => {
    const newProgressesMap = new Map<string, ProgressData>()

    for (const [key, value] of _progresses.entries()) {
      const progressData = progresses.value.get(key)

      if (progressData !== undefined) {
        Object.assign(progressData, value)
        newProgressesMap.set(key, progressData)
      } else {
        newProgressesMap.set(key, { ...value })
      }
    }
    progresses.value = newProgressesMap

    isUpdateScheduled = false
  }

  const updateProgresses = (updateFn: (progresses: Map<string, ProgressData>) => void) => {
    // 使用傳入的更新函式來修改 `_progresses`
    updateFn(_progresses)

    if (!isUpdateScheduled) {
      // 如果沒有安排過UI更新，則安排一次
      isUpdateScheduled = true
      // 使用 `requestAnimationFrame` 排程 UI 更新
      requestAnimationFrame(updateProgressesOnFrame)
    }
  }

  return { progresses: readonly(progresses), updateProgresses }
}
