document.addEventListener('DOMContentLoaded', function() {
    let currentStage = 'start'; // Starting stage of the conversation
    var choicesBox = document.getElementById('choices');

    

    var dialogue = {
        "start": {
            "messages": [],
            "choices": [
              { "text": "Stalking", "next": "stalking" },
              { "text": "Online Harassment", "next": "online_harassment" },
            ]
          },
          "stalking": {
            "messages": [
              { "text": "You start receiving text messages from an unknown number, containing personal information about your daily routines.", "sender": "outcome" },
              { "text": "I saw you in that blue jacket today, you look better in red.", "sender": "received" },
              { "text": "You always get coffee at the same place around 8 AM, I know it...", "sender": "received" }
            ],
            "choices": [
              { "text": "How do you know these things about me? Who are you?", "next": "tech_support_details" },
              { "text": "I'm going to report this to the police", "next": "tech_support_instructions" }
            ]
          },
          "tech_support_details": {
            "messages": [
              { "text": "How do you know these things about me? Who are you?", "sender": "sent"},
              { "text": "I've been watching you. I know where you live and who you are.", "sender": "received" },
            ],
            "choices": [
              { "text": "Block the number and report to the authorities.", "next": "tech_support_refusal" },
              { "text": "Try to find out more about the stalker’s identity.", "next": "tech_support_access_granted" }
            ]
          },
          "tech_support_instructions": {
            "messages": [
              { "text": "I'm going to report this to the police.", "sender":"sent"},
              { "text": "I've been watching you. I know where you live and I know everything about you...", "sender": "received" }
            ],
            "choices": [
              { "text": "Block the number can contact the authority.", "next": "tech_support_refusal" },
              { "text": "Try to chat with the stalker to find more info.", "next": "tech_support_access_granted" }
            ]
          },
          "tech_support_refusal": {
            "messages": [
            { "text": "Phone Number Is Blocked", "sender": "outcome"},
              { "text": "Your decisive action to block and report the stalker to the authorities helps in handling the situation safely and effectively.", "sender": "outcome" }
            ]
          },
          "tech_support_access_granted": {
            "messages": [
            
                { "text": "Who are you? Why are you doing this?", "sender": "sent"},
                { "text": "Engaging with the stalker could escalate the situation. The stalker becomes more aggressive, leading to a heightened sense of fear and insecurity.", "sender": "outcome" },
            ],
            "choices": [
              { "text": "Realize the danger and report to the authorities.", "next": "tech_support_disconnect" },
              { "text": "Continue trying to handle it yourself.", "next": "tech_support_trust" }
            ]
          },
          "tech_support_disconnect": {
            "messages": [
              { "text": "Phone Number Is Blocked", "sender": "outcome"},
              { "text": "Realizing the seriousness, you report to the authorities. They take action, and the stalker is apprehended, bringing relief and a sense of safety.", "sender": "outcome" }
            ]
          },
          "tech_support_trust": {
            "messages": [
              { "text": "Your attempt to handle the situation alone leads to increased stalking behavior. The situation becomes more threatening as the stalker texted", "sender": "outcome" },
              { "text": "I am in your walls", "sender": "received"},
            ]
          },
          ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
          "online_harassment": {
            "messages": [
              { "text": "Some people think they're experts on every topic. What a joke! 😂 #KnowItAll", "sender": "received" },
          
            ],
            "choices": [
              { "text": "Wait for them to text more", "next": "irs_request_docs" },
              { "text": "Engage with the harasser, trying to reason with them.", "next": "irs_intimidated_payment"},
              { "text": "Mute the harasser so they can talk to themselves", "next": "irs_payment" }
            ]
          },
          "irs_request_docs": {
            "messages": [
              { "text":  "@EggTofu Your opinion on the FNAF lore is laughable. Did you even research before tweeting? A clown like you should just go back clown school 🤡🤡🤡.", "sender": "received" },
            ],
            "choices": [
              { "text": "Wait for them to text more", "next": "irs_reported" },
              { "text": "Mute the harasser so they can talk to themselves", "next": "irs_intimidated_payment" }
            ]
          },
          "irs_payment": {
            "messages": [
              {"text": "They keep ranting about you until 3AM, you feel sad for them.", "sender": "outcome"}
            ]
          },
          "irs_reported": {
            "messages": [
                { "text": "Let's get #CluelessClown trending so everyone sees how little worth you are 😂. Hun don't think you're that special in anyway, if you dare to do anything like this every again. I'm gonna come back for you. ", "sender": "received" },
              { "text": "POS like you is what I hate about the commnunity. You dare coming here and spill sh#!t 🤡🤡🤡 ", "sender": "received" },
              { "text": "They keep ranting about you until 3AM, you feel sad for them.", "sender": "outcome"}
            ]
          },
          "irs_intimidated_payment": {
            "messages": [
              { "text": "Always interesting to see folks throw shade without knowing the full story.", "sender": "sent" },
              { "text": "Oh, playing the victim now, huh? Let's see how you like being the center of a REAL storm. ", "sender": "received" }
            ],
            "choices": [
              { "text": "Oh you are going to get it then.", "next": "irs_refuse_payment" },
            ]
          },
          "irs_refuse_payment": {
            "messages": [
              {"text": "Oh you are going to get it then.", "sender": "sent"},
              { "text": "You two are now yelling at the phone and the harasser's increased aggression after your attempt to engage them. The aftermath left the harasser telling you to (kys)", "sender": "outcome" }
            ]
          },
          "irs_made_payment": {
            "messages": [
              { "text": "The harasser's noise fades away after muting, but you remain wary of future interactions. They could have mutiple accounts", "sender": "outcome" }
            ]
          },
          ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    };

    function displayStage(stageKey) {
        var stage = dialogue[stageKey];

            // Clear previous messages and choices
            choicesBox.innerHTML = '';
        
        // Display all messages in the stage
        if (stage.messages) {
            stage.messages.forEach(message => addMessage(message.text, message.sender));
        } else {
            // If there is no messages array, assume a single message
            addMessage(stage.text, stage.sender);
        }
        
        // Display choices if there are any
        if (stage.choices) {
            stage.choices.forEach(choice => {
                var button = document.createElement('button');
                button.innerText = choice.text;
                button.onclick = function() { selectChoice(choice.next); };
                choicesBox.appendChild(button);
            });
        } else if (stage.isEnd) {
            choicesBox.innerHTML = "<p>End of conversation.</p>";
        }
    }

    function addMessage(text, type) {
        // Create a new div for the message
        var messageDiv = document.createElement('div');
        messageDiv.classList.add('message', type);
        messageDiv.innerText = text;
    
        // Remove the 'last' class from any previous messages of the same type
        var lastMessages = document.querySelectorAll(`.message.${type}.last`);
        lastMessages.forEach(function(msg) {
            msg.classList.remove('last');
        });
    
        // Add the 'last' class to style the message as the last one
        messageDiv.classList.add('last');
        messageDiv.innerText = text;
    
        // Append the message to the chat box
        var chatBox = document.getElementById('chatBox');
        chatBox.appendChild(messageDiv);
      

        // Scroll to the bottom of the chat box
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    

    function selectChoice(nextStageKey) {
        // If there's a next stage, go to it, otherwise end the conversation.
        if (nextStageKey) {
            currentStage = nextStageKey;
            displayStage(nextStageKey);
        } else {
            choicesBox.innerHTML = '<p>End of conversation.</p>';
        }
    }

    displayStage(currentStage);
});


document.addEventListener('DOMContentLoaded', (event) => {
  var blueFlower = document.querySelector('.blueFlower');
  var pinkFlower = document.querySelector('.pinkFlower');
  var counterBlue = 0;
  var counterPink = 0;
  var facts = {
    blueFlower: [
      "Fact #1: Cyberbullying affects about 37% of young people globally.",
      "Fact #2: Victims of cyberbullying show increased incidence of depression, anxiety, and loneliness.",
      "Fact #3: The effects of cyberbullying can persist into adulthood, affecting victims' well-being and social relationships.",
      "Fact #4: Many people witness cyberbullying but don't intervene, exacerbating the problem.",
    ],
    pinkFlower: [
      "Tip #1: Keep your personal information private on social media to prevent it from being misused by cyberbullies or stalkers. Regularly review your privacy settings on all platforms.",
      "Tip #2: Do not respond to provocative messages or threats; engagement can often escalate the situation.",
      "Tip #3: Save any messages or posts that constitute harassment or bullying. Documentation can be crucial for reporting and dealing with the issue legally or through school authorities.",
      "Tip #4: If online harassment escalates to threats of violence or stalking, contact the police or relevant authorities for protection and legal action.",
    ]
  };

  var factBubbleBlue = document.createElement('div');
  factBubbleBlue.classList.add('fact-bubble');
  blueFlower.appendChild(factBubbleBlue);

  var factBubblePink = document.createElement('div');
  factBubblePink.classList.add('fact-bubble');
  pinkFlower.appendChild(factBubblePink);

  blueFlower.addEventListener('click', function() {
    var randomFact = facts.blueFlower[counterBlue];
    factBubbleBlue.textContent = randomFact;

    // Show or hide the fact bubble
    factBubbleBlue.style.display = 'block';

    // Increment the counter and reset if necessary
    counterBlue = (counterBlue + 1) % facts.blueFlower.length;
  });

  pinkFlower.addEventListener('click', function() {
    // Display the fact at the current counter position
    var randomFact = facts.pinkFlower[counterPink];
    factBubblePink.textContent = randomFact;

    // Show or hide the fact bubble
    factBubblePink.style.display = 'block';

    // Increment the counter and reset if necessary
    counterPink = (counterPink + 1) % facts.pinkFlower.length;
  });
});

