<template>
  <svg :class="svgClass" aria-hidden="true" v-on="$listeners">
    <use :xlink:href="iconName"></use>
  </svg>
</template>

<script setup>
import { computed } from 'vue';

// 接收传入的图标类名和图标名称
const props = defineProps({
  iconClass: {
    type: String,
    required: true
  },
  iconName: {
    type: String,
    required: true
  }
});

// 根据传入的图标类名计算出最终的SVG类名
const svgClass = computed(() => `svg-icon ${props.iconClass}`);
</script>

<style scoped>
.svg-icon {
  width: 1em;
  height: 1em;
  fill: currentColor;
  vertical-align: -0.15em;
  overflow: hidden;
}
</style>