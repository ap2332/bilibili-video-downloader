<script setup lang="ts">
import { computed, DeepReadonly, onMounted, ref } from 'vue'
import {
  AvailableMediaFormats,
  CodecType,
  commands,
  GetAvailableMediaFormatsParams,
  VideoQuality,
  AudioQuality,
} from '../../../bindings'
import { ProgressData } from '../DownloadPane.vue'
import { NButton, NCheckbox, NSelect, NTooltip, SelectOption } from 'naive-ui'
import { getAudioQualityName, getCodecTypeName, getVideoQualityName } from '../../../utils'

type VideoFormatOption = SelectOption & {
  videoQuality: VideoQuality
  codecType: CodecType
}
type AudioFormatOption = SelectOption & { value: AudioQuality }

const props = defineProps<{
  p: DeepReadonly<ProgressData>
  destroyDialog: () => void
}>()

const progressData = ref<ProgressData>(JSON.parse(JSON.stringify(props.p)))
const availableMediaFormats = ref<AvailableMediaFormats>()

const videoFormatOptions = computed<VideoFormatOption[]>(() => {
  const priorityOption: VideoFormatOption = {
    label: '根據優先順序自動選擇',
    value: toVideoFormatSelectValue('Unknown', 'Unknown'),
    videoQuality: 'Unknown',
    codecType: 'Unknown',
  }

  if (availableMediaFormats.value === undefined) {
    return [priorityOption]
  }

  const videoQualitiesAndCodecTypes = availableMediaFormats.value.video_qualities_and_codec_types

  const options: VideoFormatOption[] = videoQualitiesAndCodecTypes.map((videoQualityAndCodecType) => {
    const videoQuality = videoQualityAndCodecType.video_quality
    const codecType = videoQualityAndCodecType.codec_type
    return {
      label: `${getVideoQualityName(videoQuality)} - ${getCodecTypeName(codecType)}`,
      value: toVideoFormatSelectValue(videoQuality, codecType),
      videoQuality: videoQuality,
      codecType: codecType,
    }
  })

  return [priorityOption, ...options]
})

const audioFormatOptions = computed<AudioFormatOption[]>(() => {
  const priorityOption: AudioFormatOption = {
    label: '根據優先順序自動選擇',
    value: 'Unknown',
  }

  if (availableMediaFormats.value === undefined) {
    return [priorityOption]
  }

  const options: AudioFormatOption[] = availableMediaFormats.value.audio_qualities.map((quality) => {
    return { label: getAudioQualityName(quality), value: quality }
  })

  return [priorityOption, ...options]
})

onMounted(async () => {
  const { episode_type, bvid, cid, ep_id } = progressData.value

  let params: GetAvailableMediaFormatsParams | undefined
  if (episode_type === 'Normal') {
    if (bvid === null) {
      return
    }
    params = { Normal: { bvid, cid } }
  } else if (episode_type === 'Bangumi') {
    params = { Bangumi: { cid } }
  } else if (episode_type === 'Cheese') {
    if (ep_id === null) {
      return
    }
    params = { Cheese: { ep_id } }
  }

  if (params === undefined) {
    return
  }

  const result = await commands.getAvailableMediaFormats(params)
  if (result.status === 'error') {
    console.error(result.error)
    return
  }

  availableMediaFormats.value = result.data
})

async function restartDownloadTask() {
  await commands.restartDownloadTask({
    task_id: progressData.value.task_id,

    video_task_selected: progressData.value.video_task.selected,
    audio_task_selected: progressData.value.audio_task.selected,
    merge_selected: progressData.value.video_process_task.merge_selected,
    embed_chapter_selected: progressData.value.video_process_task.embed_chapter_selected,
    embed_skip_selected: progressData.value.video_process_task.embed_skip_selected,
    subtitle_task_selected: progressData.value.subtitle_task.selected,
    xml_danmaku_selected: progressData.value.danmaku_task.xml_selected,
    ass_danmaku_selected: progressData.value.danmaku_task.ass_selected,
    json_danmaku_selected: progressData.value.danmaku_task.json_selected,
    cover_task_selected: progressData.value.cover_task.selected,
    nfo_task_selected: progressData.value.nfo_task.selected,
    json_task_selected: progressData.value.json_task.selected,

    video_quality: progressData.value.video_task.video_quality,
    codec_type: progressData.value.video_task.codec_type,
    audio_quality: progressData.value.audio_task.audio_quality,
  })

  props.destroyDialog()
}

