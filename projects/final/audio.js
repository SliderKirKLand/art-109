let sounds = [];

function preload() {
  const soundFiles = [
    'sounds/ratchet_2.mp3',
    'sounds/star.mp3',
    'sounds/lock.mp3',
    'sounds/redFlower.mp3',
    'sounds/phoneSent.mp3',
    'sounds/menu.mp3',
    'sounds/bird.mp3',
    'sounds/menu2.mp3',
    'sounds/eh.mp3'
  ];

  sounds = soundFiles.map(loadSound);
}

function setup() {
  noCanvas();
}

function playSound(index) {
  const sound = sounds[index];

  if (sound && !sound.isPlaying()) {
    sound.play();
  }
}
