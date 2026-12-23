<script setup>
import { globalScale, pitchColor, notes, noteColor, getCircleCoord, playNoteOnce, rotateArray, tempo, activeChromaMidi } from '#/use';
import { playChroma, stopChroma } from '#/use/chroma';
import { computed, nextTick, ref, watch } from 'vue';

import { data } from './chroma.data'

const scale = computed(() => {
  const d = data.find(s => s.chroma == globalScale.chroma)
  return d
})

const list = ref()

watch(() => globalScale.chroma, async () => {
  await nextTick()
  const chroma = globalScale.chroma
  let target = list.value?.querySelector(`[data-chroma="${chroma}"]`)
  if (!target) {
    // chroma not in catalog (edited): scroll to the closest listed set
    let best, bestDist = Infinity
    for (const s of data) {
      let dist = 0
      for (let i = 0; i < 12; i++) if (s.chroma[i] != chroma[i]) dist++
      if (dist < bestDist) { bestDist = dist; best = s }
    }
    target = list.value?.querySelector(`[data-chroma="${best?.chroma}"]`)
  }
  target?.scrollIntoView({ block: 'center', behavior: 'smooth' })
}, { immediate: true })

const size = 320
const pad = 20
const viewBox = `${-pad} ${-pad} ${size + 2 * pad} ${size + 2 * pad}`

const intervals = ['P1', 'm2', 'M2', 'm3', 'M3', 'P4', 'TT', 'P5', 'm6', 'M6', 'm7', 'M7']

function intervalFromTonic(pitch) {
  return intervals[(pitch - globalScale.tonic + 12) % 12]
}

const chromaIntervals = computed(() =>
  globalScale.chroma.split('')
    .map((bit, i) => bit == '1' ? intervals[i] : null)
    .filter(Boolean)
    .join(' ')
)

const flower = computed(() => {
  return notes.map((note, pitch) => {
    return {
      note,
      pitch,
      inScale: globalScale.inScale(pitch),
      interval: intervalFromTonic(pitch),
      coord: getCircleCoord(pitch % 12, 12, size * 0.38, 0),
      led: getCircleCoord(pitch % 12, 12, size * 0.38 * 1.16, 0),
      midi: pitch + 57 + (pitch < globalScale.tonic ? 12 : 0),
    }
  })
})

const rotation = computed(() => (-globalScale.tonic + 6) * 30)
const flowerTransform = computed(() => `translate(${size / 2}, ${size / 2}) rotate(${rotation.value})`)

const links = computed(() => {
  const act = flower.value.filter(n => n.inScale).map(n => n.pitch).sort((a, b) => a - b)
  if (act.length < 2) return []
  const seen = new Set()
  const out = []
  for (let i = 0; i < act.length; i++) {
    for (let j = i + 1; j < act.length; j++) {
      const p = act[i]
      const q = act[j]
      const a = flower.value[p].coord
      const b = flower.value[q].coord
      const dp = (p - globalScale.tonic + 12) % 12
      const dq = (q - globalScale.tonic + 12) % 12
      const span = dq >= dp ? dq - dp : dp - dq
      const interval = intervals[span]
      const labeled = !seen.has(interval)
      if (labeled) seen.add(interval)
      let mx = (a.x + b.x) / 2
      let my = (a.y + b.y) / 2
      const len = Math.hypot(mx, my)
      if (len < size * 0.12) {
        const k = (size * 0.15) / Math.max(len, 1)
        mx *= k
        my *= k
      }
      out.push({
        x1: a.x, y1: a.y, x2: b.x, y2: b.y,
        lx: mx, ly: my,
        interval,
        labeled,
        color: noteColor((globalScale.tonic + span) % 12, 3, 1),
      })
    }
  }
  return out
})

function rotateChroma(dir) {
  let chroma = globalScale.chroma.split('')
  do {
    chroma = rotateArray(chroma, dir)
  } while (chroma[0] != '1')
  globalScale.chroma = chroma.join('')
}

