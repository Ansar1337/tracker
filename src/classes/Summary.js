class Summary {
    transactions;
    total;
    count;
    date;

    constructor(transactions = [], date = Date.now()) {
        this.transactions = transactions;
        this.total = transactions.reduce((acc, {amount}) => acc + amount, 0);
        this.count = transactions.length;
        this.date = date;
    }

    calculateForPeriod() {
        // total, count, dateFrom, dateTo
        // return summary for period
    }
}
