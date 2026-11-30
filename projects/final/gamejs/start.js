let bgImage;
let lockImage;
let eyeImage;
let customFont;

let sounds = [];

function preload()
{

    customFont = loadFont('fonts/Gopher-Black.otf');

    bgMusic = loadSound('sounds/bgMusic.mp3');

    bgImage = loadImage("images/bg.jpg"); 
    lockImage = loadImage("images/lock.png")  
    eyeImage = loadImage("images/eye.png")   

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

function setup()
{
    createCanvas(bgImage.width, bgImage.height)
    var mgr = new SceneManager();
    mgr.bgImage = bgImage; // inject bkImage property
    mgr.wire();
    mgr.showScene( Intro );
    backgroundMusic();

}

function backgroundMusic(){
    bgMusic.play();
    bgMusic.setVolume(0.5); // Set the volume between 0.0 and 1.0
    bgMusic.loop(); 
    userStartAudio();
}

function playSound(index) {
    const sound = sounds[index];
    if (sound && !sound.isPlaying()) {
      sound.play();
    }
}
  
