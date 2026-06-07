<script setup>
import {computed, ref} from 'vue';
import router from "@/router/router.js";
import {TxEntry} from "@/classes/TxEntry.js";
import TxList from "@/classes/TxList.js";

const debugVal = ref();

const txLists = defineModel();

const props = defineProps(["id"]);

const txList = computed(() => {
  return txLists.value[props.id];
});

const activeKey = ref(null);

function add() {
  txList.value?.addTransaction(new TxEntry(0, "Комментарий", Date.now()));
}

function remove(tx) {
  const i = txList.value.transactions.indexOf(tx);
  txList.value?.transactions.splice(i, 1);
}

const totalSum = computed(() => {
  return filteredTransactions.value.reduce((acc, transaction) => {
    if (!Number.isFinite(transaction.amount)) {
      return acc;
    }
    return acc + transaction.amount;
  }, 0);
});

function toggleActive(key) {
  activeKey.value = activeKey.value === key ? null : key;
}

function editAmount(tx, $event) {
  let value;
  if (!Number.isFinite(+$event.target.innerText)) {
    value = $event.target.innerText;
    $event.target.style.backgroundColor = "red";
  } else {
    value = Number($event.target.innerText);
    $event.target.style.backgroundColor = "";
  }
  tx.amount = value;
}

/*
* Фильтр
* */

const filterDateFrom = ref("");
const filterDateTo = ref("");
const filterComment = ref("");

const activeFilterDateFrom = ref("");
const activeFilterDateTo = ref("");
const activeFilterComment = ref("");

function applyFilters() {
  activeFilterDateFrom.value = filterDateFrom.value;
  activeFilterDateTo.value = filterDateTo.value;
  activeFilterComment.value = filterComment.value;
}

function resetFilters() {
  filterDateFrom.value = "";
  filterDateTo.value = "";
  filterComment.value = "";
  applyFilters();
}

function getDateTimeValue(txDate) {
  const date = new Date(txDate);
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date - offset).toISOString().slice(0, 16);
}

const filteredTransactions = computed(() => {
  return txList.value.transactions.filter((tx) => {
    if (activeFilterDateFrom.value) {
      if (tx.date < new Date(activeFilterDateFrom.value).getTime()) {
        return false;
      }
    }
    if (activeFilterDateTo.value) {
      if (tx.date > new Date(activeFilterDateTo.value).getTime()) {
        return false;
      }
    }
    if (activeFilterComment.value) {
      if (!tx.comment.toLowerCase().includes(activeFilterComment.value.toLowerCase())) {
        return false;
      }
    }
    return true;
  });
});

</script>

<template>
  <!--  <div>id: {{ id }}</div>-->
  <!--    <div>records: {{ records }}</div>-->
<!--  <div>records: {{ txList.transactions }}</div>-->

  <div class="list-records" v-if="txList">
    <div class="panel-title">ЗАПИСИ СПИСКА: {{ txList.name }}

      <button @click="router.back()">Назад</button>
    </div>

    <div class="filter-section">
      <div class="filter-fields">
        <label>дата ОТ
          <input type="datetime-local" class="input-field" v-model="filterDateFrom">
        </label>

        <label>дата ПО
          <input type="datetime-local" class="input-field" v-model="filterDateTo">
        </label>

        <label>Комментарий
          <input type="text" class="input-field wide" v-model="filterComment">
        </label>

        <button class="btn" @click="applyFilters">Найти</button>
        <button class="btn" @click="resetFilters">Сброс</button>
      </div>
    </div>

    <div class="records">
      <div v-for="(tx, key) in filteredTransactions" :key="key"
           class="record-row">
        <div class="record-left">
          <div class="btn-field small" :contenteditable="activeKey === key"
               @blur="tx.comment = $event.target.innerText">
            {{ tx.comment }}
          </div>
          <input class="input-field"
                 :readonly="activeKey !== key"
                 type="datetime-local"
                 :value="getDateTimeValue(tx.date)"
                 @blur="tx.date = new Date($event.target.value).getTime();"
          />
        </div>
        <div class="btn-field sum"
             :contenteditable="activeKey === key"
             @blur="editAmount(tx,$event)"
        >{{ tx.amount }}
        </div>
        <div class="record-actions">
          <button class="btn edit" :class="{active: activeKey === key}" @click="toggleActive(key)"></button>
          <button class="btn del" @click="remove(tx)"></button>
        </div>
      </div>
    </div>

    <div class="footer">
      <button class="btn add" @click="add">Добавить</button>
      <div class="total-val wide">Итого: {{ totalSum }}</div>
    </div>
  </div>
</template>

<style scoped>
.list-records {
  background-color: #1e2130;
  border: 1px solid #3a3f55;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 420px;
  font-size: 13px;
  color: #cdd1e0;
}

.panel-title {
  padding: 4px 10px;
  align-self: flex-start;
  font-weight: 600;
  letter-spacing: 0.05em;
  font-size: 15px;
}

.filter-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  border: 1px solid #3a3f55;
  padding: 6px;
}

.filter-fields {
  display: flex;
  gap: 6px;
}

.btn-filter,
.btn-field {
  padding: 4px 10px;
  cursor: pointer;
  font-size: 13px;
}

.input-field.wide,
.btn-field.wide,
.total-val.wide {
  flex: 1;
  text-align: center;
}

.btn-field.sum {
  flex: 1;
  text-align: center;
}

.btn-field.small {
  /*width: 80px;*/
}

.btn-ok {
  color: #98c379;
}

/*.records {
  display: flex;
  flex-direction: column;
}*/

.record-row {
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid #3a3f55;
  padding: 6px;
}

.record-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
  /*flex: 1;*/
}

.record-actions {
  display: flex;
  flex-direction: row;
  gap: 4px;
}

.footer {
  display: flex;
  gap: 6px;
}

.btn-field[contenteditable="true"],
.record-row .input-field:not([readonly]) {
  background-color: #35457a;
  box-shadow: inset 0 0 0 2px #ead361;
  outline: none;
}
</style>