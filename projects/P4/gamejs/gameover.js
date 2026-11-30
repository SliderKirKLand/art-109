function GameOver()
{
    var oGame;

    this.setup = function()
    {
        // find a different scene using the SceneManager
        oGame = this.sceneManager.findScene( Game ).oScene;
    }

    this.draw = function()
    {
        // read the injected bkImage property
        image( this.sceneManager.bgImage, 0, 0);
        

        image(this.sceneManager.bgImage, 0, 0);
        fill("white");
        textSize(64);
        textAlign(CENTER, CENTER);
        text("GAME OVER", width / 2, height / 3); // Display 'Game Over' text

        textSize(32);
        text("Final Score: " + oGame.getScore(), width / 2, height / 2); // Display the final score

        textSize(24);
        text("Press any key to restart", width / 2, height * 2 / 3); // Instruction to restart
    }

    this.keyPressed = function()
    {
        window.location.reload();
    }
}
