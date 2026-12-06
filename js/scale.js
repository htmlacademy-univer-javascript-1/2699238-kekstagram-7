const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const preview = document.querySelector('.img-upload__preview img');
const scaleValue = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');

const setScale = (value) => {
  scaleValue.value = `${value}%`;
  preview.style.transform = `scale(${value / 100})`;
};

const resetScale = () => setScale(MAX_SCALE);

smallerButton.addEventListener('click', () => {
  setScale(Math.max(MIN_SCALE, parseInt(scaleValue.value, 10) - SCALE_STEP));
});

biggerButton.addEventListener('click', () => {
  setScale(Math.min(MAX_SCALE, parseInt(scaleValue.value, 10) + SCALE_STEP));
});

export { resetScale };
