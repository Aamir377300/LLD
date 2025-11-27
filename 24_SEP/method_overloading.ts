class method_overloading{
    
    add(a: number, b : number): number
    add(a: string, b : string): string
    
    add(a: any, b : any): any{
        return a +b;
    }

}
const m = new method_overloading
console.log(m.add(10,8))
console.log(m.add("Aamir"," Belal"))