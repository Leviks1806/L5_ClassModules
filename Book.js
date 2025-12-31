export class Book {
    #title;
    #author;
    #pages;
    #isRead;

    constructor(title = '', author = '', pages = 0, isRead = false) {
        this.#title = title;
        this.#author = author;
        this.#pages = pages;
        this.#isRead = isRead;
    }

    get title() {
        return this.#title;
    }

    get author() {
        return this.#author;
    }

    get pages() {
        return this.#pages;
    }

    get isRead() {
        return this.#isRead;
    }

    set title(newTitle) {
        if (typeof newTitle === 'string') {
            this.#title = newTitle;
        } else {
            console.error('Название должно быть строкой');
        }
    }

    set author(newAuthor) {
        if (typeof newAuthor === 'string') {
            this.#author = newAuthor;
        } else {
            console.error('Автор должен быть строкой');
        }
    }

    set pages(newPages) {
        if (typeof newPages === 'number' && newPages >= 0) {
            this.#pages = newPages;
        } else {
            console.error('Количество страниц должно быть неотрицательным числом');
        }
    }

    set isRead(status) {
        if (typeof status === 'boolean') {
            this.#isRead = status;
        } else {
            console.error('Статус прочтения должен быть boolean');
        }
    }

    show() {
        console.log('=== Информация о книге ===');
        console.log(`Название: ${this.#title}`);
        console.log(`Автор: ${this.#author}`);
        console.log(`Страниц: ${this.#pages}`);
        console.log(`Прочитана: ${this.#isRead ? 'Да' : 'Нет'}`);
        console.log('=========================');
        return this;
    }

    delete() {
        this.#title = null;
        this.#author = null;
        this.#pages = null;
        this.#isRead = null;

        const proto = Object.getPrototypeOf(this);
        Object.setPrototypeOf(this, null);

        console.log('Экземпляр книги удален');
        return null;
    }

    copy() {
        return this;
    }

    #markAsRead() {
        this.#isRead = true;
        console.log(`Книга "${this.#title}" отмечена как прочитанная`);
    }

    readBook() {
        this.#markAsRead();
        return this;
    }

    static clone(book) {
        if (book instanceof Book) {
            return new Book(book.title, book.author, book.pages, book.isRead);
        }
        return new Book();
    }
}