import { renderPictures } from './pictures.js';
import { getRandomNumber, debounce } from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const FILTER_DELAY = 500;

const filters = document.querySelector('.img-filters');
const filterButtons = filters.querySelectorAll('.img-filters__button');

let loadedPictures = null;
let discussedPictures = [];
let activeFilter = 'filter-default';

const getRandomPictures = (pictures) => {
  const availablePictures = pictures.slice();
  const randomPictures = [];

  while (randomPictures.length < RANDOM_PICTURES_COUNT && availablePictures.length > 0) {
    const index = getRandomNumber(0, availablePictures.length - 1);
    randomPictures.push(availablePictures.splice(index, 1)[0]);
  }

  return randomPictures;
};

const updatePictures = debounce((filterId) => {
  switch (filterId) {
    case 'filter-random':
      renderPictures(getRandomPictures(loadedPictures));
      break;
    case 'filter-discussed':
      renderPictures(discussedPictures);
      break;
    default:
      renderPictures(loadedPictures);
  }
}, FILTER_DELAY);

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((filterButton) => filterButton.classList.remove('img-filters__button--active'));
    button.classList.add('img-filters__button--active');
    activeFilter = button.id;

    if (loadedPictures) {
      updatePictures(activeFilter);
    }
  });
});

const initFilters = (pictures) => {
  loadedPictures = pictures;
  discussedPictures = pictures.slice().sort((firstPicture, secondPicture) => secondPicture.comments.length - firstPicture.comments.length);
  filters.classList.remove('img-filters--inactive');

  if (activeFilter !== 'filter-default') {
    updatePictures(activeFilter);
  }
};

export { initFilters };
