<script setup lang="ts">
import { useStore } from '../../../store.ts'
import {
  NInput,
  NInputGroup,
  NInputGroupLabel,
  NInputNumber,
  NRadioButton,
  NRadioGroup,
  NTooltip,
  useMessage,
} from 'naive-ui'
import { ref } from 'vue'

const message = useMessage()
const store = useStore()

const proxyHost = ref<string>(store.config?.proxy_host ?? '')
</script>

<template>
  <div v-if="store.config !== undefined" class="flex flex-col gap-row-2">
    <div class="flex flex-col">
      <span class="font-bold">代理型別</span>
      <n-radio-group v-model:value="store.config.proxy_mode" size="small">
        <n-radio-button value="NoProxy">直連</n-radio-button>
        <n-radio-button value="System">系統代理</n-radio-button>
        <n-radio-button value="Custom">自定義</n-radio-button>
      </n-radio-group>

      <n-input-group v-if="store.config.proxy_mode === 'Custom'" class="mt-1">
        <n-input-group-label size="small">http://</n-input-group-label>
        <n-input
          v-model:value="proxyHost"
          size="small"
          placeholder=""
          @blur="store.config.proxy_host = proxyHost"
          @keydown.enter="store.config.proxy_host = proxyHost" />
        <n-input-group-label size="small">:</n-input-group-label>
        <n-input-number
          v-model:value="store.config.proxy_port"
          size="small"
          placeholder=""
          :parse="(x: string) => parseInt(x)" />
      </n-input-group>
    </div>

    <div class="flex flex-col gap-row-1">
      <span class="font-bold">下載速度</span>
      <div class="flex gap-1">
        <n-tooltip placement="top" trigger="hover">
          <div>最多有多少個任務同時下載</div>
          <template #trigger>
            <n-input-group class="w-40%">
              <n-input-group-label size="small">任務併發</n-input-group-label>
              <n-input-number
                class="w-full"
                v-model:value="store.config.task_concurrency"
                size="small"
                @update:value="message.warning('對任務併發的修改需要重啟才能生效')"
                :min="1"
                :parse="(x: string) => Number(x)" />
            </n-input-group>
          </template>
        </n-tooltip>
        <n-tooltip placement="top" trigger="hover">
          <div>每個任務下載完成後休息多久</div>
          <template #trigger>
            <n-input-group class="w-60%">
              <n-input-group-label size="small">任務下載間隔</n-input-group-label>
              <n-input-number
                class="w-full"
                v-model:value="store.config.task_download_interval_sec"
                size="small"
                :min="0"
                :parse="(x: string) => Number(x)" />
              <n-input-group-label size="small">秒</n-input-group-label>
            </n-input-group>
          </template>
        </n-tooltip>
      </div>

      <div class="flex gap-1">
        <n-tooltip placement="top" trigger="hover">
          <div>最多有多少個分片同時下載</div>
          <template #trigger>
            <n-input-group class="w-40%">
              <n-input-group-label size="small">分片併發</n-input-group-label>
              <n-input-number
                class="w-full"
                v-model:value="store.config.chunk_concurrency"
                size="small"
                @update-value="message.warning('對分片併發的修改需要重啟才能生效')"
                :min="1"
                :parse="(x: string) => Number(x)" />
            </n-input-group>
          </template>
        </n-tooltip>
        <n-tooltip placement="top" trigger="hover">
          <div>每個分片下載完成後休息多久</div>
          <template #trigger>
            <n-input-group class="w-60%">
              <n-input-group-label size="small">分片下載間隔</n-input-group-label>
              <n-input-number
                class="w-full"
                v-model:value="store.config.chunk_download_interval_sec"
                size="small"
                :min="0"
                :parse="(x: string) => Number(x)" />
              <n-input-group-label size="small">秒</n-input-group-label>
            </n-input-group>
          </template>
        </n-tooltip>
      </div>
    </div>
  </div>
</template>
