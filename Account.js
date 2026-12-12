import Transaction from './Transaction.js';

export class Account {
    constructor(type, balance) {
        this.type = type;
        this.balance = balance;
    }

    /**
     * Deposits a specified amount into the account.
     * @param {*} value - the value of the transaction
     * @returns 
     */
    deposit(value) {
        const transaction = new Transaction(value, 'credit')
        this.balance += transaction.getValue()
    }

    /**
     * Withdraws a specified amount from the account if sufficient funds are available.
     * @param {*} value - the value of the transaction
     * @returns 
     */
    withdraw(value) {
        const transaction = new Transaction(value, 'debit')
        if (this.balance >= transaction.getValue()) {
            this.balance -= transaction.getValue()
            console.log(`Withdrawal of ${value} successful. New balance: ${this.balance}`);
        } else {
            console.log('Insufficient funds for withdrawal.')
        }
    }
}