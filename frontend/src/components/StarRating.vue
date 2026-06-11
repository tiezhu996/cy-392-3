<script setup lang="ts">
import { computed, ref, watch } from "vue";

const props = defineProps<{
  modelValue: number;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
}>();

const emit = defineEmits<{
  "update:modelValue": [number];
}>();

const currentValue = ref(props.modelValue);
const hoverValue = ref(0);

watch(() => props.modelValue, (val) => {
  currentValue.value = val;
});

const displayValue = computed(() => hoverValue.value || currentValue.value);

function setRating(score: number) {
  if (props.readonly) return;
  currentValue.value = score;
  emit("update:modelValue", score);
}

function onHover(score: number) {
  if (props.readonly) return;
  hoverValue.value = score;
}

function onLeave() {
  hoverValue.value = 0;
}
</script>

<template>
  <div class="star-rating" :class="[size || 'md', { readonly }]" @mouseleave="onLeave">
    <span
      v-for="i in 5"
      :key="i"
      class="star"
      :class="{ active: i <= displayValue, interactive: !readonly }"
      @click="setRating(i)"
      @mouseenter="onHover(i)"
    >★</span>
  </div>
</template>

<style scoped>
.star-rating {
  display: inline-flex;
  gap: 2px;
  user-select: none;
}
.star {
  color: #d1d5db;
  transition: color 0.15s;
  line-height: 1;
}
.star.active {
  color: #f59e0b;
}
.star.interactive {
  cursor: pointer;
}
.star.interactive:hover {
  transform: scale(1.15);
}
.star-rating.sm .star { font-size: 14px; }
.star-rating.md .star { font-size: 18px; }
.star-rating.lg .star { font-size: 24px; }
.star-rating.readonly .star { cursor: default; }
</style>
