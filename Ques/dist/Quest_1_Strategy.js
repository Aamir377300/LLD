"use strict";
// jab similar types of the things are happen like here the payment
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
// ========================
// CONTEXT CLASS
// ========================
class PaymentProcessor {
    strategy;
    constructor(strategy) {
        this.strategy = strategy;
    }
    // change the strategy or methods of the payment
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    paymentProcess(amount) {
        this.strategy.pay(amount);
    }
}
// ========================
// USAGE
// ========================
const creditCardPayment = new CreditCard();
const paypalPayment = new Paypal();
const bitcoinPayment = new Bitcoin();
// credit card
const processor = new PaymentProcessor(creditCardPayment);
processor.paymentProcess(20);
// paypal
processor.setStrategy(paypalPayment);
processor.paymentProcess(30);
