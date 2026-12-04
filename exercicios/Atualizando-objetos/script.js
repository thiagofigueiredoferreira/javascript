const book = {
    title: "O pequeno Principe",
    pages: 96

}
console.log(book.title)

book.pages = 120
console.log(book.pages)

book["title"] = "Dom Casmurro"
console.log(book.title)

console.log(book)