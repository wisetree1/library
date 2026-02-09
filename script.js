"use strict";

let addBtn = document.querySelector(".add-btn");
let booksContainer = document.querySelector(".books-container");

let sampleBook = document.querySelector(".book");
let sampleReadBtn = document.querySelector(".read-btn");
sampleReadBtn.onclick = () => readBtnAction(sampleBook);

let sampleEditBtn = document.querySelector(".edit-btn");
sampleEditBtn.onclick = () => editBtnAction(sampleBook, dialogForm);

let sampleDeleteBtn = document.querySelector(".delete-btn");
sampleDeleteBtn.onclick = () => deleteBtnAction(sampleBook);

let newBookDialog = document.querySelector("#new-book-dialog");
let dialogForm = document.querySelector(".dialog-form");
let confirmBtn = document.querySelector("#confirm-btn");
let cancelBtn = document.querySelector("#cancel-btn");

addBtn.onclick = () => addBtnAction(newBookDialog, dialogForm);

cancelBtn.onclick = () => {
    newBookDialog.close();
}

newBookDialog.addEventListener("close", () => {
    dialogForm.reset();
});

class Book {
    id = crypto.randomUUID();
    title;
    author;
    pagesNum;
    isRead;
    
    constructor(title, author, pagesNum, isRead) {
        this.title = title;
        this.author = author;
        this.pagesNum = pagesNum;
        this.isRead = (isRead !== null && isRead === "on");
    }
}

function createCardBottomRow() {
    const svgNS = "http://www.w3.org/2000/svg";

    let bottomRow = document.createElement("div");
    bottomRow.classList.add("bottom-row");

    let readBtn = document.createElement("button");
    readBtn.classList.add("read-btn");
    readBtn.setAttribute("type", "button");

    let readSvg = document.createElementNS(svgNS, "svg");
    readSvg.classList.add("clickable", "hoverable");
    readSvg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    readSvg.setAttributeNS(null, "viewBox", "0 -960 960 960");
    readSvg.setAttribute("height", "24px");
    readSvg.setAttribute("width", "24px");
    readSvg.setAttribute("fill", "#000000");

    let readSvgPath = document.createElementNS(svgNS, "path");
    readSvgPath.setAttribute("d", "M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z");
    readSvg.appendChild(readSvgPath);
    readBtn.appendChild(readSvg);

    readBtn.onclick = () => readBtnAction(bottomRow.parentElement);

    let rightSide = document.createElement("div");
    rightSide.classList.add("right-side");

    let editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.setAttribute("type", "button");
    editBtn.onclick = () => editBtnAction(bottomRow.parentElement, dialogForm);

    let editSvg = document.createElementNS(svgNS, "svg");
    editSvg.classList.add("clickable", "hoverable");
    editSvg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    editSvg.setAttributeNS(null, "viewBox", "0 -960 960 960"); 
    editSvg.setAttribute("height", "24px");
    editSvg.setAttribute("width", "24px");
    editSvg.setAttribute("fill", "#000000");

    let editSvgPath = document.createElementNS(svgNS, "path");
    editSvgPath.setAttribute("d", "M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z");
    editSvg.appendChild(editSvgPath);
    editBtn.appendChild(editSvg);

    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.setAttribute("type", "button");    
    deleteBtn.onclick = () => deleteBtnAction(bottomRow.parentElement);

    let deleteSvg = document.createElementNS(svgNS, "svg");
    deleteSvg.classList.add("clickable", "hoverable");
    deleteSvg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    deleteSvg.setAttributeNS(null, "viewBox", "0 -960 960 960"); 
    deleteSvg.setAttribute("height", "24px");
    deleteSvg.setAttribute("width", "24px");
    deleteSvg.setAttribute("fill", "#000000");

    let deleteSvgPath = document.createElementNS(svgNS, "path");
    deleteSvgPath.setAttribute("d", "M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z");
    deleteSvg.appendChild(deleteSvgPath);
    deleteBtn.appendChild(deleteSvg);

    rightSide.appendChild(editBtn);
    rightSide.appendChild(deleteBtn);

    bottomRow.appendChild(readBtn);
    bottomRow.appendChild(rightSide);

    return bottomRow;
}

function createBookCard(book) {
    let bookContainer = document.createElement("div");
    bookContainer.classList.add("book");
    bookContainer.classList.add(book.isRead ? "read" : "not-read");
    bookContainer.dataset["id"] = book.id;
    
    let title = document.createElement("p");
    title.classList.add("title");
    title.appendChild(document.createTextNode(book.title));
    
    let pagesNum = document.createElement("span");
    pagesNum.classList.add("pages-num");
    pagesNum.appendChild(document.createTextNode(book.pagesNum));

    let author = document.createElement("span");
    author.classList.add("author");
    author.appendChild(document.createTextNode(book.author));
    
    let description = document.createElement("p");
    description.classList.add("description");
    description.appendChild(author);
    description.appendChild(document.createTextNode(", "));
    description.appendChild(pagesNum);
    description.appendChild(document.createTextNode(" pages"));
    
    let bottomRow = createCardBottomRow();
    
    bookContainer.appendChild(title);
    bookContainer.appendChild(description);
    bookContainer.appendChild(bottomRow);
    
    return bookContainer;
}

function htmlAddBook(book, booksContainer) {
    let bookContainer = createBookCard(book);
    booksContainer.appendChild(bookContainer);
}

function htmlAddBook(book, booksContainer) {
    let bookContainer = createBookCard(book);
    booksContainer.appendChild(bookContainer);
}

function htmlEditBook(book, bookEdit) {
    let targetBook = document.querySelector(`[data-id="${bookEdit}"]`);
    targetBook.querySelector(".title").textContent = book.title;
    targetBook.querySelector(".author").textContent = book.author;
    targetBook.querySelector(".pages-num").textContent = book.pagesNum;

    if (book.isRead) {
        targetBook.classList.remove("not-read");
        targetBook.classList.add("read");
    } else {
        targetBook.classList.remove("read");
        targetBook.classList.add("not-read");
    }
}

dialogForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let formData = new FormData(dialogForm);
    let book = new Book(formData.get('book-title'), formData.get('book-author'), formData.get('book-pages-num'), formData.get('book-read'));

    let bookEdit = formData.get("book-edit");
    if (bookEdit != "") {
        htmlEditBook(book, bookEdit);
    } else {
        htmlAddBook(book, booksContainer);
    }

    dialogForm.reset();
    newBookDialog.close();
});

function addBtnAction(dialog, form) {
    form.elements["book-edit"].value = "";
    dialog.showModal();
}

function readBtnAction(parentBookContainer) {
    if (parentBookContainer === null) {
        throw new Error("parentBookContainer is null");
    }
    parentBookContainer.classList.toggle("read");
    parentBookContainer.classList.toggle("not-read");
}

function editBtnAction(parentBookContainer, form) {
    if (parentBookContainer === null) {
        throw new Error("parentBookContainer is null");
    }

    form.elements["book-title"].value = parentBookContainer.querySelector(".title").textContent;
    form.elements["book-author"].value = parentBookContainer.querySelector(".author").textContent;
    form.elements["book-pages-num"].value = parentBookContainer.querySelector(".pages-num").textContent;
    form.elements["book-read"].checked = parentBookContainer.classList.contains("read");
    form.elements["book-edit"].value = parentBookContainer.dataset.id;

    newBookDialog.showModal();
}

function deleteBtnAction(parentBookContainer) {
    if (parentBookContainer === null) {
        throw new Error("parentBookContainer is null");
    }
    parentBookContainer.remove();
}