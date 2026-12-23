import { renderPictures } from './pictures.js';
import { getRandomNumber, debounce } from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const FILTER_DELAY = 500;

const filters = document.querySelector('.img-filters');
const filterButtons = filters.querySelectorAll('.img-filters__button');

const getRandomPictures = (pictures) => {
  const availablePictures = pictures.slice();
  const randomPictures = [];

  while (randomPictures.length < RANDOM_PICTURES_COUNT && availablePictures.length > 0) {
    const index = getRandomNumber(0, availablePictures.length - 1);
    randomPictures.push(availablePictures.splice(index, 1)[0]);
  }

  return randomPictures;
};

const getDiscussedPictures = (pictures) => pictures.slice().sort((first, second) => second.comments.length - first.comments.length);

const initFilters = (pictures) => {
  const updatePictures = debounce((filterId) => {
    switch (filterId) {
      case 'filter-random':
        renderPictures(getRandomPictures(pictures));
        break;
      case 'filter-discussed':
        renderPictures(getDiscussedPictures(pictures));
        break;
      default:
        renderPictures(pictures);
    }
  }, FILTER_DELAY);

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((filterButton) => filterButton.classList.remove('img-filters__button--active'));
      button.classList.add('img-filters__button--active');
      updatePictures(button.id);
    });
  });

  filters.classList.remove('img-filters--inactive');
};

export { initFilters };
