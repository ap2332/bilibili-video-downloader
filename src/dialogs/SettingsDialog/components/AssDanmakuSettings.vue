<script setup lang="ts">
import { useStore } from '../../../store.ts'
import { NTooltip, NInputGroupLabel, NCheckbox, NInputNumber, NInput, NInputGroup } from 'naive-ui'

const store = useStore()
</script>

<template>
  <div v-if="store.config !== undefined" class="flex flex-col gap-row-2">
    <n-tooltip placement="left" trigger="hover">
      彈幕使用的字型名稱
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">字型</n-input-group-label>
          <n-input class="w-full" v-model:value="store.config.danmaku_config.font" size="small" />
        </n-input-group>
      </template>
    </n-tooltip>

    <div class="flex items-center gap-2 whitespace-nowrap">
      <n-tooltip placement="left" trigger="hover">
        彈幕字型大小
        <template #trigger>
          <n-input-group class="box-border">
            <n-input-group-label size="small">字型大小</n-input-group-label>
            <n-input-number
              class="w-full"
              v-model:value="store.config.danmaku_config.font_size"
              size="small"
              :min="0"
              :parse="(x: string) => Number(x)"
              :show-button="false" />
          </n-input-group>
        </template>
      </n-tooltip>

      <n-checkbox v-model:checked="store.config.danmaku_config.bold">加粗</n-checkbox>
    </div>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      彈幕的描邊寬度，單位為畫素
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">描邊寬度</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.outline"
            size="small"
            :min="0"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      彈幕的不透明度，越小越透明，越大越不透明
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">不透明度</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.alpha"
            size="small"
            :min="0"
            :max="1"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      彈幕在螢幕上的【持續時間】，單位為秒，可以有小數
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">在螢幕上的持續時間</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.duration"
            size="small"
            :min="0"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      【正常彈幕的螢幕填充佔比】，預設為 0.5，即半個螢幕
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">顯示區域</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.float_percentage"
            size="small"
            :min="0"
            :max="1"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      <div>是一個比例數，用來計算平衡不同字型的寬度</div>
      <div>有的字型比較粗、比較寬，可以適當調大（如 1.4、1.6）</div>
      <div>有的字型比較細、比較窄，可以適當調小（如 1.0、1.2）</div>
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">寬度乘子</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.width_ratio"
            size="small"
            :min="0"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      用來調整彈幕時間的水平距離，單位是畫素，如果想拉開彈幕之間的距離，可以調大
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">最小水平間距</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.horizontal_gap"
            size="small"
            :min="0"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      計算彈幕高度的數值，即【行高度/行間距】。數值越大，彈幕的垂直距離越大
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">行高</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.lane_size"
            size="small"
            :min="0"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      彈幕時間軸偏移，大於0 會讓彈幕延後，小於0 會讓彈幕提前，單位為秒
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">延後</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.time_offset"
            size="small"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      渲染的螢幕解析度，這個並不會影響渲染區域的大小，隻影響字型的相對大小，
      <span class="text-blue">沒有特殊原因不用改</span>
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">螢幕寬度</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.width"
            size="small"
            :min="0"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>

    <n-tooltip placement="left" trigger="hover" class="w-20vw">
      渲染的螢幕解析度，這個並不會影響渲染區域的大小，隻影響字型的相對大小，
      <span class="text-blue">沒有特殊原因不用改</span>
      <template #trigger>
        <n-input-group class="box-border">
          <n-input-group-label size="small">螢幕高度</n-input-group-label>
          <n-input-number
            class="w-full"
            v-model:value="store.config.danmaku_config.height"
            size="small"
            :min="0"
            :parse="(x: string) => Number(x)"
            :show-button="false" />
        </n-input-group>
      </template>
    </n-tooltip>
  </div>
</template>
