const library = []

function book(id,title, author, pages, read) {
    this.id = crypto.randomUUID()
    this.title = title
    this.author = author
    this.pages = pages
    this.read = read
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new book(title, author, pages, read)
    library.push(newBook)
}

function displayBooks() {
    const libraryDiv = document.getElementById('library')
    libraryDiv.innerHTML = ''
    library.forEach(book => {
        const bookDiv = document.createElement('div')
        bookDiv.innerHTML = `
            <table>
            <th>${book.id}</th>
            <tr><td>${book.title}</td></tr>
            <tr><td>${book.author}</td></tr>
            <tr><td>${book.pages}</td></tr>
            <tr><td>${book.read ? 'Yes' : 'No'} <button onclick="changeReadStatus('${book.id}')">Change Status</button></td></tr>
            <tr><td><button onclick="removeBook('${book.id}')">Remove</button></td></tr>
            </table>
        `
        libraryDiv.appendChild(bookDiv)
    })
}

function addBookFromForm(event) {
    event.preventDefault()
    const title = document.getElementById('title').value
    const author = document.getElementById('author').value
    const pages = document.getElementById('pages').value
    const read = document.getElementById('read').checked

    addBookToLibrary(title, author, pages, read)
    displayBooks()
}

function removeBook(id) {
    const bookIndex = library.findIndex(book => book.id === id)
    if (bookIndex !== -1) {
        library.splice(bookIndex, 1)
        displayBooks()
    }
}

function changeReadStatus(id) {
    const book = library.find(book => book.id === id)
    if (book) {
        book.read = !book.read
        displayBooks()
    }
}

const bookForm = document.getElementById('bookForm')
bookForm.addEventListener('submit', addBookFromForm)

addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 310, true)
addBookToLibrary('1984', 'George Orwell', 328, false)
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 281, true)
displayBooks()