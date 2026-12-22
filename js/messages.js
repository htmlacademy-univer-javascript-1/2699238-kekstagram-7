const ERROR_SHOW_TIME = 5000;

const showDataError = () => {
  const message = document.createElement('div');
  message.classList.add('data-error');
  message.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
  document.body.appendChild(message);

  setTimeout(() => message.remove(), ERROR_SHOW_TIME);
};

const showMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content.querySelector(`.${type}`).cloneNode(true);
  const button = message.querySelector(`.${type}__button`);

  const closeMessage = (evt) => {
    if (evt.type === 'keydown') {
      if (evt.key !== 'Escape') {
        return;
      }
      evt.preventDefault();
      evt.stopPropagation();
    }

    document.removeEventListener('keydown', closeMessage, true);
    message.remove();
  };

  button.addEventListener('click', closeMessage);
  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage(evt);
    }
  });

  document.body.appendChild(message);
  document.addEventListener('keydown', closeMessage, true);
  button.focus();
};

export { showDataError, showMessage };
