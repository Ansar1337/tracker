<script setup>
import {ref} from "vue";
import TxList from "@/classes/TxList.js";
import {TxEntry} from "@/classes/TxEntry.js";

const record1 = new TxList("Расходы");
const record2 = new TxList("Покупки");
const record3 = new TxList("Покупки");

record1.addTransaction(new TxEntry(100, "Grocery", Date.now()));
record1.addTransaction(new TxEntry(200, "Grocery", Date.now()));
record1.addTransaction(new TxEntry(300, "Grocery", Date.now()));

record2.addTransaction(new TxEntry(100, "Cinema", Date.now()));
record2.addTransaction(new TxEntry(200, "Cinema", Date.now()));
record2.addTransaction(new TxEntry(300, "Cinema", Date.now()));

record3.addTransaction(new TxEntry(100, "Shopping", Date.now()));
record3.addTransaction(new TxEntry(200, "Shopping", Date.now()));
record3.addTransaction(new TxEntry(300, "Shopping", Date.now()));

const records = ref([record1, record2, record3]);
</script>

<template>
  <router-view v-model="records"/>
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
