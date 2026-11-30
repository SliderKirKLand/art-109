function Intro() {

    this.setup = function() {
        createCanvas(1500, 800);
        

    };

    this.draw = function() {
        image(this.sceneManager.bgImage, 0, 0); // Assuming you have a background image set

        drawIntroScreen();        
    };

    this.keyPressed = function() {
        // Start the game when any key is pressed
        this.sceneManager.showScene(Game, { score: 0, lives: 3 }); 
    };

    function drawIntroScreen() {
        // Display the game title
        fill(255); // White text
        textSize(64); // Larger size for the title
        textAlign(CENTER, CENTER);
        text("Email Mayhem", width / 2, height / 3);

        // Description of the game
        textSize(32); // Smaller size for the description
        text("Can you keep up with those darn emails?", width / 2, height / 2);


        // Blinking prompt for interaction
        if (frameCount % 60 < 30) {
            textSize(28);
            text("Press any key to begin!", width / 2, height - 190);
        }
    }
}
