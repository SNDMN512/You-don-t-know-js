const bookLists = document.querySelectorAll('.book');
const backgroundiImage = document.querySelector('body');
const titleBooks = document.querySelectorAll('a');
const advertising = document.querySelector('.adv');
const books = document.querySelectorAll('ul');
const book5 = document.querySelectorAll('ul')[2];
const bookChapters = document.querySelectorAll('li');

console.log(books);
console.log(bookChapters);
console.log(book5);


bookLists[1].after(bookLists[0]);
bookLists[5].after(bookLists[2]);
bookLists[3].before(bookLists[4]);

backgroundiImage.style.backgroundImage = 'url(./image/you-dont-know-js.jpg)';

titleBooks[4].innerHTML = 'Книга 3. this и <strong>Прототипы</strong> Объектов';

advertising.remove();

bookChapters[4].before(bookChapters[6]);
bookChapters[6].after(bookChapters[8]);
bookChapters[48].before(bookChapters[55]);
bookChapters[48].before(bookChapters[49]);
bookChapters[48].before(bookChapters[50]);


const newChapter = document.createElement('li');
newChapter.textContent = 'Глава 8: За пределами ES6';
book5.append(newChapter);

bookChapters[26].before(newChapter)






