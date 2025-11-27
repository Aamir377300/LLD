class Books {

    name: string
    author: string
    pages: number

    
        constructor(name: string, author: string, pages: number) {
            this.name = name
            this.author = author
            this.pages = pages
        }
        
        details(): string{
            if(this.pages> 100){
                return "Hard Binding"
            }
            else{
                return "Regular Binding"
            }
        }
}


let books1: Books = new Books("ABC", "DEF", 100)

console.log(books1.name)
console.log(books1.author)
console.log(books1.pages)
console.log(books1.details())
