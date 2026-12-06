const pictureTemplate = document.querySelector('#picture');
const picturesContainer = document.querySelector('.pictures');

// Создаёт DOM-элемент одной фотографии.
const createPicture = (picture) => {
  const pictureElement = pictureTemplate.content
    .querySelector('.picture')
    .cloneNode(true);

  const pictureImage = pictureElement.querySelector('.picture__img');
  const pictureLikes = pictureElement.querySelector('.picture__likes');
  const pictureComments = pictureElement.querySelector('.picture__comments');

  pictureImage.src = picture.url;
  pictureImage.alt = picture.description;
  pictureLikes.textContent = picture.likes;
  pictureComments.textContent = picture.comments.length;

  return pictureElement;
};

// Создаёт миниатюры и добавляет их на страницу через DocumentFragment.
const renderPictures = (pictures) => {
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    fragment.appendChild(createPicture(picture));
  });

  picturesContainer.appendChild(fragment);
};

export { renderPictures };
