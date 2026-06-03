<script setup>
import {ref, watch} from "vue";
import {getTxData, updateTxData} from "@/helpers/dataProvider.js";

const txLists = ref(getTxData());

watch(
    txLists,
    (updatedTxListArray) => {
      updateTxData(updatedTxListArray);
    },
    {deep: true}
);

</script>

<template>
  <router-view v-model="txLists"/>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  width: 260px;
  height: 100%;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 16px 12px;
  flex-shrink: 0;
}

.sidebar-title {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}

img {
  width: 25px;
  height: 25px;
}

.list-group {
  padding: 0 8px 8px;
}

.list-group-label {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
}

.list-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 8px;
  border-radius: 6px;
  cursor: pointer;
}

.list-info {
  flex: 1;
  min-width: 0;
}

.list-name {
  font-size: 13px;
  font-weight: 500;
}
</style>
