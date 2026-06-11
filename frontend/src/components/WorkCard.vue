<script setup lang="ts">
import type { CraftWork } from "../types/work";
import LazyImage from "./LazyImage.vue";
import StarRating from "./StarRating.vue";
defineProps<{ work: CraftWork }>();
defineEmits<{ select: [CraftWork]; like: [string]; collect: [string] }>();
</script>

<template>
  <article class="work-card">
    <LazyImage :src="work.images[0]" :alt="work.title" @click="$emit('select', work)" />
    <div class="card-body">
      <h3>{{ work.title }}</h3>
      <p>{{ work.description }}</p>
      <div class="meta"><span>{{ work.difficulty }}</span><span>{{ work.durationHours }} 小时</span></div>
      <div v-if="work.ratingCount > 0" class="rating-row">
        <StarRating :model-value="Math.round(work.averageRating)" readonly size="sm" />
        <span class="rating-score">{{ work.averageRating.toFixed(1) }}</span>
      </div>
      <div class="actions">
        <button @click="$emit('like', work.id)">赞 {{ work.likes }}</button>
        <button @click="$emit('collect', work.id)">{{ work.collected ? "已收藏" : "收藏" }}</button>
      </div>
    </div>
  </article>
</template>
