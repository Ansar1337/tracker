import TxList from "@/classes/TxList.js";
import {TxEntry} from "@/classes/TxEntry.js";

function getMockData() {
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

    const recordsList = [record1, record2, record3];
    localStorage.setItem("txData", JSON.stringify(recordsList));

    return recordsList;
}

function getFromLocalStorage() {
    // реализовать
    const data = JSON.parse(localStorage.getItem("txData"));

    return data.map(listData => {
        const list = new TxList(listData.name, listData.createdAt);
        list.transactions = listData.transactions.map(tx =>
            new TxEntry(tx.amount, tx.comment, tx.date)
        );
        return list;
    });
}

export function getTxData() {
    return getFromLocalStorage() ?? getMockData();
}

export function updateTxData(txData) {
    localStorage.setItem("txData", JSON.stringify(txData));
}