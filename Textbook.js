import { Book } from './Book.js';

export class Textbook extends Book {
    #subject;
    #gradeLevel;
    #hasAnswers;

    constructor(title = '', author = '', pages = 0, isRead = false,
        subject = '', gradeLevel = 1, hasAnswers = false) {
        super(title, author, pages, isRead);
        this.#subject = subject;
        this.#gradeLevel = gradeLevel;
        this.#hasAnswers = hasAnswers;
    }

    get subject() {
        return this.#subject;
    }

    get gradeLevel() {
        return this.#gradeLevel;
    }

    get hasAnswers() {
        return this.#hasAnswers;
    }

    set subject(newSubject) {
        if (typeof newSubject === 'string') {
            this.#subject = newSubject;
        } else {
            console.error('Предмет должен быть строкой');
        }
    }

    set gradeLevel(level) {
        if (typeof level === 'number' && level >= 1 && level <= 11) {
            this.#gradeLevel = level;
        } else {
            console.error('Класс должен быть числом от 1 до 11');
        }
    }

    set hasAnswers(hasAnswers) {
        if (typeof hasAnswers === 'boolean') {
            this.#hasAnswers = hasAnswers;
        } else {
            console.error('Наличие ответов должно быть boolean');
        }
    }

    show() {
        console.log('=== Информация об учебнике ===');
        console.log(`Название: ${this.title}`);
        console.log(`Автор: ${this.author}`);
        console.log(`Страниц: ${this.pages}`);
        console.log(`Прочитан: ${this.isRead ? 'Да' : 'Нет'}`);
        console.log(`Предмет: ${this.#subject}`);
        console.log(`Класс: ${this.#gradeLevel}`);
        console.log(`Есть ответы: ${this.#hasAnswers ? 'Да' : 'Нет'}`);
        console.log('==============================');
        return this;
    }

    delete() {
        this.#subject = null;
        this.#gradeLevel = null;
        this.#hasAnswers = null;

        super.delete();

        console.log('Экземпляр учебника удален');
        return null;
    }

    copy() {
        return new Textbook(
            this.title,
            this.author,
            this.pages,
            this.isRead,
            this.#subject,
            this.#gradeLevel,
            this.#hasAnswers
        );
    }

    static clone(textbook) {
        if (textbook instanceof Textbook) {
            return new Textbook(
                textbook.title,
                textbook.author,
                textbook.pages,
                textbook.isRead,
                textbook.subject,
                textbook.gradeLevel,
                textbook.hasAnswers
            );
        }
        return new Textbook();
    }
}