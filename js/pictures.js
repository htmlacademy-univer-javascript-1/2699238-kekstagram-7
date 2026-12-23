import { openBigPicture } from './big-picture.js';

const pictureTemplate = document.querySelector('#picture');
const picturesContainer = document.querySelector('.pictures');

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

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(picture);
  });

  return pictureElement;
};

const renderPictures = (pictures) => {
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    fragment.appendChild(createPicture(picture));
  });

  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
  picturesContainer.appendChild(fragment);
};

export { renderPictures };
