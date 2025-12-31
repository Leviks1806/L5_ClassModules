import { Textbook } from './Textbook.js';

const textbooks = [
    new Textbook(
        'Алгебра и начала анализа',
        'Иванов А.И.',
        350,
        false,
        'Математика',
        10,
        true
    ),
    new Textbook(
        'Физика для начинающих',
        'Петрова М.В.',
        280,
        true,
        'Физика',
        9,
        false
    )
];

console.log('Первый учебник:');
textbooks[0].show();

console.log('\nВторой учебник:');
textbooks[1].show();

console.log('\n--- Демонстрация дополнительных возможностей ---\n');

console.log('Изменение названия первого учебника:');
textbooks[0].title = 'Алгебра 10-11 класс';
textbooks[0].show();

console.log('Отмечаем первый учебник как прочитанный:');
textbooks[0].readBook();

console.log('\nСоздание копии учебника:');
const textbookCopy = textbooks[0].copy();
console.log('Оригинал и копия равны?', textbooks[0] === textbookCopy ? 'Да' : 'Нет');
textbookCopy.show();

console.log('\nСоздание клона через статический метод:');
const clonedTextbook = Textbook.clone(textbooks[1]);
clonedTextbook.title = 'Клонированная физика';
clonedTextbook.show();

console.log('\nПроверка сеттеров с неверными значениями:');
textbooks[0].gradeLevel = 12;
textbooks[0].gradeLevel = 11;
textbooks[0].show();

