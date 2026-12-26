const effects = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' }
};

const preview = document.querySelector('.img-upload__preview img');
const effectsList = document.querySelector('.effects__list');
const effectLevel = document.querySelector('.img-upload__effect-level');
const slider = document.querySelector('.effect-level__slider');
const effectValue = document.querySelector('.effect-level__value');
const original = document.querySelector('#effect-none');

let currentEffect = 'none';

noUiSlider.create(slider, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

slider.noUiSlider.on('update', (values, handle, unencodedValues) => {
  if (currentEffect === 'none') {
    return;
  }
  const effect = effects[currentEffect];
  const value = Number(unencodedValues[handle].toFixed(1));
  effectValue.value = value;
  preview.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const resetEffects = () => {
  currentEffect = 'none';
  original.checked = true;
  effectLevel.classList.add('hidden');
  effectValue.value = '';
  preview.style.filter = '';
};

effectsList.addEventListener('change', (evt) => {
  currentEffect = evt.target.value;
  if (currentEffect === 'none') {
    resetEffects();
    return;
  }
  const effect = effects[currentEffect];
  effectLevel.classList.remove('hidden');
  slider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    step: effect.step,
    start: effect.max
  });
});

resetEffects();

export { resetEffects };
