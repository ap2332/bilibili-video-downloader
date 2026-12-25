<script setup lang="tsx">
import { ref } from 'vue'
import { useStore } from '../../../store.ts'
import { NA, NConfigProvider, NInput, NPopover, NTooltip } from 'naive-ui'

const store = useStore()

const dirFmt = ref<string>(store.config?.dir_fmt ?? '')
const dirFmtForPart = ref<string>(store.config?.dir_fmt_for_part ?? '')
const timeFmt = ref<string>(store.config?.time_fmt ?? '')

function AvailableFmtFields() {
  return (
    <>
      <div>
        可以用斜槓
        <span class="rounded bg-gray-500 px-1 select-all text-white">/</span>
        來分隔目錄層級
      </div>
      <div class="text-blue">注意：最後一個層級是下載內容的檔名</div>
      <div class="font-semibold mt-2">
        <span>可用欄位：</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">task_id</span>
        <span class="ml-2">下載任務ID</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">episode_type</span>
        <span class="ml-2">影片型別(Normal / Bangumi / Cheese)</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">aid</span>
        <span class="ml-2">av號</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">bvid</span>
        <span class="ml-2">bv號</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">cid</span>
        <span class="ml-2">cid</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">ep_id</span>
        <span class="ml-2">番劇/課程的章節號</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">duration</span>
        <span class="ml-2">影片時長，單位為秒</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">pub_ts</span>
        <span class="ml-2">影片釋出的時間</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">collection_title</span>
        <span class="ml-2">
          合集名稱，
          <span class="text-blue">對於單獨(沒有合集)的影片，合集名稱就是影片名稱</span>
        </span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">episode_title</span>
        <span class="ml-2">影片名稱</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">episode_order</span>
        <span class="ml-2">在合集裡的序號(從1起)，</span>
        <NPopover placement="top" trigger="hover">
          {{
            trigger: () => <span class="text-blue">支援補齊</span>,
            default: () => (
              <div class="text-xs">
                <span>示例：</span>
                <span class="rounded bg-gray-300 px-1 select-all font-mono">{'{episode_order:0>4}'}</span>
                <span>表示用0補齊4位，</span>
                <span class="mr-2">例如 13 &rarr; 0013</span>
              </div>
            ),
          }}
        </NPopover>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">part_title</span>
        <span class="ml-2">分P名稱</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">part_order</span>
        <span class="ml-2">分P序號，</span>
        <NPopover placement="top" trigger="hover">
          {{
            trigger: () => <span class="text-blue">支援補齊</span>,
            default: () => (
              <div class="text-xs">
                <span>示例：</span>
                <span class="rounded bg-gray-300 px-1 select-all font-mono">{'{part_order:0>4}'}</span>
                <span>表示用0補齊4位，</span>
                <span class="mr-2">例如 13 &rarr; 0013</span>
              </div>
            ),
          }}
        </NPopover>
      </div>

      <div>
        <span class="rounded bg-gray-500 px-1 select-all">up_name</span>
        <span class="ml-2">up暱稱</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">up_uid</span>
        <span class="ml-2">up的uid</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">create_ts</span>
        <span class="ml-2">下載任務建立的時間</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">video_quality</span>
        <span class="ml-2">畫質(Unknown / 1080P / 1080P60 / AiRepair / 4K / Dolby ...)</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">codec_type</span>
        <span class="ml-2">編碼(Unknown / AVC / HEVC / AV1 / Audio)</span>
      </div>
      <div>
        <span class="rounded bg-gray-500 px-1 select-all">audio_quality</span>
        <span class="ml-2">音質(Unknown / 64K / 132K / 192K / Dolby / HiRes)</span>
      </div>
    </>
  )
}
</script>

<template>
  <div v-if="store.config !== undefined" class="flex flex-col">
    <n-config-provider
      :theme-overrides="{ Scrollbar: { color: 'rgba(255, 255, 255, 0.25)', colorHover: 'rgba(255, 255, 255, 0.3)' } }">
      <div class="font-bold">目錄格式</div>
      <n-tooltip placement="top" trigger="hover" class="w-68vw max-h-35vh" :scrollable="true">
        <div>目錄的命名格式，只作用於沒分P的影片</div>
        <available-fmt-fields />
        <div class="font-semibold mt-2">例如格式</div>
        <div class="bg-gray-200 rounded-md p-1 text-black w-fit">{collection_title}/{episode_title}</div>
        <div class="font-semibold">
          <span>下載</span>
          <span class="text-blue mx-0.5">BV1eg411A7qd</span>
          <span>會產生一個資料夾</span>
        </div>
        <div class="bg-gray-200 rounded-md px-1 w-fit text-black">galgame純音樂</div>
        <div class="font-semibold">資料夾內下載內容的檔名為</div>
        <div class="bg-gray-200 rounded-md px-1 w-fit text-black">【galgame純音樂】 夜の向日葵</div>
        <template #trigger>
          <n-input
            v-model:value="dirFmt"
            size="small"
            @blur="store.config.dir_fmt = dirFmt"
            @keydown.enter="store.config.dir_fmt = dirFmt" />
        </template>
      </n-tooltip>

      <div class="mt-2 font-bold">目錄格式(分P)</div>
      <n-tooltip placement="top" trigger="hover" class="w-68vw max-h-45vh" :scrollable="true">
        <div>有分P的影片用這個格式，而不是上面那個</div>
        <available-fmt-fields />
        <div class="font-semibold mt-2">例如格式</div>
        <div class="bg-gray-200 rounded-md p-1 text-black w-fit">
          {collection_title}/{episode_title}/{episode_title}-P{part_order} {part_title}
        </div>
        <div class="font-semibold">
          <span>下載</span>
          <span class="text-blue mx-0.5">BV1NMaXecEsv</span>
          <span>的</span>
          <span class="text-blue mx-0.5">P30</span>
          <span>會建立</span>
        </div>
        <div class="flex flex-col gap-1 text-black">
          <div class="bg-gray-200 rounded-md px-1 w-fit">動畫、遊戲專輯</div>
          <div class="bg-gray-200 rounded-md px-1 w-fit">【高音質】櫻之詩OST</div>
        </div>
        <div class="font-semibold">兩層資料夾，裡面的下載內容的檔名為</div>
        <div class="bg-gray-200 rounded-md px-1 w-fit text-black">【高音質】櫻之詩OST-P30 30.夢の歩みを見上げて</div>
        <template #trigger>
          <n-input
            v-model:value="dirFmtForPart"
            size="small"
            @blur="store.config.dir_fmt_for_part = dirFmtForPart"
            @keydown.enter="store.config.dir_fmt_for_part = dirFmtForPart" />
        </template>
      </n-tooltip>

      <div class="mt-2 font-bold">時間格式</div>
      <n-tooltip placement="top" trigger="hover">
        <div>
          影響欄位
          <span class="rounded bg-gray-500 px-1 select-all">pub_ts</span>
          和
          <span class="rounded bg-gray-500 px-1 select-all">created_ts</span>
          的格式
        </div>
        <div>
          詳細用法請看
          <n-a href="https://docs.rs/chrono/latest/chrono/format/strftime/index.html" target="_blank">
            https://docs.rs/chrono/latest/chrono/format/strftime/index.html
          </n-a>
        </div>
        <template #trigger>
          <n-input
            v-model:value="timeFmt"
            size="small"
            @blur="store.config.time_fmt = timeFmt"
            @keydown.enter="store.config.time_fmt = timeFmt" />
        </template>
      </n-tooltip>
    </n-config-provider>
  </div>
</template>
