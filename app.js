// ===============================
// BOOKVERSE
// app.js
// ===============================

// ---------- BOOK DATA ----------

let books = [

    {
        id:1,
        title:"Clean Code",
        category:"Programming",
        price:35,
        image:"https://m.media-amazon.com/images/I/71nj3JM-igL._AC_UF1000,1000_QL80_.jpg"
    },

    {
        id:2,
        title:"Atomic Habits",
        category:"Self Growth",
        price:28,
        image:"https://static.insales-cdn.com/r/jS7fOz82J94/rs:fit:570:570:1/q:80/plain/images/products/1/121/2933465209/9781529981230-jacket-large.jpg@jpg"
    },

    {
        id:3,
        title:"Deep Work",
        category:"Business",
        price:32,
        image:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1447957962i/25744928.jpg"
    },

    {
        id:4,
        title:"Sapiens",
        category:"History",
        price:30,
        image:"https://bakubookcenter.az/en/get-product-image?fileId=14074"
    },

    {
        id:5,
        title:"The Pragmatic Programmer",
        category:"Programming",
        price:42,
        image:"https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/tpp20.jpg"
    },

    {
        id:6,
        title:"Rich Dad Poor Dad",
        category:"Business",
        price:26,
        image:"https://cdn.kobo.com/book-images/1200d87a-ec1d-4651-826d-52afb86d10f1/1200/1200/False/rich-dad-poor-dad-10.jpg"
    }

];

// ---------- LOCAL STORAGE ----------

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ---------- ELEMENTS ----------

const booksContainer = document.getElementById("booksContainer");

const searchInput = document.getElementById("searchInput");

const cartCount = document.getElementById("cartCount");

const notification = document.getElementById("notification");

const modal = document.getElementById("modal");

const modalImage = document.getElementById("modalImage");

const modalTitle = document.getElementById("modalTitle");

const modalCategory = document.getElementById("modalCategory");

const modalPrice = document.getElementById("modalPrice");

const modalCart = document.getElementById("modalCart");

const close = document.querySelector(".close");

let selectedBook = null;

// ===============================
// RENDER BOOKS
// ===============================

function renderBooks(bookList) {

    if (!booksContainer) return;

    booksContainer.innerHTML = "";

    bookList.forEach(book => {

        booksContainer.innerHTML += `

        <div class="book-card">

            <img src="${book.image}" alt="${book.title}">

            <div class="info">

                <h3>${book.title}</h3>

                <p class="category-text">
                    ${book.category}
                </p>

                <p class="price">
                    $${book.price}
                </p>

                <button onclick="openModal(${book.id})">

                    View Details

                </button>

            </div>

        </div>

        `;

    });

}

renderBooks(books);

// ===============================
// SEARCH
// ===============================

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const filteredBooks = books.filter(book =>

            book.title.toLowerCase().includes(value) ||

            book.category.toLowerCase().includes(value)

        );

        renderBooks(filteredBooks);

    });

}

// ===============================
// CATEGORY FILTER
// ===============================

const categoryButtons = document.querySelectorAll(".category");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn =>

            btn.classList.remove("active-category")

        );

        button.classList.add("active-category");

        const category = button.innerText;

        if (category === "ALL") {

            renderBooks(books);

            return;

        }

        const filtered = books.filter(book =>

            book.category.toUpperCase() === category

        );

        renderBooks(filtered);

    });

});

// ===============================
// SORT
// ===============================

const sortBtn = document.getElementById("sortBtn");

let ascending = true;

if (sortBtn) {

    sortBtn.addEventListener("click", () => {

        const sortedBooks = [...books].sort((a, b) =>

            ascending
                ? a.price - b.price
                : b.price - a.price

        );

        ascending = !ascending;

        renderBooks(sortedBooks);

    });

}

// ===============================
// MODAL
// ===============================

function openModal(id) {

    selectedBook = books.find(book => book.id === id);

    if (!selectedBook) return;

    modal.style.display = "flex";

    modalImage.src = selectedBook.image;
    modalTitle.innerText = selectedBook.title;
    modalCategory.innerText = selectedBook.category;
    modalPrice.innerText = "$" + selectedBook.price;

}

// ===============================
// CLOSE MODAL
// ===============================

if (close) {

    close.addEventListener("click", () => {

        modal.style.display = "none";

    });

}

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});

// ===============================
// CART
// ===============================

function updateCartCount() {

    if (cartCount) {

        cartCount.innerText = cart.length;

    }

    localStorage.setItem("cart", JSON.stringify(cart));

}

updateCartCount();

// ===============================
// ADD TO CART
// ===============================

if (modalCart) {

    modalCart.addEventListener("click", () => {

        if (!selectedBook) return;

        cart.push(selectedBook);

        updateCartCount();

        showNotification("Book added to cart!");

        modal.style.display = "none";

    });

}

// ===============================
// NOTIFICATION
// ===============================

function showNotification(message) {

    if (!notification) return;

    notification.innerText = message;

    notification.classList.add("show");

    setTimeout(() => {

        notification.classList.remove("show");

    }, 2000);

}

// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

    });

}

// ===============================
// CART PAGE
// ===============================

const cartItems = document.getElementById("cartItems");
const totalBooks = document.getElementById("totalBooks");
const totalPrice = document.getElementById("totalPrice");

function renderCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((book, index) => {

        total += Number(book.price);

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${book.image}" alt="${book.title}">

            <div class="cart-item-info">

                <h3>${book.title}</h3>

                <p>${book.category}</p>

                <h4>$${book.price}</h4>

            </div>

            <button
                class="remove-btn"
                onclick="removeFromCart(${index})">

                Remove

            </button>

        </div>

        `;

    });

    if (totalBooks)
        totalBooks.innerText = cart.length;

    if (totalPrice)
        totalPrice.innerText = "$" + total.toFixed(2);

}

renderCart();

// ===============================
// REMOVE BOOK
// ===============================

function removeFromCart(index) {

    cart.splice(index, 1);

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    updateCartCount();

    renderCart();

}

// ===============================
// CHECKOUT
// ===============================

const checkoutBtn = document.getElementById("checkoutBtn");

if(checkoutBtn){

    checkoutBtn.addEventListener("click",()=>{

        if(cart.length===0){

            alert("Your cart is empty!");

            return;

        }

        successModal.style.display="flex";

        cart=[];

        localStorage.setItem("cart",JSON.stringify(cart));

        updateCartCount();

        renderCart();

    });

}

const successModal = document.getElementById("successModal");
const closeSuccess = document.getElementById("closeSuccess");

// ===============================
// PAGE READY
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

    renderCart();

});

if(closeSuccess){

    closeSuccess.addEventListener("click",()=>{

        successModal.style.display="none";

        window.location.href="catalog.html";

    });

}