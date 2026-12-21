---
title: Indian ragas
description: Interactive scaleset used in Melakarta raga
date: 2022-07-11
cover: saubhagya-gandharv.jpg
layout: app
---

<script setup>
import { defineClientComponent } from 'vitepress'
import { data } from './raga.data'

const ScaleRaga = defineClientComponent(() => {
  return import('./ScaleRaga.vue')
})
</script>

<ScaleRaga :data="data" />