function handleVideoFormatSelectUpdate(_value: string, option: VideoFormatOption) {
  progressData.value.video_task.video_quality = option.videoQuality
  progressData.value.video_task.codec_type = option.codecType
}

function toVideoFormatSelectValue(videoQuality: VideoQuality, codecType: CodecType) {
  return `${videoQuality} ${codecType}`
}
</script>

<template>
  <div class="flex flex-col gap-row-1">
    <div class="flex gap-2">
      <span class="w-15 font-bold">主要內容</span>
      <n-checkbox class="w-22" v-model:checked="progressData.video_task.selected">下載影片</n-checkbox>
      <n-checkbox class="w-22" v-model:checked="progressData.audio_task.selected">下載音訊</n-checkbox>
    </div>

    <div class="flex gap-2">
      <span class="w-15 font-bold">影片處理</span>
      <n-tooltip placement="top" trigger="hover">
        <div>自動合併音訊和影片</div>
        <template #trigger>
          <n-checkbox class="w-22" v-model:checked="progressData.video_process_task.merge_selected">
            自動合併
          </n-checkbox>
        </template>
      </n-tooltip>
      <n-tooltip placement="top" trigger="hover">
        <div>如果影片有章節分段，則將章節資訊嵌入mp4檔案的後設資料中</div>
        <div>使影片在各類播放器中支援章節導航(例如進度條分段)</div>
        <template #trigger>
          <n-checkbox class="w-22" v-model:checked="progressData.video_process_task.embed_chapter_selected">
            標記章節
          </n-checkbox>
        </template>
      </n-tooltip>
      <n-tooltip placement="top" trigger="hover">
        <div>將影片的廣告部分以章節的形式嵌入mp4檔案的後設資料中</div>
        <div>可以實現自動跳過廣告(如果播放器支援的話)</div>
        <template #trigger>
          <n-checkbox class="w-22" v-model:checked="progressData.video_process_task.embed_skip_selected">
            標記廣告
          </n-checkbox>
        </template>
      </n-tooltip>
    </div>

    <div class="flex gap-2">
      <span class="w-15 font-bold">下載彈幕</span>
      <n-checkbox class="w-22" v-model:checked="progressData.danmaku_task.xml_selected">xml彈幕</n-checkbox>
      <n-checkbox class="w-22" v-model:checked="progressData.danmaku_task.ass_selected">ass彈幕</n-checkbox>
      <n-checkbox class="w-22" v-model:checked="progressData.danmaku_task.json_selected">json彈幕</n-checkbox>
    </div>

    <div class="flex gap-2">
      <span class="w-15 font-bold">其他內容</span>
      <n-checkbox class="w-22" v-model:checked="progressData.subtitle_task.selected">下載字幕</n-checkbox>
      <n-checkbox class="w-22" v-model:checked="progressData.cover_task.selected">下載封面</n-checkbox>
    </div>

    <div class="flex gap-2">
      <span class="w-15 font-bold">後設資料</span>
      <n-tooltip placement="top" trigger="hover">
        <div>還會順便下載poster和fanart(如果有的話)</div>
        <template #trigger>
          <n-checkbox class="w-22" v-model:checked="progressData.nfo_task.selected">nfo刮削</n-checkbox>
        </template>
      </n-tooltip>
      <n-checkbox class="w-22" v-model:checked="progressData.json_task.selected">json刮削</n-checkbox>
    </div>

    <div class="flex gap-2 justify-between">
      <div class="flex flex-col w-full">
        <span class="font-bold">畫質</span>
        <n-select
          :consistent-menu-width="false"
          size="small"
          menu-size="small"
          :theme-overrides="{
            peers: {
              InternalSelectMenu: {
                height: '180px',
              },
            },
          }"
          :default-value="
            toVideoFormatSelectValue(progressData.video_task.video_quality, progressData.video_task.codec_type)
          "
          :options="videoFormatOptions"
          @update:value="handleVideoFormatSelectUpdate" />
      </div>

      <div class="flex flex-col w-full">
        <span class="font-bold">音質</span>
        <n-select
          :consistent-menu-width="false"
          size="small"
          menu-size="small"
          v-model:value="progressData.audio_task.audio_quality"
          :options="audioFormatOptions" />
      </div>
    </div>

    <n-button class="mt-2" type="primary" @click="restartDownloadTask">修改完畢，按照這個配置重新開始下載吧</n-button>
  </div>
</template>
