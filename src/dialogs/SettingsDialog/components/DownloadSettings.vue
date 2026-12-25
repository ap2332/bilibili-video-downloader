<script setup lang="ts">
import { useStore } from '../../../store.ts'
import { VueDraggable } from 'vue-draggable-plus'
import ColorfulTag from '../../../components/ColorfulTag.vue'
import { getVideoQualityName, getAudioQualityName, getCodecTypeName } from '../../../utils.tsx'
import { NTooltip, NCheckbox, NRadioGroup, NRadioButton } from 'naive-ui'

const store = useStore()
</script>

<template>
  <div v-if="store.config !== undefined" class="flex flex-col gap-row-1">
    <div class="flex gap-2">
      <span class="w-15 font-bold">主要內容</span>
      <n-checkbox class="w-22" v-model:checked="store.config.download_video">下載影片</n-checkbox>
      <n-checkbox class="w-22" v-model:checked="store.config.download_audio">下載音訊</n-checkbox>
    </div>

    <div class="flex gap-2">
      <span class="w-15 font-bold">影片處理</span>
      <n-tooltip placement="top" trigger="hover">
        <div>自動合併音訊和影片</div>
        <template #trigger>
          <n-checkbox class="w-22" v-model:checked="store.config.auto_merge">自動合併</n-checkbox>
        </template>
      </n-tooltip>
      <n-tooltip placement="top" trigger="hover">
        <div>如果影片有章節分段，則將章節資訊嵌入mp4檔案的後設資料中</div>
        <div>使影片在各類播放器中支援章節導航(例如進度條分段)</div>
        <template #trigger>
          <n-checkbox class="w-22" v-model:checked="store.config.embed_chapter">標記章節</n-checkbox>
        </template>
      </n-tooltip>
      <n-tooltip placement="top" trigger="hover">
        <div>將影片的廣告部分以章節的形式嵌入mp4檔案的後設資料中</div>
        <div>可以實現自動跳過廣告(如果播放器支援的話)</div>
        <template #trigger>
          <n-checkbox class="w-22" v-model:checked="store.config.embed_skip">標記廣告</n-checkbox>
        </template>
      </n-tooltip>
    </div>

    <div class="flex gap-2">
      <span class="w-15 font-bold">下載彈幕</span>
      <n-checkbox class="w-22" v-model:checked="store.config.download_xml_danmaku">xml彈幕</n-checkbox>
      <n-checkbox class="w-22" v-model:checked="store.config.download_ass_danmaku">ass彈幕</n-checkbox>
      <n-checkbox class="w-22" v-model:checked="store.config.download_json_danmaku">json彈幕</n-checkbox>
    </div>

    <div class="flex gap-2">
      <span class="w-15 font-bold">其他內容</span>
      <n-checkbox class="w-22" v-model:checked="store.config.download_subtitle">下載字幕</n-checkbox>
      <n-checkbox class="w-22" v-model:checked="store.config.download_cover">下載封面</n-checkbox>
    </div>

    <div class="flex gap-2">
      <span class="w-15 font-bold">後設資料</span>
      <n-tooltip placement="top" trigger="hover">
        <div>還會順便下載poster和fanart(如果有的話)</div>
        <template #trigger>
          <n-checkbox class="w-22" v-model:checked="store.config.download_nfo">nfo刮削</n-checkbox>
        </template>
      </n-tooltip>
      <n-checkbox class="w-22" v-model:checked="store.config.download_json">json刮削</n-checkbox>
    </div>

    <div class="flex flex-justify-between">
      <div>
        <span class="whitespace-nowrap font-bold">畫質優先順序</span>
        <div class="overflow-auto overflow-x-hidden h-36">
          <VueDraggable
            :force-fallback="true"
            :fallback-on-body="true"
            :animation="300"
            v-model="store.config.video_quality_priority"
            ghostClass="draggable-ghost"
            class="select-none flex flex-col gap-2">
            <ColorfulTag
              class="whitespace-nowrap cursor-move"
              color="blue"
              v-for="videoQuality in store.config.video_quality_priority"
              :key="videoQuality">
              {{ getVideoQualityName(videoQuality) }}
            </ColorfulTag>
          </VueDraggable>
        </div>
      </div>

      <div>
        <span class="whitespace-nowrap font-bold">音質優先順序</span>
        <VueDraggable
          :force-fallback="true"
          :fallback-on-body="true"
          v-model="store.config.audio_quality_priority"
          :animation="300"
          ghostClass="draggable-ghost"
          class="select-none flex flex-col gap-2">
          <ColorfulTag
            class="whitespace-nowrap cursor-move"
            color="blue"
            v-for="audioQuality in store.config.audio_quality_priority"
            :key="audioQuality">
            {{ getAudioQualityName(audioQuality) }}
          </ColorfulTag>
        </VueDraggable>
      </div>

      <div>
        <span class="whitespace-nowrap font-bold">編碼優先順序</span>
        <VueDraggable
          :force-fallback="true"
          :fallback-on-body="true"
          v-model="store.config.codec_type_priority"
          :animation="300"
          ghostClass="draggable-ghost"
          class="select-none flex flex-col gap-2">
          <ColorfulTag
            class="whitespace-nowrap cursor-move"
            color="blue"
            v-for="codecType in store.config.codec_type_priority"
            :key="codecType">
            {{ getCodecTypeName(codecType, { AVC: 'AVC (H.264)', HEVC: 'HEVC (H.265)' }) }}
          </ColorfulTag>
        </VueDraggable>
      </div>
    </div>

    <div class="flex flex-col">
      <span class="font-bold">檔案已存在時</span>
      <n-radio-group v-model:value="store.config.file_exist_action" size="small">
        <n-radio-button value="Overwrite">覆蓋舊檔案</n-radio-button>
        <n-radio-button value="Skip">跳過下載</n-radio-button>
      </n-radio-group>
    </div>

    <div class="flex flex-col">
      <span class="font-bold">其他</span>
      <n-checkbox class="w-fit" v-model:checked="store.config.auto_start_download_task">
        建立下載任務後自動開始
      </n-checkbox>
    </div>
  </div>
</template>

<style scoped>
.draggable-ghost {
  opacity: 0.5;
}
</style>
