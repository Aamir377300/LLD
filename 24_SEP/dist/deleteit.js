"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CreditCard {
    pay(amount) {
        console.log(`pay ${amount} using the creditCard`);
    }
}
class Paypal {
    pay(amount) {
        console.log(`pay ${amount} using the paypal`);
    }
}
class Bitcoin {
    pay(amount) {
        console.log(`pay ${amount} using Bitcoin`);
    }
}
class PaymentProcessor {
    strategy;
    constructor(strategy) {
        this.strategy = strategy;
    }
    // change the strategy or methods of teh payment
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    paymentProcess(amount) {
        this.strategy.pay(amount);
    }
}
const creditCardPayment = new CreditCard();
const paypalPayment = new Paypal();
const bitcoinPayment = new Bitcoin();
// credit card
const processor = new PaymentProcessor(creditCardPayment);
processor.paymentProcess(20);
// paypal
processor.setStrategy(paypalPayment);
processor.paymentProcess(30);
