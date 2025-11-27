"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Books {
    name;
    author;
    pages;
    constructor(name, author, pages) {
        this.name = name;
        this.author = author;
        this.pages = pages;
    }
    details() {
        if (this.pages > 100) {
            return "Hard Binding";
        }
        else {
            return "Regular Binding";
        }
    }
}
let books1 = new Books("ABC", "DEF", 100);
console.log(books1.name);
console.log(books1.author);
console.log(books1.pages);
console.log(books1.details());
