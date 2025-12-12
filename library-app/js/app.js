// ----------------------------
// LOGIN WITH AJAX → PHP
// ----------------------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const user = {
            username: document.getElementById("username").value,
            password: document.getElementById("password").value
        };

        const response = await fetch("server/login.php", {
            method: "POST",
            body: JSON.stringify(user)
        });

        const result = await response.json();

        const messageDiv = document.getElementById("message");

        if (result.status === "success") {
            messageDiv.innerText = result.message;

            setTimeout(() => {
                window.location.href = "landing.html";
            }, 1000);
        } else {
            messageDiv.style.color = "red";
            messageDiv.innerText = result.message;
        }
    });
}

// ----------------------------
// BOOK MANAGEMENT (AJAX)
// ----------------------------
const bookForm = document.getElementById("bookForm");
const bookListUl = document.querySelector("#bookList ul");

async function loadBooks() {
    const response = await fetch("server/books.php");
    const books = await response.json();
    renderBookList(books);
}

if (bookForm) {
    loadBooks();

    bookForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const book = {
            title: document.getElementById("title").value,
            author: document.getElementById("author").value,
            year: document.getElementById("year").value
        };

        await fetch("server/books.php", {
            method: "POST",
            body: JSON.stringify(book)
        });

        bookForm.reset();
        loadBooks();
    });
}

async function deleteBook(index) {
    await fetch("server/books.php", {
        method: "DELETE",
        body: JSON.stringify({ index })
    });

    loadBooks();
}

function renderBookList(books) {
    bookListUl.innerHTML = "";

    books.forEach((book, index) => {
        const li = document.createElement("li");
        li.innerText = `${book.title} by ${book.author} (${book.year})`;

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.addEventListener("click", () => deleteBook(index));

        li.appendChild(deleteBtn);
        bookListUl.appendChild(li);
    });
}
