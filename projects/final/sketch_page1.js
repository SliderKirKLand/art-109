let sounds = [];

  function preload() {
    //0
  sounds.push(loadSound('sounds/ratchet_2.mp3'));
    //1
  sounds.push(loadSound('sounds/star.mp3'));
    //2
  sounds.push(loadSound('sounds/lock.mp3'));
    //3
  sounds.push(loadSound('sounds/redFlower.mp3'));
    //4
  sounds.push(loadSound('sounds/phoneSent.mp3'));
    //5
  sounds.push(loadSound('sounds/menu.mp3'));
    //6
  sounds.push(loadSound('sounds/bird.mp3'));
    //7
  sounds.push(loadSound('sounds/menu2.mp3'));
    //8
  sounds.push(loadSound('sounds/eh.mp3'));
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
  
