"use strict";
// https://cdn-wl-assets.classplus.co/production/single/tlotqm/cce0e74f-ed14-4b27-a990-9fe313aeb5f0.pdf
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
    // change the strategy or methods of the payment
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
