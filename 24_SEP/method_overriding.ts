class animal{
    sound(): void{
        console.log("animal sound")
    }
}

class dog extends animal{
    sound(): void {
        console.log("woof woof!")
    }
}

const d = new dog()
d.sound()