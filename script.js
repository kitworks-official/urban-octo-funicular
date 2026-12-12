const clips = [
  { title: 'Взгляд в центр', file: 'взгляд в центр.mp4', thumbnail: 1 },
  { title: 'Взгляд вправо', file: 'взгляд вправо.mp4', thumbnail: 2 },
  { title: 'Поворот влево', file: 'поворот влево.mp4', thumbnail: 3 },
  { title: 'Поворот направо', file: 'поворот влево.mp4', thumbnail: 3, mirrored: true },
  { title: 'Вверх', file: 'вверх.mp4', thumbnail: 4 },
  { title: 'Вниз', file: 'вниз.mp4', thumbnail: 5 }
];
const video = document.querySelector('#video');
const list = document.querySelector('#clips');
const error = document.querySelector('#error');
let selected = -1;

function showError(message) {
  error.textContent = message;
  error.hidden = !message;
}
function restart() {
  showError('');
  video.currentTime = 0;
  const playback = video.play();
  if (playback) playback.catch(err => {
    if (err.name !== 'AbortError') showError('Не удалось воспроизвести видео. Нажмите на него, чтобы попробовать снова.');
  });
}
function selectClip(index) {
  if (index !== selected) {
    video.pause();
    selected = index;
    video.src = clips[index].file;
    video.load();
  }
  video.classList.toggle('mirrored', Boolean(clips[index].mirrored));
  [...list.children].forEach((button, i) => {
    button.classList.toggle('active', i === index);
    button.setAttribute('aria-pressed', String(i === index));
  });
  restart();
}
clips.forEach((clip, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'clip';
  const thumbnail = document.createElement('img');
  thumbnail.src = `thumbnails/${clip.thumbnail}.jpg`;
  thumbnail.classList.toggle('mirrored', Boolean(clip.mirrored));
  thumbnail.alt = '';
  const title = document.createElement('span');
  title.textContent = clip.title;
  button.append(thumbnail, title);
  button.addEventListener('click', () => selectClip(index));
  list.appendChild(button);
});
video.addEventListener('click', restart);
video.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    restart();
  }
});
video.addEventListener('error', () => showError('Не удалось загрузить видео. Выберите другой фрагмент или попробуйте снова.'));
selectClip(0);
