import './form.js';
import { createObjects } from './data.js';
import { renderPictures } from './pictures.js';

const photos = createObjects();

renderPictures(photos);

export { photos };
