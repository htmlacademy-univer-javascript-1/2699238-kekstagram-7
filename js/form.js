import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showMessage } from './messages.js';

const MAX_HASHTAGS = 5;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;
const HASHTAG_SEPARATOR = /\s+/;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
const preview = form.querySelector('.img-upload__preview img');
const effectPreviews = form.querySelectorAll('.effects__preview');
const defaultPreview = preview.src;

let photoUrl;

let isSubmitting = false;

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-error'
}, false);

const getHashtags = (value) => value.trim() ? value.trim().toLowerCase().split(HASHTAG_SEPARATOR) : [];

const validateHashtags = (value) => getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag));
const validateHashtagsCount = (value) => getHashtags(value).length <= MAX_HASHTAGS;
const validateUniqueHashtags = (value) => {
  const hashtags = getHashtags(value);
  return new Set(hashtags).size === hashtags.length;
};

pristine.addValidator(hashtagsInput, validateHashtags, 'Хэш-тег должен начинаться с # и содержать от 2 до 20 символов (только буквы и цифры после #)', 3, true);
pristine.addValidator(hashtagsInput, validateHashtagsCount, 'Можно указать не больше 5 хэш-тегов', 2, true);
pristine.addValidator(hashtagsInput, validateUniqueHashtags, 'Хэш-теги не должны повторяться', 1, true);
pristine.addValidator(descriptionInput, (value) => value.length <= MAX_DESCRIPTION_LENGTH, 'Комментарий не должен быть длиннее 140 символов');

const resetPhoto = () => {
  preview.src = defaultPreview;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = '';
  });

  if (photoUrl) {
    URL.revokeObjectURL(photoUrl);
    photoUrl = null;
  }
};

const showPhoto = (file) => {
  resetPhoto();
  photoUrl = URL.createObjectURL(file);
  preview.src = photoUrl;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${photoUrl}")`;
  });
};

function closeForm() {
  document.removeEventListener('keydown', onFormKeydown);
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  form.reset();
  resetPhoto();
  resetScale();
  resetEffects();
  pristine.reset();
}

function onFormKeydown(evt) {
  if (evt.key === 'Escape' && !isSubmitting) {
    if (document.activeElement === hashtagsInput || document.activeElement === descriptionInput) {
      return;
    }
    evt.preventDefault();
    closeForm();
  }
}

fileInput.addEventListener('change', () => {
  if (fileInput.files.length) {
    showPhoto(fileInput.files[0]);
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onFormKeydown);
  }
});

cancelButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  if (!isSubmitting) {
    closeForm();
  }
});

form.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (isSubmitting || !pristine.validate([fileInput, hashtagsInput, descriptionInput])) {
    return;
  }

  isSubmitting = true;
  submitButton.disabled = true;

  sendData(new FormData(form))
    .then(() => {
      closeForm();
      showMessage('success');
    })
    .catch(() => {
      showMessage('error');
    })
    .finally(() => {
      isSubmitting = false;
      submitButton.disabled = false;
    });
});
