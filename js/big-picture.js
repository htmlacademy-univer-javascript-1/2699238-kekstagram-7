const COMMENTS_PER_PORTION = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.social__comment-total-count');
const shownComments = bigPicture.querySelector('.social__comment-shown-count');
const commentsContainer = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let shownCommentsCount = 0;

const createComment = (comment) => {
  const commentItem = document.createElement('li');
  commentItem.classList.add('social__comment');

  const commentAvatar = document.createElement('img');
  commentAvatar.classList.add('social__picture');
  commentAvatar.src = comment.avatar;
  commentAvatar.alt = comment.name;
  commentAvatar.width = 35;
  commentAvatar.height = 35;

  const commentText = document.createElement('p');
  commentText.classList.add('social__text');
  commentText.textContent = comment.message;

  commentItem.appendChild(commentAvatar);
  commentItem.appendChild(commentText);

  return commentItem;
};

const updateCommentsCount = () => {
  shownComments.textContent = shownCommentsCount;
  commentsCount.textContent = currentComments.length;
};

const showMoreComments = () => {
  const nextComments = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_PORTION
  );

  const commentsFragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    commentsFragment.appendChild(createComment(comment));
  });

  commentsContainer.appendChild(commentsFragment);
  shownCommentsCount += nextComments.length;

  updateCommentsCount();

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  }
};

function closeBigPicture() {
  document.removeEventListener('keydown', onBigPictureKeydown);
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

function onBigPictureKeydown(evt) {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
}

const openBigPicture = (picture) => {
  bigPictureImage.src = picture.url;
  bigPictureImage.alt = picture.description;
  likesCount.textContent = picture.likes;
  socialCaption.textContent = picture.description;

  currentComments = picture.comments;
  shownCommentsCount = 0;
  commentsContainer.textContent = '';

  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  updateCommentsCount();
  showMoreComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onBigPictureKeydown);
};

commentsLoader.addEventListener('click', showMoreComments);
closeButton.addEventListener('click', closeBigPicture);

export { openBigPicture };