const chordNotes = computed(() => {
  return flower.value
    .filter(n => n.inScale)
    .sort((a, b) => ((a.pitch - globalScale.tonic + 12) % 12) - ((b.pitch - globalScale.tonic + 12) % 12))
    .map(n => n.midi)
})

function arpeggiate() {
  chordNotes.value.forEach((midi, i) => {
    setTimeout(() => playNoteOnce(midi), i * 1000 / (2 * tempo.bpm / 60))
  })
}

function togglePitch(pitch) {
  const i = (pitch - globalScale.tonic + 12) % 12
  const chroma = [...globalScale.chroma]
  chroma[i] = chroma[i] == '1' ? '0' : '1'
  globalScale.chroma = chroma.join('')
}

</script>

<template lang='pug'>
.flex
  .flex.flex-col.overflow-y-scroll.min-w-40.p-2.max-h-90vh.items-start.overflow-x-hidden(ref="list")
    .font-mono.border-1.text-xs.flex.gap-1.p-1.rounded-lg.hover-bg-light-900.dark-hover-bg-dark-900.transition(
      v-for="scale in data" :key="scale.chroma"
      :data-chroma="scale.chroma"
      @click="globalScale.chroma = scale.chroma"
      :style="{ borderColor: globalScale.chroma == scale.chroma ? '#888' : 'transparent' }"
      )
      .p-4px.rounded-full(
        v-for="(on, pitch) in scale.chroma" :key="pitch"
        :style="{ backgroundColor: on == 1 ? pitchColor(pitch + globalScale.tonic, 3) : 'hsla(0deg,0%,50%,10%)' }"
        )

  .flex.flex-col.gap-4.p-4.w-full
    .flex.flex-wrap.gap-4.items-start.overflow-hidden
      svg.w-full.max-w-600px.flower-tilt(:viewBox="viewBox" style="touch-action: none")
        g(:transform="flowerTransform")
          g.links(v-memo="[links, rotation]")
            g(v-for="(link, i) in links" :key="i")
              line(
                :x1="link.x1" :y1="link.y1" :x2="link.x2" :y2="link.y2"
                :stroke="link.color" stroke-width="2" stroke-linecap="round"
                )
              text.select-none(
                v-if="link.labeled"
                :x="link.lx" :y="link.ly"
                :font-size="size / 42"
                text-anchor="middle"
                dominant-baseline="middle"
                fill="currentColor"
                :transform="'rotate(' + (-rotation) + ' ' + link.lx + ' ' + link.ly + ')'"
                ) {{ link.interval }}
          g(v-for="note in flower" :key="note.pitch" class="cursor-pointer" @click="togglePitch(note.pitch)" @mouseenter="playNoteOnce(note.midi)" @touchstart="playNoteOnce(note.midi)" v-memo="[note, rotation, globalScale.tonic, activeChromaMidi[note.pitch]]")
            circle.transition(
              :cx="note.coord.x"
              :cy="note.coord.y"
              :r="note.pitch == globalScale.tonic ? size / 14 : size / 18"
              :fill="note.inScale ? noteColor(note.pitch, 3, 1, 0.9) : 'hsla(0deg,0%,50%,20%)'"
              :stroke="note.pitch == globalScale.tonic ? 'currentColor' : 'transparent'"
              stroke-width="3"
              style="transition: all 200ms ease-out"
              )
            text.select-none(
              :x="note.coord.x"
              :y="note.coord.y"
              :font-size="size / 24"
              text-anchor="middle"
              dominant-baseline="middle"
              :fill="note.inScale ? '#fff' : '#999'"
              :transform="'rotate(' + (-rotation) + ' ' + note.coord.x + ' ' + note.coord.y + ')'"
              ) {{ note.note }}
            text.select-none.op-60(
              :x="note.coord.x * 1.32"
              :y="note.coord.y * 1.32"
              :font-size="size / 44"
              text-anchor="middle"
              dominant-baseline="middle"
              fill="currentColor"
              :transform="'rotate(' + (-rotation) + ' ' + (note.coord.x * 1.32) + ' ' + (note.coord.y * 1.32) + ')'"
              ) {{ note.interval }}
            circle.led(
              :class="{ on: activeChromaMidi[note.pitch] }"
              :cx="note.led.x"
              :cy="note.led.y"
              r="4.5"
              )
        g.rotate-btns
          g.cursor-pointer.opacity-50.hover-opacity-100.transition(
            :transform="`translate(30, 30)`"
            @click="rotateChroma(1)"
            v-tooltip.top="'Rotate chroma counter-clockwise'"
            )
            circle(r="14" fill="#3333" stroke="currentColor" stroke-width="1")
            text(y="1" text-anchor="middle" dominant-baseline="middle" font-size="18" fill="currentColor") ↺
          g.cursor-pointer.opacity-50.hover-opacity-100.transition(
            :transform="`translate(${size - 35}, 30)`"
            @click="rotateChroma(-1)"
            v-tooltip.top="'Rotate chroma clockwise'"
            )
            circle(r="14" fill="#3333" stroke="currentColor" stroke-width="1")
            text(y="1" text-anchor="middle" dominant-baseline="middle" font-size="18" fill="currentColor") ↻
        g.play-btns
          g.cursor-pointer.opacity-50.hover-opacity-100.transition(
            :transform="`translate(34, ${size - 8})`"
            @pointerdown.prevent.stop="playChroma(globalScale.chroma, globalScale.tonic)"
            @pointerup="stopChroma(globalScale.chroma, globalScale.tonic)"
            @pointerleave="stopChroma(globalScale.chroma, globalScale.tonic)"
            v-tooltip.top="'Play all notes simultaneously'"
            )
            rect(x="-26" y="-11" width="52" height="22" rx="11" fill="#3333" stroke="currentColor" stroke-width="1")
            text(y="1" text-anchor="middle" dominant-baseline="middle" font-size="9" fill="currentColor") CHORD
          g.cursor-pointer.opacity-50.hover-opacity-100.transition(
            :transform="`translate(${size - 44}, ${size - 8})`"
            @click="arpeggiate"
            v-tooltip.top="'Play notes in order'"
            )
            rect(x="-32" y="-11" width="64" height="22" rx="11" fill="#3333" stroke="currentColor" stroke-width="1")
            text(y="1" text-anchor="middle" dominant-baseline="middle" font-size="9" fill="currentColor") ARPEGGIO

      .flex.flex-wrap.gap-4.items-start(style="flex: 1 200px;")
        ControlScale(style="flex: 0 1 300px")
        .flex.flex-wrap.gap-1(style="flex: 1 200px")
          .flex.flex-col(style="flex:100%")
            span.op-50.text-sm.font-normal {{ scale?.octal }}
            .text-xl.font-bold {{ scale?.title }}
            span.op-50.text-sm.font-mono {{ globalScale.chroma }}
            span.op-50.text-sm {{ chromaIntervals }}
          template(v-for="(cat, c) in scale" :key="c")
            .flex.flex-wrap.gap-1
              .op-70.capitalize {{ c }}:
              template(v-if="Array.isArray(cat)")
                .p-0(v-for="name in cat" :key="name") {{ name }}{{ cat.indexOf(name) < cat.length - 1 ? ', ' : '.' }}
              template(v-else)
                .p-0 {{ cat }}.
      .flex.flex-col.gap-4.w-full
        ChromaRow(
          v-model:chroma="globalScale.chroma" editable)

</template>

<style scoped>
.flower-tilt {
  transform: translateY(-30px) scale(1) perspective(800px) rotateX(28deg);
  transform-origin: 50% 55%;
}

.led {
  fill: #888;
  opacity: 0.3;
  transition: opacity 100ms ease, fill 100ms ease;
  pointer-events: none;
}

.led.on {
  fill: #fff;
  opacity: 1;
}
</style>