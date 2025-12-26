// jab similar types of the things are happen like here the payment

// https://cdn-wl-assets.classplus.co/production/single/tlotqm/cce0e74f-ed14-4b27-a990-9fe313aeb5f0.pdf

// Payment Things

// ========================
// STRATEGY INTERFACE
// ========================
interface PaymentStrategy{
    pay(amount: number): void
}

class CreditCard implements PaymentStrategy{
    pay(amount: number): void{
        console.log(`pay ${amount} using the creditCard`)
    }
}

class Paypal implements PaymentStrategy{
    pay(amount: number): void {
        console.log(`pay ${amount} using the paypal`)
    }
}

class Bitcoin implements PaymentStrategy{
    pay(amount: number): void {
        console.log(`pay ${amount} using Bitcoin`)
    }
}
// ========================
// CONTEXT CLASS
// ========================
class PaymentProcessor{
    strategy: PaymentStrategy

    constructor(strategy: PaymentStrategy){
        this.strategy = strategy;
    }

    // change the strategy or methods of the payment
    setStrategy(strategy : PaymentStrategy){ // changeStrategy
        this.strategy = strategy
    }

    paymentProcess(amount : number){ // amountPayed (process hona ka scene)
        this.strategy.pay(amount)
    }
}

// ========================
// USAGE
// ========================
const creditCardPayment = new CreditCard()
const paypalPayment = new Paypal()
const bitcoinPayment = new Bitcoin()

// credit card
const processor = new PaymentProcessor(creditCardPayment)
processor.paymentProcess(20)

// paypal
processor.setStrategy(paypalPayment)
processor.paymentProcess(30)