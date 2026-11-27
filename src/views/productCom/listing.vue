<template>
  <div class="rec-card">
    <div class="rec-img">[ECG Machine]</div>
    <div class="rec-body">
      <div class="rec-title">Hospital 3 Channel 12 Lead ECG Machine AG-BZ010</div>
      <div class="rec-price">$659.00<s>$694.00</s></div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  listArr: {
    type: Object,
    default: () => []
  }
})
</script>

<style lang="scss" scoped>
.rec-card {
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  cursor: pointer;
  &:hover {
    border-color: #008016;
    box-shadow: 0 2px 10px rgba(0, 128, 22, 0.08);
  }
}
.rec-img {
  height: 140px;
  background: linear-gradient(145deg, #eef4f8, #dfeaf2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  font-size: 12px;
}
.rec-body {
  padding: 10px 12px;
}
.rec-title {
  font-size: 13px;
  height: 38px;
  overflow: hidden;
}
.rec-price {
  color: #f86339;
  font-weight: 800;
  margin-top: 6px;
  s {
    color: #909399;
    font-weight: 400;
    font-size: 12px;
    margin-left: 6px;
  }
}
</style>
