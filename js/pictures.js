import { openBigPicture } from './big-picture.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures');

const createPicture = (picture) => {
  const thumbnail = pictureTemplate.cloneNode(true);

  const pictureImage = thumbnail.querySelector('.picture__img');
  const pictureLikes = thumbnail.querySelector('.picture__likes');
  const pictureComments = thumbnail.querySelector('.picture__comments');

  pictureImage.src = picture.url;
  pictureImage.alt = picture.description;
  pictureLikes.textContent = picture.likes;
  pictureComments.textContent = picture.comments.length;

  thumbnail.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(picture);
  });

  return thumbnail;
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
