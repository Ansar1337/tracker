<script setup>
import router from "@/router/router.js";
import TxList from "@/classes/TxList.js";
import {ref, watch} from "vue";
import {updateTxData} from "@/helpers/dataProvider.js";

const txListArray = defineModel();

const activeKey = ref(null);

function addTxList() {
  txListArray.value.push(new TxList("Новый список"));
}

function deleteTxList(key) {
  txListArray.value.splice(key, 1);
}

function toggleActive(key) {
  activeKey.value = activeKey.value === key ? null : key;
}

function navigateTo(e) {
  e.stopPropagation();
  router.push(`/${e}`);
}


// watch(
//     txListArray,
//     (updatedTxListArray) => {
//       updateTxData(updatedTxListArray);
//     }
// )

/*
1. activeKey = ref(null). Храним состояние ключа активного элемента
2. toggleActive(key) если тогнули активный элемент то меняем его состояние на Null, если нет то наоборот
3. :class="{active: activeKey === key}" можем сравнивать текущий ключ по итерации v-for
* */
</script>

<template>
  <div class="list-container">
    <div class="list-header">
      Списки
      <button class="btn add" @click="addTxList">Добавить</button>
    </div>
{{txListArray}}
    <div class="list-group-content">
      <div class="list-group" v-for="(list,key) in txListArray" :key="key">
        <div class="list-item" :contenteditable="activeKey === key"
             @click="activeKey === key ? ()=>{} : router.push(`/${key}`)"
             @blur="txListArray[key].name = $event.target.innerText"
        >{{
            list.name
          }}
        </div>
        <button class="btn edit" :class="{active: activeKey === key}" @click="toggleActive(key)"></button>
        <button class="btn del" @click="deleteTxList(key)"></button>
      </div>
    </div>
  </div>
</template>

<style scoped>

/*.btn.add{

}*/


.list-container {
  background-color: #1e2130;
  border: 1px solid #3a3f55;
  padding: 8px;
  display: inline-flex;
  flex-direction: column;
  gap: 8px;
  min-width: 200px;
  font-size: 13px;
  color: #cdd1e0;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.list-group {
  display: flex;
  flex-direction: row;
  gap: 4px;
}

.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 8px;
  background-color: #13151f;
  border: 1px solid #3a3f55;
  cursor: pointer;
  flex: 1;
}

.list-item[contenteditable="true"] {
  background-color: #35457a;
  box-shadow: inset 0 0 0 2px #ead361;
  outline: none;
}
</style>