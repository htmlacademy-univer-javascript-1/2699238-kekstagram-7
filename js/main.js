import './form.js';
import { getData } from './api.js';
import { renderPictures } from './pictures.js';
import { showDataError } from './messages.js';
import { initFilters } from './filters.js';

getData()
  .then((pictures) => {
    renderPictures(pictures);
    initFilters(pictures);
  })
  .catch(showDataError);
