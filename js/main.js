import './form.js';
import { getData } from './api.js';
import { renderPictures } from './pictures.js';
import { showDataError } from './messages.js';

getData()
  .then(renderPictures)
  .catch(showDataError);
