// Game.js
function Game() {
    let emails; // Array to store email objects
    let playerLives = 3;
    let playerScore = 0;
    let lastResetScore = 0;
    let scoreThreshold = 100; // Score required to refresh emails
    let numEmails = 10; // Starting number of emails

    let timer = 120; // 2 minutes in seconds
    let lastScoreMilestone = 0; // Tracks the last score when time was increased
    const scoreMax = 500; // Score needed to increase the timer
    let timeExtension = 20; // Time added for each score milestone

    let isGamePaused = false;// Make the game pause
    let showHelpPopup = false;// Make the help text pop up

    
    // Setup the game once
    this.setup = function() {
        createCanvas(1500, 800); // Set the size of the game screen
        emails = createEmails(11); // Start with that much emails
        textAlign(LEFT);
        
    };

    this.getScore = function()
    {
        return playerScore;
    }
    
    // Draw the game content
    this.draw = function() {
        

        
        background('#252526'); // White background for email page
        drawHUD();
        displayEmails(emails);
        displayHUD(playerLives, playerScore);
        textFont(customFont);
        if (!isGamePaused) {
            if (playerScore - lastResetScore >= scoreThreshold) {
                // Increase the number of emails for the next round
                numEmails++;
                emails = createEmails(numEmails); // Create new emails
        
                // Update the last reset score
                lastResetScore += scoreThreshold;
            }
    
             // Update timer
            if (frameCount % 60 == 0 && timer > 0) { // Decrease timer every second
                timer--;
            }
    
    
            // Check for score milestone to increase time
            if (playerScore - lastScoreMilestone >= scoreMax) {
                timer += timeExtension; // Increase timer
                lastScoreMilestone += scoreMax; // Update milestone
            }
            
            // Check for timer expiration
            if (timer == 0) {
            this.sceneManager.showScene(GameOver); // Go to Game Over screen
            }
            // Display the timer
            displayTimer(timer);
        }

        
        drawHelpButton();
        if (showHelpPopup) {
            drawDimBackground();
            drawHelpPopup();
            isGamePaused = true; // Pause the game when help popup is shown
        } else {
            isGamePaused = false; // Resume the game when help popup is closed
        }

    };


    this.mousePressed = function() {
        let clickedIndex = getClickedEmailIndex(mouseX, mouseY + scrollY, emails); // Make sure to account for scrolling
        
        //Check if the Help button was clicked
        if (mouseX > width - 100 && mouseY > height - 50) {
            sounds[7].play();
            showHelpPopup = !showHelpPopup;
            isGamePaused = showHelpPopup;
        }
        
        
        if (!isGamePaused) {
            // Check if an email was clicked
        if (clickedIndex != -1) {
            let email = emails[clickedIndex];
            // Check if the email is a scam
            if (email.isScam) {
                // Play a sound for clicking on a scam email
                sounds[7].play(); // This is an example index, use the correct index for your scam email sound
                // Decrease lives for clicking on a scam email
                playerLives--;
                console.log("Scam email clicked! Lives left: " + playerLives);
                if (playerLives <= 0) {
                    // If no lives left, show game over scene
                    this.sceneManager.showScene(GameOver);
                }
            } else {
                // Play a sound for clicking on a regular email
                sounds[4].play(); // This is an example index, use the correct index for your regular email sound
                // Increase score for clicking on a regular email
                playerScore += email.scoreValue;
                console.log("Regular email clicked! Score: " + playerScore);
            }
            // Mark the email as clicked
            email.clicked = true;
        }



        }
    };

function drawHUD() {
    // Define HUD dimensions and colors
    const sidebarWidth = 200;
    const headerHeight = 50;
    const contentAreaStartX = sidebarWidth;
    const contentAreaWidth = width - sidebarWidth;
    
    

    // Draw sidebar
    fill('#626365'); // Dark grey color for sidebar
    noStroke();
    rect(0, 0, sidebarWidth, height);

    // Draw header
    fill('#7b7c7e'); // Light grey color for header
    rect(contentAreaStartX, 0, contentAreaWidth, headerHeight);
  
    // Display user account icon at the top-right
    let accountIconX = width - 30;
    let accountIconY = headerHeight / 2;
    fill('#313232'); // White color for the account icon
    ellipse(accountIconX, accountIconY, 40, 40);
    image(eyeImage,1449,8,40,40);
  
    // Display score and lives in the sidebar

    textAlign(LEFT, TOP);
}

function drawDimBackground() {
    fill(0, 0, 0, 150); // Black color with alpha value for transparency
    rect(0, 0, width, height); // Cover the entire canvas
}

// Function to display the timer
function displayTimer(timer) {
    fill(0);
    textSize(32);
    textAlign(RIGHT, TOP);
    text(`Time: ${Math.floor(timer / 60)}:${timer % 60 < 10 ? '0' : ''}${timer % 60}`, width - 80, 10);
}

// Function to draw the help button
function drawHelpButton() {
    fill(255);
    rect(width - 100, height - 50, 80, 40); // Adjust size and position as needed
    fill(0);
    textSize(16);
    textAlign(CENTER, CENTER);
    text("HELP", width - 60, height - 30); // Adjust text positioning as needed
}

// Function to draw the help popup
function drawHelpPopup() {
    fill(0);
    rect(100, 100, width - 200, height - 420); // Adjust size and position as needed
    fill(255);
    textSize(25);
    textAlign(LEFT, TOP);
    text("Game Mechanics: \n\nTo play the game, your objective is to identify and click on regular emails to earn points while avoiding scam \n emails to prevent losing lives. You must score as high as possible without running out of time or losing all your \n lives. The game starts with a 2-minute timer, but you can earn a bonus of 20 seconds for every 500 points \n scored. Have fun playing!", 110, 150); // Replace with your game instructions
}

// Function to create a mix of scam and regular emails
function createEmails(numEmails) {
    let emails = [];
    for (let i = 0; i < numEmails; i++) {
        // Decide whether the email is a scam or regular
        let isScam = Math.random() < 0.6; // 60% chance for an email to be a scam
        
        // Generate email content based on the type
        let emailContent = isScam ? generateScamEmailContent() : generateRegularEmailContent();
        
        // Create a new Email object with the generated content
        emails.push(new Email(200, i * 60 + 90, 1200, 50, emailContent, isScam, isScam ? -100 : 100));
    }
    return emails;
}

function generateScamEmailContent() {
    const scamPrompts = [
        // Fake app purchase prompts
        "Urgent: Your bank account has been compromised. Click here to secure it.",
        "Congratulations! You've won a free iPhone. Claim your prize now.",
        "Alert: We've noticed suspicious activity in your email account.",
        "You have a refund pending from your last purchase. Click here to claim.",
        "Warning: Your subscription is about to expire. Renew now to avoid service interruption.",
        "Action Required: Your password has expired. Click here to update it immediately.",
        "Exclusive offer just for you. Get 50% off on your next purchase. Limited time only!",
        "Package Delivery Failed. Click here to arrange for a new delivery time.",
        "Notice: Your account will be deactivated unless you confirm your details.",
        "You have been selected for an exclusive reward. Click to find out what you've won!",
        "We detected unusual activity in your app account. Verify your identity here.",
        "Your streaming service subscription is about to end. Click to renew and avoid losing access.",
        "Free gift card giveaway! Be one of the first 100 to click the link and win.",
        "Your payment was unsuccessful. Update your billing details immediately.",
        "Congratulations! You're a lucky draw winner. Click to claim your cash prize.",
        "Security Alert: Multiple login attempts detected. Verify your account now.",
        "You have unpaid taxes and face legal consequences. Click to view details.",
        "Your account has been temporarily locked for security reasons. Click to unlock.",
        "System Update Required: Your device is at risk. Click to update immediately.",
        "Warning: Your cloud storage is full. Click here to upgrade and avoid data loss.",
    ];

    const randomIndex = Math.floor(Math.random() * scamPrompts.length);
    return scamPrompts[randomIndex];
}


function generateRegularEmailContent() {
    const regularPrompts = [
        "Meeting Reminder: Project Sync-up at 10 AM Today",
        "Weekly Newsletter: Updates and Insights",
        "HR Update: New Workplace Health Policies",
        "IT Maintenance Scheduled for This Weekend",
        "Invitation: Company Annual Gala Dinner",
        "Staff Survey: We Value Your Feedback",
        "Client Feedback Request for Recent Project",
        "Happy Birthday Wishes from the Team!",
        "Training Session Next Week: Register Now",
        "Expense Reports: Submission Deadline Approaching",
        "Reminder: Submit Your Vacation Requests",
        "Team Building Activity: RSVP Required",
        "Office Closure Notice for Upcoming Holiday",
        "Updated Work From Home Guidelines",
        "Monthly Report: Department Performance Metrics",
        "Lunch and Learn Session: Topic Announcement",
        "Congratulations on Your Work Anniversary!",
        "Health and Safety Training: Mandatory Attendance",
        "Departmental Shift Roster for Next Month",
        "Annual Employee Satisfaction Survey Invitation",
    ];

    const randomIndex = Math.floor(Math.random() * regularPrompts.length);
    return regularPrompts[randomIndex];
}


// Function to display emails on the canvas
function displayEmails(emailArray) {
    push();
    translate(0, 0); 

    emailArray.forEach(email => {
        email.display();
    });

    pop();
}

// Function to determine which email has been clicked
function getClickedEmailIndex(x, y, emailArray) {
    return emailArray.findIndex(email => {
        return x > email.x && x < email.x + email.width && y > email.y && y < email.y + email.height;
    });
}

// Function to display HUD with player's lives and score
function displayHUD(lives, score) {
    // Display the score and lives on screen
    fill('black');
    textSize(50);
    text(`Score:`, 10, 20);
    text(`${score}`, 10, 75);
    text(`Lives: `, 10, 190);
    // Draw hearts or another icon to represent lives
    for (let i = 0; i < lives; i++) {
        let x = 10 + i * 60; // Adjust position as needed
        let y = 250; // Adjust position as needed
        let size = 50; // Adjust size as needed
        image(lockImage, x, y, size, size); // Draw the lock image
    }
}

// Email class definition
class Email {
    constructor(x, y, width, height, content, isScam, scoreValue) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.content = content;
        this.isScam = isScam;
        this.scoreValue = scoreValue;
        this.clicked = false;
    }

    display() {
        // Draw the email rectangle
        fill(this.isScam ? '#000000' : '#000000');
        rect(this.x, this.y, this.width, this.height);
        // Display the email content
        fill('white');
        textSize(25);
        text(this.content, this.x + 10, this.y + this.height / 5);

        
    }
}


}

// Email class
function Email(x, y, width, height, content, isScam, scoreValue) {
    // Properties for the Email class
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.content = content;
    this.isScam = isScam;
    this.scoreValue = scoreValue;

    // Method to display the email
    this.display = function() {
        // Display logic for the email
    };
}
