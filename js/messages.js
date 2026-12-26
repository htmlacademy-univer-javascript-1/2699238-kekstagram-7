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

  function closeMessage() {
    document.removeEventListener('keydown', onMessageKeydown, true);
    message.remove();
  }

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  const onButtonClick = () => closeMessage();

  const onBackdropClick = (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  };

  button.addEventListener('click', onButtonClick);
  message.addEventListener('click', onBackdropClick);

  document.body.appendChild(message);
  document.addEventListener('keydown', onMessageKeydown, true);
  button.focus();
};

export { showDataError, showMessage };
