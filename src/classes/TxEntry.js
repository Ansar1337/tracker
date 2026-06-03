export class TxEntry {
    amount;
    date;
    comment;

    constructor(amount = 0, comment = "", date = Date.now()) {
        this.amount = amount;
        this.date = date;
        this.comment = comment;
    }
}