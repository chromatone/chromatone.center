---
title: MIDI Roll
description: Record all MIDI notes on an infinite roll
layout: app
cover: midi-roll.png
date: 2022-06-16
---
<script setup>
import { defineClientComponent } from 'vitepress'

const MidiRoll = defineClientComponent(() => {
  return import('./MidiRoll.vue')
})
</script>

<MidiRoll style="position: sticky; top: 0;" />


<div style="break-before: column; break-after:column"></div>

::: info

1. Play some notes on your MIDI controller or computer keyboard and watch them appear on the endless roll.
2. Drag or scroll over the canvas to change the roll speed.
3. Press the <i class="p-3 mr-1 i-la-arrow-up"></i> (<i class="p-3 mr-1 i-la-arrow-left"></i> ) button to change the plot direction
4. Press the <i class="p-3 mr-1 i-la-expand"></i> button to expand the app to full screen
5. Press the <i class="p-3 mr-1 i-hugeicons-play"></i>/<i class="p-3 mr-1 i-hugeicons-pause"></i> icon or anywhere on the canvas to send MIDI play/pause signal to all connected MIDI devices
6. Press the <i class="p-3 mr-1 i-hugeicons-stop"></i> icon or double click on the canvas to send MIDI play/pause signal to all connected MIDI devices
7. Use MIDI channel filter to show only the desired channels.

:::