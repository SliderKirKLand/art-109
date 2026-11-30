document.addEventListener('DOMContentLoaded', function() {
    let currentStage = 'start'; // Starting stage of the conversation
    var choicesBox = document.getElementById('choices');


    var dialogue = {
        "start": {
            "messages": [],
            "choices": [
              { "text": "Tech Support Scam", "next": "tech_support_scam" },
              { "text": "IRS or Government Imposter Scam", "next": "irs_scam" },
              { "text": "Home Inspection Scam", "next": "home_inspection_scam" }
            ]
          },
          "tech_support_scam": {
            "messages": [
              { "text": "We are calling from your computer's service department. We've detected a virus on your PC.", "sender": "received" }
            ],
            "choices": [
              { "text": "I wasn't aware of this issue. Can you provide more details?", "next": "tech_support_details" },
              { "text": "That sounds serious. What do I need to do?", "next": "tech_support_instructions" }
            ]
          },
          "tech_support_details": {
            "messages": [
              { "text": "I wasn't aware of this issue. Can you provide more details?", "sender": "sent"},
              { "text": "Your PC is sending error messages to us. We need remote access to fix it.", "sender": "received" },
            ],
            "choices": [
              { "text": "I would prefer to take my computer to a local technician, thanks.", "next": "tech_support_refusal" },
              { "text": "How can I give you access?", "next": "tech_support_access_granted" }
            ]
          },
          "tech_support_instructions": {
            "messages": [
              { "text": "How can I give you access?", "sender":"sent"},
              { "text": "You need to download this remote access software and provide us the code.", "sender": "received" }
            ],
            "choices": [
              { "text": "That doesn't seem secure. I'll pass.", "next": "tech_support_refusal" },
              { "text": "Okay, I've downloaded it and here’s the access code.", "next": "tech_support_access_granted" }
            ]
          },
          "tech_support_refusal": {
            "messages": [
            { "text": "I would prefer to take my computer to a local technician, thanks.", "sender": "sent"},
              { "text": "Wise decision. You've avoided a common scam and your PC is safe.", "sender": "outcome" }
            ]
          },
          "tech_support_access_granted": {
            "messages": [
            
                { "text": "Okay, I've downloaded it and here’s the access code.", "sender": "sent"},
              { "text": "Thanks, we are now cleaning your PC.", "sender": "received" },
              { "text": "I see strange activity on my bank app. Did you just access it?", "sender": "sent" }
            ],
            "choices": [
              { "text": "Realize it's a scam and disconnect the session immediately.", "next": "tech_support_disconnect" },
              { "text": "Ignore the bank app activity, trusting the tech support.", "next": "tech_support_trust" }
            ]
          },
          "tech_support_disconnect": {
            "messages": [
              { "text": "You've disconnected the remote session. It's best to contact your bank and change your passwords as a precaution.", "sender": "outcome" }
            ]
          },
          "tech_support_trust": {
            "messages": [
              { "text": "Your trust was misplaced. The 'tech support' was a scammer, and your bank account has been compromised.", "sender": "outcome" }
            ]
          },
          ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
          "irs_scam": {
            "messages": [
              { "text": "This is the IRS. You owe back taxes and must pay immediately to avoid arrest.", "sender": "received" }
            ],
            "choices": [
              { "text": "This is unexpected. Can you send official documentation?", "next": "irs_request_docs" },
              { "text": "How do I make this payment to avoid any issues?", "next": "irs_payment" }
            ]
          },
          "irs_request_docs": {
            "messages": [
                {"text": "This is unexpected. Can you send official documentation?","sender": "sent"},
              { "text": "We don't normally send documentation for this kind of issue due to security reasons. You need to trust us and make the payment right now to avoid serious legal consequences.", "sender": "received" },
            ],
            "choices": [
              { "text": "Report the call to the IRS and learn it was a scam.", "next": "irs_reported" },
              { "text": "Get intimidated and agree to pay.", "next": "irs_intimidated_payment" }
            ]
          },
          "irs_payment": {
            "messages": [
                { "text": "How do I make this payment to avoid any issues?", "sender": "sent" },
              { "text": "You need to sent in a check to this address 4418 Parrish Avenue, San Jose, CA, 95113 to settle your debt immediately.", "sender": "received" },
            ],
            "choices": [
              { "text": "Refuse to pay and make a report to the local authority.", "next": "irs_refuse_payment" },
              { "text": "Comply and make the payment.", "next": "irs_made_payment" }
            ]
          },
          "irs_reported": {
            "messages": [
                { "text": "I will not proceed without official documentation. I'm going to contact the IRS directly.", "sender": "sent" },
              { "text": "The IRS confirms they would never ask for payment in this manner. They commend you for reporting the scam attempt.", "sender": "outcome" }
            ]
          },
          "irs_intimidated_payment": {
            "messages": [
              { "text": "You follow the scammer’s instructions and make a payment, only to find out later from the real IRS that you’ve been defrauded.", "sender": "outcome" }
            ]
          },
          "irs_refuse_payment": {
            "messages": [
              { "text": "You stand your ground and refuse to be intimidated. After ended the conversation, you check with the official IRS helpline and confirm it was a scam attempt.", "sender": "outcome" }
            ]
          },
          "irs_made_payment": {
            "messages": [
              { "text": "After you send the payment, the scammer’s demands only increase. You soon realize you’ve been scammed and contact the authorities, but the money is gone.", "sender": "outcome" }
            ]
          },
          ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
          "home_inspection_scam": {
            "messages": [
              { "text": "We've finished our complimentary inspection. Your roof has severe damage and water leakage that could lead to more serious issues. It's critical to address this immediately.", "sender": "received" },
            ],
            "choices": [
              {  "text": "Can you show me exactly what the issues are?", "next": "home_inspection_scam2" }
            ]
          },

          "home_inspection_scam2": {
            "messages": [
                { "text": "Can you show me exactly what the issues are?", "sender": "sent" },
                { "text": "Certainly. As you can see here on the roof, the shingles are deteriorating, and there's evident water damage.", "sender": "received" }
              
            ],
            "choices": [
              { "text": "I see. How much will the repairs cost?", "next": "home_inspection_scam3" },
            ]
          },

          "home_inspection_scam3": {
            "messages": [
                { "text": "I see. How much will the repairs cost?", "sender": "sent"},
              { "text": "For complete replacement, which is what we recommend, you're looking at around $5,000. We can start tomorrow.", "sender": "received" }
            ],
            "choices": [
              { "text": "That's a lot of money. I'll need to get a second opinion.", "next": "second_opinion" },
              { "text": "That seems reasonable. Go ahead and start the work.", "next": "agree_to_repairs" }
            ]
          },

          "second_opinion": {
            "messages": [
                { "text": "That's a lot of money. I'll need to get a second opinion.", "sender": "sent"},
              { "text": "Certainly, it's your right. But keep in mind, the longer you wait, the more risk you have of serious damage. We offer a discount if you sign with us today.", "sender": "received" }
            ],
            "choices": [
              { "text": "The scammers leave, and your trusted contractor later confirms there was no issue with your roof.", "next": "no_issue_found" },
              { "text": "Feel pressured by the urgency and agree to the discounted repairs.", "next": "pressured_agreement" }
            ]
          },
          "agree_to_repairs": {
            "messages": [
                {"text": "That seems reasonable. Go ahead and start the work.", "sender": "sent"},
              { "text": "Excellent decision. We'll prepare the contract and get started first thing tomorrow morning.", "sender": "received" }
            ],
            "choices": [
              { "text": "Confront them about the additional work and costs.", "next": "confrontation" },
              { "text": "Let them finish the work, assuming they know best.", "next": "repair_completion" }
            ]
          },
          // Continue with additional nodes...
          "no_issue_found": {
            "messages": [
                { "text": "I appreciate that the offer, but I won't make a hasty decision on such an important matter.", "sender": "sent" },
              { "text": "Your caution pays off. The second opinion reveals minor repairs at a fraction of the cost. The initial 'inspectors' were scammers.", "sender": "outcome" }
            ]
          },
          "pressured_agreement": {
            "messages": [
              { "text": "Under pressure, you've signed a contract that's heavily in the scammer's favor. It's a costly lesson about the importance of due diligence.", "sender": "outcome" }
            ]
          },
          "confrontation": {
            "messages": [
                { "text": "I've just talked with the workers about the extra work being done that wasn't initially discussed. It looks like they're fixing sections we didn't agree on, and the cost is increasing significantly.", "sender": "sent" },
              { "text": "We really underestimated the extent of the damage, I apologize for the inconvenience", "sender": "received" }
            ],
            "choices": [
              { "text": "You halt the work and they leave, after which a trusted contractor confirms you were being scammed.", "next": "work_halted" },
              { "text": "You reluctantly agree to the new price, worried about the 'damage' they've uncovered.", "next": "reluctant_agreement" }
            ]
          },
          "repair_completion": {
            "messages": [
              { "text": "The repairs are finished, and you're presented with a final bill almost double the initial estimate. It's an expensive lesson in the risks of trusting unsolicited contractors.", "sender": "outcome" }
            ]
          },
          "work_halted": {
            "messages": [
              { "text": "You decide to halt the work immediately. The contractors pack up and leave, clearly disgruntled. A trusted local contractor inspects your roof later and confirms your suspicions: there was no need for the extensive and costly repairs. The scammers were caught in their tracks, and you've saved yourself thousands.", "sender": "outcome" }
            ]
          },
          "reluctant_agreement": {
            "messages": [
              { "text": "With a heavy heart, you agree to the new price they've sprung on you. As the work progresses, you can't shake off your concern about the 'uncovered' damage. Eventually, it becomes clear that the work was unnecessary, and the cost inflated. It's a harsh lesson in the importance of getting multiple quotes and not giving in to pressure.", "sender": "outcome" }
            ]
          }
          // Additional nodes for confrontation outcomes...
          
            // No more choices, conversation ends here.
        // ... Continue defining each dialogue stage ...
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
      "Fact #1: Oversharing on social media platforms can inadvertently expose personal details, such as your full name, address, or birthday, making it easier for identity thieves to target you.",
      "Fact #2: Using unsecured or public Wi-Fi networks can leave your internet activity vulnerable to interception, potentially revealing login credentials and other sensitive information to cybercriminals.",
      "Fact #3: Weak passwords can be easily cracked by hackers using sophisticated software, granting them access to personal accounts and the information within.",
      "Fact #4: Data breaches at large companies can expose customer information; if you've done business with a company that's been hacked, your data could be compromised.",
    ],
    pinkFlower: [
      "Fact #5: Phishing attacks, often disguised as legitimate communications from trusted sources, can trick users into providing personal information, passwords, and credit card numbers.",
      "Fact #6: Downloading apps or software from untrusted sources can lead to malware infections, which can monitor and transmit personal information from your device without your knowledge.",
      "Fact #7: Social engineering tactics, where scammers manipulate individuals into divulging confidential information, can result in the loss of personal data.",
      "Fact #4: Selling or disposing of old devices without properly erasing the data can lead to personal information being recovered by tech-savvy individuals.",
    ]
  };

  var factBubbleBlue = document.createElement('div');
  factBubbleBlue.classList.add('fact-bubble');
  blueFlower.appendChild(factBubbleBlue);

  var factBubblePink = document.createElement('div');
  factBubblePink.classList.add('fact-bubble');
  pinkFlower.appendChild(factBubblePink);


  blueFlower.addEventListener('click', function() {
    // Display the fact at the current counter position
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

