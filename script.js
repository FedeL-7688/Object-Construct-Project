
function checkState(element){
    if (element){
        element = "The book has been read ✔️"
    }
    else {
        element = "The book has NOT been read ❌"
    }
    return element
}
function idGenerator(key){
    
  let storedId = localStorage.getItem(key)

  if (!storedId) {
    storedId = crypto.randomUUID()
    localStorage.setItem(key, storedId)
  }

  return storedId
}

function removeBook(id) {
  const index = library.findIndex(book => book.id === id)

  if (index !== -1) {
    library.splice(index, 1)
  }
}

function Book(title,author,pages,readState){
    this.title = title
    this.author = author
    this.pages = pages
    this.readState = checkState(readState)
    this.id = idGenerator(title);
    
}
library = []

function addBookToLibrary(title,author,pages,readState){
book = new Book(title,author,pages,readState)
library.push(book)
}

console.log(addBookToLibrary("hola","juan","60",true))
addBookToLibrary("Hola","pepe","40",false)
addBookToLibrary("La Odisea","Homero","600",false)
addBookToLibrary("La Puta Vida","Jordi Wild","150",false)
console.table(library)


bookshelf = document.querySelector("#bookshelf")

function runAround(array){
    bookshelf.innerHTML = ""
    // array.forEach(element => {
    //     let item= document.querySelector(`[data-id="${element.id}"]`)

    //     if(!item){item = document.createElement("div")
    //     item.classList.add("item")
    //     item.dataset.id=element.id
    //     deleteBtn = document.createElement("button")
    //     deleteBtn.textContent = "Delete"
    //     deleteBtn.addEventListener("click",()=>{
    //         removeBook(element.id)
    //         runAround(library)
    //     })
    //     item.append(deleteBtn)
    //     bookshelf.appendChild(item)
        
    // }   else{item.innerHTML = ""
    // } 
    //     for (let key in element){
    //         info = document.createElement("p")
    //         info.textContent = `${key}: ${element[key]}`
            
    //         item.append(info)
    //     }
    //       item.append(deleteBtn)
    // });

     array.forEach(element => {
    const item = document.createElement("div")
    item.classList.add("item")
    item.dataset.id = element.id

    for (let key in element) {
      const info = document.createElement("p")
      info.textContent = `${key}: ${element[key]}`
      item.append(info)
    }

    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"
    deleteBtn.addEventListener("click", () => {
      removeBook(element.id)
      runAround(library)
    })

    item.append(deleteBtn)
    bookshelf.appendChild(item)
  })


}


runAround(library)

openDiag = document.querySelector("#openDiag")
closeDiag = document.querySelector("#closeDiag")
form = document.querySelector("#form")
openDiag.addEventListener("click", ()=>form.show())
closeDiag.addEventListener("click",()=>form.close())

bookName = document.querySelector("#book")
bookAuthor = document.querySelector("#author")
bookPages = document.querySelector("#pages")
bookRead = document.querySelector("#read")



loadBook = document.querySelector("#loadBook")
loadBook.addEventListener("click",()=>{
    event.preventDefault()
    addBookToLibrary(bookName.value,bookAuthor.value,bookPages.value,bookRead.checked)
    runAround(library)
    form.close()
})