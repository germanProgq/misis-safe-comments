const form = document.getElementById('form');
const nameField = document.getElementById('name');
const messageField = document.getElementById('message');
const error = document.getElementById('error');
const comments = document.getElementById('comments');
let nextNumber = 1;

function updateCount() {
  document.getElementById('count').textContent = comments.childElementCount;
}

function addComment(name, message) {
  const card = document.createElement('article');
  const heading = document.createElement('h3');
  const body = document.createElement('p');
  const remove = document.createElement('button');
  heading.textContent = '№ ' + nextNumber + ' · ' + name;
  body.textContent = message;
  remove.textContent = 'Удалить';
  remove.addEventListener('click', () => {
    card.remove();
    updateCount();
  });
  card.append(heading, body, remove);
  comments.append(card);
  nextNumber++;
  updateCount();
}

function submitComment(event) {
  event.preventDefault();
  const name = nameField.value.trim();
  const message = messageField.value.trim();
  if (name.length < 2 || name.length > 30) {
    error.textContent = 'Введите имя длиной от 2 до 30 символов.';
    nameField.focus();
    return;
  }
  if (message.length < 1 || message.length > 200) {
    error.textContent = 'Введите комментарий длиной от 1 до 200 символов.';
    messageField.focus();
    return;
  }
  error.textContent = '';
  addComment(name, message);
  form.reset();
  nameField.focus();
}

form.addEventListener('submit', submitComment);
