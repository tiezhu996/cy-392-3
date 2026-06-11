<script setup lang="ts">
import { computed } from "vue";
import type { CraftWork } from "../types/work";
import { useWorkStore } from "../stores/workStore";
import StarRating from "./StarRating.vue";

const props = defineProps<{ work: CraftWork | null }>();
defineEmits<{ close: []; follow: [string] }>();

const store = useWorkStore();

const userRating = computed(() => props.work ? store.getUserRating(props.work.id) : 0);

function handleRate(score: number) {
  if (props.work) store.rate(props.work.id, score);
}
</script>

<template>
  <div v-if="work" class="detail-mask" @click.self="$emit('close')">
    <section class="detail">
      <button class="close" @click="$emit('close')">×</button>
      <div class="carousel"><img v-for="img in work.images" :key="img" :src="img" :alt="work.title" /></div>
      <h2>{{ work.title }}</h2>
      <div class="rating-section">
        <div class="avg-rating">
          <StarRating :model-value="Math.round(work.averageRating)" readonly size="md" />
          <span class="rating-text">
            <strong>{{ work.ratingCount > 0 ? work.averageRating.toFixed(1) : '暂无' }}</strong>
            <span v-if="work.ratingCount > 0"> 分 · {{ work.ratingCount }} 人评价</span>
          </span>
        </div>
        <div class="user-rating">
          <span class="rating-label">我的评分：</span>
          <StarRating :model-value="userRating" @update:model-value="handleRate" size="lg" />
        </div>
      </div>
      <p>{{ work.description }}</p>
      <h3>材料清单</h3><ul><li v-for="m in work.materials" :key="m">{{ m }}</li></ul>
      <h3>制作步骤</h3><ol><li v-for="step in work.steps" :key="step">{{ step }}</li></ol>
      <footer><strong>{{ work.author.name }}</strong><span>{{ work.author.bio }}</span><button @click="$emit('follow', work.author.id)">{{ work.author.followed ? "已关注" : "关注作者" }}</button></footer>
    </section>
  </div>
</template>
