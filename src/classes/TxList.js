import {TxEntry} from "@/classes/TxEntry.js";

export default class TxList {
    /*
    ## 4) Трекер расходов со списками

**Сюжет:** простой учёт денег без “умных” правил.

**Фичи:**

* списки (кошельки / проекты / поездки)
* записи: сумма, дата, комментарий
* фильтрация по спискам и датам
* итоги за период
* визуализация (простые графики)

**Ключевая сложность:** агрегирование данных и работа с датами.
    * */
    transactions = [];
    name = "";
    createdAt;

    constructor(name, createdAt = Date.now(), transactions = []) {
        this.name = name;
        this.createdAt = createdAt;
        this.transactions = transactions;
    }

    // Добавление, редактирование, удаление транцакций

    addTransaction(transaction) {
        if (transaction instanceof TxEntry) {
            this.transactions.push(transaction);
        }
    }

    editTransaction(transactionId, newComment, newAmount, newDate) {
        const transaction = this.transactions[transactionId];

        if ((typeof transactionId !== "number") || (transaction)) {
            return;
        }

        if (newComment) {
            transaction.comment = newComment;
        }
        if (newAmount) {
            transaction.amount = newAmount;
        }
        if (newDate) {
            transaction.date = newDate;
        }
    }

    deleteTransaction(transactionId) {
        this.transactions.splice(transactionId, 1);
    }

    filter(dateFrom = null, dateTo = null, name = "") {
        // return summary
    }
}