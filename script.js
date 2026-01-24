function Book(title,author,pages){
    this.title = title
    this.author = author
    this.pages = pages
    this.id = crypto.randomUUID()
}
library = []

function addBookToLibrary(title,author,pages){
book = new Book(title,author,pages)
library.push(book)
}


console.log(addBookToLibrary("hola","juan","60"))
console.log(library)
addBookToLibrary("hola","pepe","40")
addBookToLibrary("La Odisea","Homero","600")
addBookToLibrary("La Puta Vida","Jordi Wild","150")
console.table(library)


bookshelf = document.querySelector("#bookshelf")

function runAround(array){
    array.forEach(element => {
        item = document.createElement("div")
        item.classList.add("item")
        for (let key in element){
            info = document.createElement("p")
            info.textContent = `${key}: ${element[key]}`
            item.appendChild(info)
        }
        bookshelf.appendChild(item)        
    }
);
 
}

runAround(library)