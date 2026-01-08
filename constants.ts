import { ScenarioQuestion, AnswerType } from './types';

export const QUESTIONS: ScenarioQuestion[] = [
  {
    id: 1,
    question: "The Table Tetris Dilemma",
    scenario: "It is 4:00 PM. A 10-person reservation is set for 5:00 PM across three square tables. A walk-in 4-top arrives now. All other tables are currently occupied or dirty.",
    options: [
      {
        description: "Seat the 4-top on one end of the setup immediately. Negotiate a 50-minute 'hard out' time politely and instruct the Gauchos to prioritize this table for immediate service.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Excellence maximizes asset utilization. A 60-minute window is more than enough for a focused service, capturing revenue from a table that would otherwise sit idle."
      },
      {
        description: "Inform the walk-ins that the tables are committed to a large reservation and offer them a 45-minute wait until the next standard rotation opens up.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "This protects the visual standard but loses an entire hour of revenue. Strategic management should be able to flip a table in under 10 minutes if needed."
      },
      {
        description: "Break the 10-top setup into a 6 and a 4. Seat the 4-top without mentioning the 5:00 PM reservation, assuming they will likely finish in time.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Operating on assumptions creates high-tension collisions. If the guest lingers, the 10-top will arrive to a dirty table and a visible delay."
      }
    ]
  },
  {
    id: 2,
    question: "The 45-Minute Commuter",
    scenario: "A guest arrives without a reservation, stating they drove 45 minutes specifically for Brasão to celebrate an anniversary. The floor is 100% full with a 30-minute wait.",
    options: [
      {
        description: "Offer a 'Bar-to-Table' transition: Provide the first available bar stools, buy their first round of drinks, and prioritize them for the very next table that clears.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Commuter empathy is a critical brand-builder. Small upfront costs (drinks) secure a high-value regular and prevent a devastating 1-star review."
      },
      {
        description: "Apologize and inform them that we are currently at capacity and cannot accommodate walk-ins without a significant wait, suggesting they join the waitlist.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Following standard capacity rules ignores the physical effort the guest made to visit. A generic apology feels dismissive after a 45-minute drive."
      },
      {
        description: "Direct them to a sister property or a nearby high-end steakhouse that has more open availability to save them the wait.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Sending business to a competitor is a direct failure of revenue ownership and signals that we cannot handle high-stakes hospitality."
      }
    ]
  },
  {
    id: 3,
    question: "The Invisible Turn-Time Strategy",
    scenario: "The dining room is at peak capacity. You need to increase table turns for the 8:00 PM wave without guests feeling pushed or rushed.",
    options: [
      {
        description: "Implement 'Invisible Pre-bussing'—remove every used glass, plate, and side the second it is finished, and deliver the check-ready book during the final dessert bite.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "The guest shouldn't feel rushed, they should feel serviced. A clean physical space naturally triggers the exit reflex without a single word."
      },
      {
        description: "Instruct the Gauchos to stop by tables with heavier, faster cuts of meat to fill the guests up and conclude the meal more quickly.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "While this speeds up the meal, it compromises the luxury pacing and makes the experience feel like a buffet rather than a fine dining institution."
      },
      {
        description: "Have the host stand near the lingering tables with the iPad visible to subtly signal that the lobby is overcrowding.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Hovering is aggressive and unprofessional. It leaves the guest with a final impression of being an 'obstacle' rather than a client."
      }
    ]
  },
  {
    id: 4,
    question: "The Intoxicated High-Roller",
    scenario: "A regular guest who spends heavily is clearly reaching their legal alcohol limit but is demanding another bottle of wine with their meat service.",
    options: [
      {
        description: "Bring the wine but 'slow-pour' the service, while simultaneously bringing a large sparkling water and a heavy signature side dish on the house.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Subtle monitoring protects the house license and the guest's dignity simultaneously. You are managing the pace without a confrontation."
      },
      {
        description: "Inform the guest that per TABC guidelines and restaurant policy, you must stop serving them alcohol for the remainder of the evening.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "A blunt 'No' to a high-value regular can cause a scene. While legally safe, it is a failure of sophisticated relationship management."
      },
      {
        description: "Delegate the decision to the server and tell the Gauchos to flood the table with meat to distract them from the drink order.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Avoiding the problem is dangerous. If the guest is over-served and leaves, the legal and moral liability falls entirely on the manager."
      }
    ]
  },
  {
    id: 5,
    question: "The 15-Minute No-Show",
    scenario: "A 4-top reservation is 15 minutes late and hasn't called. A 2-top walk-in is waiting. You only have that one table left.",
    options: [
      {
        description: "Call the reservation party immediately. If they don't answer, seat the 2-top and move the 4-top to the 'Next Available' priority slot.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Excellence values 'money in hand'. A quick phone call validates the effort while freeing the asset for immediate revenue."
      },
      {
        description: "Hold the table for a full 30 minutes as a gesture of goodwill toward the reservation, even with a line at the door.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Holding tables for missing parties on a busy night is a passive loss of revenue. Policy should have a hard limit."
      },
      {
        description: "Seat the walk-in immediately without trying to contact the reservation, assuming they have forfeited their spot.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "This creates a management crisis if the 4-top walks in 2 minutes later. Always attempt contact before seizing the table."
      }
    ]
  },
  {
    id: 6,
    question: "Service Sequence Synchronization",
    scenario: "A Gaucho is approaching a table with a hot skewer of Picanha, but you notice the server has not yet dropped the side dishes or cheese bread.",
    options: [
      {
        description: "Use a non-verbal cue to waive off the Gaucho. Personally grab the side dishes from the runner and set the table before signaling the Gaucho back.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Sequence is the DNA of the brand. Meat should never touch a plate that isn't fully supported by the signature sides."
      },
      {
        description: "Allow the Gaucho to serve the meat so it doesn't get cold, and have the server apologize while rushing the sides to the table.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Serving meat without sides is a quality failure. An apology is a reactive fix for a proactive training issue."
      },
      {
        description: "Tell the Gaucho to stand and wait at the table with the skewer until the server arrives with the sides.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Having a Gaucho hover over a guest creates unnecessary pressure and halts the entire skewer rotation for other tables."
      }
    ]
  },
  {
    id: 7,
    question: "The Salad Bar Aesthetic",
    scenario: "During a peak Saturday rush, the premium items on the salad bar are 75% depleted and the area has visible spills. The line is 10 guests deep.",
    options: [
      {
        description: "Pull the nearly empty platters immediately. Perform a 30-second rapid wipe of the station while directing guests to the fresh items until platters return.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "The salad bar is a visual high-margin asset. If it looks picked over, the guest's perception of value drops instantly."
      },
      {
        description: "Wait until the platters are 100% empty to minimize waste and kitchen trips, then replenish them in one large batch.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Waiting for 'empty' means half your guests are looking at scraps. Luxury requires constant, partial replenishment."
      },
      {
        description: "Let the steward handle it on their normal 15-minute rotation, assuming guests understand that a rush causes some mess.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Management must intervene when standards slip. Waiting for a 'rotation' allows the brand image to erode in real-time."
      }
    ]
  },
  {
    id: 8,
    question: "The Kitchen Bottleneck",
    scenario: "It is Christmas Eve. The kitchen has two call-outs. Ticket times for sides are reaching 15 minutes and the dining room is starting to notice.",
    options: [
      {
        description: "Step onto the floor as a 'Floating Lead'. Personally visit every table with a delay and offer a small complimentary treat to buy the kitchen 5 minutes.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Strategic management buys patience through transparency. Small tokens of hospitality prevent a technical failure from becoming a review."
      },
      {
        description: "Instruct the host to stop all seating for the next 20 minutes to allow the kitchen to catch up, despite the growing waitlist.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "While this protects the kitchen, it creates a 'toxic lobby' which can lead to a mass walk-out of frustrated guests."
      },
      {
        description: "Push the server team to work faster and tell the Gauchos to slow down their rotation to match the side-dish delay.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Slowing down the meat service only highlights the problem. It creates a 'double delay' that frustrates the guest even more."
      }
    ]
  },
  {
    id: 9,
    question: "The Late Arrival 'Yes'",
    scenario: "A table walks in 10 minutes before the kitchen officially closes. The staff is already cleaning the grill and stripping the salad bar.",
    options: [
      {
        description: "Welcome them and coordinate a 'Master Plate'—instruct the Gauchos to bring 6 signature cuts at once to ensure they get the full variety.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Revenue earned at 9:55 PM is just as valuable as revenue at 7:00 PM. The brand commitment ends when the doors lock, not when cleaning starts."
      },
      {
        description: "Seat them but warn them that the kitchen is closing and they must make their selection from the salad bar immediately.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Starting a meal with a warning is a hospitality failure. It makes the guest feel like a burden rather than a client."
      },
      {
        description: "Inform them that the kitchen has already begun its closing procedures and suggest they return another day.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Turning away revenue before the posted closing time is a sign of staff-led rather than manager-led operations."
      }
    ]
  },
  {
    id: 10,
    question: "The Noise Balance",
    scenario: "A loud celebratory birthday party of 12 is disturbing a nearby corporate 4-top who are clearly trying to discuss a business merger.",
    options: [
      {
        description: "Approach the celebration with high energy, then subtly ask: 'We love the energy! Could we keep the volume centered at the table so we can balance the room?'",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Managing room acoustics requires high EQ. You validate the party's joy while setting a professional boundary that protects the business guest."
      },
      {
        description: "Apologize to the corporate group and offer to move them to a quieter corner or provide a round of coffee on the house.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Moving the guest is a solution, but it highlights the problem. It's better to manage the source of the noise than to manage the victim of it."
      },
      {
        description: "Do nothing, assuming that a loud environment is expected at a Brazilian Steakhouse and both groups should be aware of that.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Ignoring a clear conflict on the floor is a failure of curation. Managers must actively design the dining experience."
      }
    ]
  },
  {
    id: 11,
    question: "The Dessert Tray Strategy",
    scenario: "A guest finishes their meal and states 'I couldn't eat another bite'. The server is preparing to drop the check immediately.",
    options: [
      {
        description: "Stop the server and personally walk by with the visual dessert tray 'by accident'. The visual of the Papaya Cream often triggers a reflexive 'Yes'.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "People eat with their eyes. A verbal 'No' is a logical response; a visual 'Yes' is an emotional desire. Never drop a check without a visual offer."
      },
      {
        description: "Instruct the server to verbally describe the top three desserts and wait for a definitive answer before printing the check.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Verbal descriptions are weak for upsells. By the time a guest is 'full', they need a visual stimulus to change their mind."
      },
      {
        description: "Assume the guest is being honest and drop the check to expedite the table turn for the next reservation.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Dropping the check prematurely leaves money on the table and makes the guest feel like you are pushing them out the door."
      }
    ]
  },
  {
    id: 12,
    question: "The VIP vs. The Booking",
    scenario: "A regular who spends $5,000 a year walks in without a booking. A first-time 2-top with a booking arrives at the same time. You have exactly one table.",
    options: [
      {
        description: "Seat the reservation immediately. Move the regular to the bar, buy their first round, and prioritize them for the very next table that opens.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Respect the integrity of the reservation system to avoid a public bad review, while using high-touch hospitality to retain the VIP."
      },
      {
        description: "Inform the regular that unfortunately you are fully booked and can only honor reservations tonight, but offer them a priority booking for tomorrow.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "A cold refusal to a top-tier regular is a catastrophic relationship failure. Rules must have 'hospitality loopholes'."
      },
      {
        description: "Seat the regular at the table and tell the reservation party that their table is 'running 15 minutes behind' while you scramble to find a spot.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Lying to a reservation guest starts their experience with a loss of trust. It is the fastest path to a 1-star review."
      }
    ]
  },
  {
    id: 13,
    question: "The Temperature Crisis",
    scenario: "A guest complains that the dining room is 'freezing'. It is a 100-degree day and the AC is at full capacity to protect the Gauchos at the open grills.",
    options: [
      {
        description: "Move the guest to a booth further from the vents and provide a clean, high-end wrap or pashmina if the restaurant keeps them on hand.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Solving physical discomfort without compromising kitchen safety is the core of luxury problem-solving."
      },
      {
        description: "Explain to the guest that the temperature is set for food safety and staff health and cannot be adjusted at this time.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Explaining internal logistics doesn't make a guest feel warmer. They need a solution, not a reason for their suffering."
      },
      {
        description: "Turn down the AC for the entire room, risking the grill staff overheating and meat quality issues from humidity.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Compromising the health of 20 employees for one guest is poor floor logic. Always seek a localized solution first."
      }
    ]
  },
  {
    id: 14,
    question: "The Hostess Stand Intervention",
    scenario: "You overhear a busy host tell a walk-in 'We are booked for the night.' You know that a late 9:30 PM slot just opened up on the iPad.",
    options: [
      {
        description: "Intervene immediately: 'Actually, I just saw a late-night slot open up. If you can wait 30 minutes, I can offer full service plus a round of cocktails.'",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Leadership is about finding the 'Yes' that the system or a stressed employee missed. Every guest turned away is lost revenue."
      },
      {
        description: "Let the host finish and then coach them privately after the guests leave on how to find alternatives.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Coaching is necessary, but you missed the opportunity to secure the revenue and the guest's loyalty in the moment."
      },
      {
        description: "Allow the guests to leave; if the host said no, they likely know the floor's current stress level better than you.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Passive management allows missed opportunities to become standard practice. The manager must always be the final authority on capacity."
      }
    ]
  },
  {
    id: 15,
    question: "The Salt Complaint",
    scenario: "A guest mentions mid-meal that the Picanha is 'too salty'. They have eaten half the serving and aren't explicitly asking for a refund.",
    options: [
      {
        description: "Replace the meat with an 'unseasoned' cut. Audit the current rotation for seasoning errors and remove the meat charge for that specific person.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Fixing the problem before it becomes a formal complaint is how you turn a critic into a fan. Proactive recovery is cheaper than a lost guest."
      },
      {
        description: "Thank them for the feedback and offer a different cut like the Ribeye to see if they prefer the flavor profile of that instead.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Acknowledgement without an immediate physical or financial 'fix' often feels empty to a guest who is paying a premium price."
      },
      {
        description: "Explain that Brasão uses traditional Brazilian sea salt and that the saltiness is an authentic part of the flavor profile.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Defensiveness is the enemy of hospitality. Never argue taste or 'authenticity' with a guest who finds something unpalatable."
      }
    ]
  },
  {
    id: 16,
    question: "The 'Empty Table' Paradox (1-Star Review)",
    scenario: "Review: 'They told us 1 hour wait but I saw 5 empty tables.' Situation: It is 4:45 PM. You have 3 tables set for a 10-top reservation at 6:00 PM. Two 4-tops arrive walk-in. The lobby is crowding.",
    options: [
      {
        description: "Break the 10-top setup immediately. Seat both 4-tops. Re-set the 10-top with fresh linens at 5:40 PM using the floor rotation.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "An empty table is a visible lie to a waiting guest. Excellence manages floor labor to keep the room full at all times."
      },
      {
        description: "Seat the walk-ins at the setup but set a 'Hard Out' time: 'This table is reserved for 6:00 PM; if you can enjoy your meal in 75 minutes, I can seat you.'",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "While honest, 75 minutes is a tight window for full churrasco service, potentially leading to a rushed and negative experience."
      },
      {
        description: "Keep the tables empty to ensure the 10-top sees a 'perfect' setup upon arrival. Protect the quoted 45-minute wait.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Prioritizing physical linen over living guests is the most common cause of negative 'empty table' reviews. It shows a lack of floor control."
      }
    ]
  },
  {
    id: 17,
    question: "The 'Closing Shift' Trap (1-Star Review)",
    scenario: "Review: 'They started cleaning around us and made us feel unwelcome.' Situation: It is 9:20 PM (Closing at 10 PM). Staff is stripping linens from empty tables near a 4-top walk-in that just arrived.",
    options: [
      {
        description: "Stop all visible cleaning in the dining room immediately. Seat them with fresh linens and say: 'The grill is hot and we are ready for you.'",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "The last guest deserves the same luxury experience as the first. Visible cleaning signals that the guest is an 'obstacle' to the staff's exit."
      },
      {
        description: "Seat them but inform them: 'The salad bar closes in 15 minutes and the Gauchos are doing their final rounds.'",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Starting a meal with a countdown is hospitality failure. It ensures the guest feels rushed from the very first bite."
      },
      {
        description: "Tell them the kitchen is 'phasing out' and offer a $20 gift card to return another day instead of seating them.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Turning away revenue before the doors are locked is a sign of a staff-led floor. A gift card is not a meal."
      }
    ]
  },
  {
    id: 18,
    question: "The 'Physical Setup' Crisis (1-Star Review)",
    scenario: "Review: 'We were a party of 8 and they squeezed us into a tiny space.' Situation: An 8-top arrives. Extension leaf and large linen are in storage. Two square tables are free.",
    options: [
      {
        description: "Ask the guests for 5 minutes in the bar while you personally retrieve the extension and properly dress the table with a full-size linen.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Luxury is physical comfort. Squeezing a party to save 5 minutes of setup time is a long-term brand failure."
      },
      {
        description: "Push the two square tables together without the extension. Apologize that it is 'a bit tight' but seat them immediately to get drinks started.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "Compromising the physical standard is a compromise on the brand's 'Fine Dining' claim. Guests remember the discomfort longer than the speed."
      },
      {
        description: "Tell the party they must sit at two separate tables of 4 because the large setup is not ready.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Large parties come together to eat together. Forcing a split is a direct failure of hospitality and seating logic."
      }
    ]
  },
  {
    id: 19,
    question: "The 'Forgotten Corner' (1-Star Review)",
    scenario: "Review: 'The Gauchos ignored our table all night.' Situation: A 4-top is in a 'dead zone' corner. Gauchos are hovering near a 12-top in the center.",
    options: [
      {
        description: "Stand physically in the 'dead zone' and intercept every Gaucho coming from the kitchen, manually directing them to the corner table.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "Management presence directs the flow. Your physical position acts as a beacon, forcing the Gauchos to notice the table."
      },
      {
        description: "Go to the pit-master and order 4 specific 'hot' skewers to be taken directly to that table by a specific server.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "This is a temporary fix. It solves the immediate hunger but doesn't solve the structural issue of the Gaucho rotation skipping that corner."
      },
      {
        description: "Go to the table and apologize for the wait, then ask the Gauchos to 'try and hit that corner more often.'",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Words without action are empty. Verbal requests often disappear the second a Gaucho gets busy with another table."
      }
    ]
  },
  {
    id: 20,
    question: "The 'Bar Wait' Failure (1-Star Review)",
    scenario: "Review: 'They told us to wait at the bar, but it was so crowded we couldn't even stand.' Situation: 20-minute wait. Bar stools are full and the area is cramped.",
    options: [
      {
        description: "Pull a table from the dining room into a corner of the lounge. Strip the linen, put a candle on it, and create a 'Temporary Lounge' with complimentary Pão de Queijo.",
        type: AnswerType.EXCELLENCE,
        points: 2,
        explanation: "If you cannot provide comfort, you must create it. A makeshift lounge is better than a cramped standing wait in a walkway."
      },
      {
        description: "Tell the bartender to give them priority for drinks while standing, but keep the physical layout the same.",
        type: AnswerType.POLICY,
        points: 1,
        explanation: "A drink in a crowd is still a drink in a crowd. It doesn't solve the guest's physical fatigue or the feeling of being in the way."
      },
      {
        description: "Let them stand; tell them 'Your table will be ready soon', assuming they will be fine once they sit down.",
        type: AnswerType.REACTIVE,
        points: 0,
        explanation: "Ignoring a guest's physical discomfort during the wait ensures they sit down already frustrated. Seating is only half the battle."
      }
    ]
  }
];

export const TEN_STEPS_TO_EXCELLENCE = [
  "Pre-Shift Syncs: Align servers and Gauchos on expectations before every service.",
  "The 60-Min Compromise: Use 'Hard Out' times to maximize turn efficiency.",
  "Non-Verbal Gaucho Cues: Master hand signals to control the floor without speaking.",
  "Commuter Empathy: Never turn away a guest who traveled for the experience.",
  "Acoustic Control: Manage room energy to ensure luxury and corporate comfort.",
  "Tetris Table Planning: Strategically assemble and break down tables for flow.",
  "TABC Subtle Monitoring: Protect the license without disrupting the guest experience.",
  "Freshness over Speed: Quality of sides and meat must beat the clock every time.",
  "Revenue Ownership: Every seat is an asset; manage it with precision.",
  "Hospitality over Policy: The guest's night is more important than the rulebook."
];