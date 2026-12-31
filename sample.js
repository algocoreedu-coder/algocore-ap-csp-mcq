// Original English practice sets. No local question bank is bundled here.
window.QUIZZES = [
  {
    "id": 8004,
    "slug": "bi1-a",
    "title": "Creative Development – Program Purpose",
    "tag": "Big Idea 1 · Part A",
    "kind": "topic",
    "src": "AlgoCore Education · Original practice · 1.1 Collaboration · 1.2 Program Function and Purpose",
    "qs": [
      {
        "n": 1,
        "t": "A school app shows students which study rooms are free at the time they want to meet. Which statement describes the purpose of the app from a student's perspective?",
        "c": [
          "Compare two times in a list of bookings.",
          "Display a green icon next to an available room.",
          "Help a group find a place to meet without checking every room in person.",
          "Store a room number and the start time of each booking."
        ],
        "a": "C",
        "k": 1,
        "why": "The purpose is the problem the student can solve. Comparing times and showing an icon describe how the app helps solve it."
      },
      {
        "n": 2,
        "t": "Two partners are developing a program that assigns volunteers to shifts. One partner is entering the code. Which action by the other partner would best support pair programming?",
        "c": [
          "Trace the proposed steps with a volunteer who has no available shifts and discuss what should happen.",
          "Type a different solution silently and replace the first version at the end.",
          "Check only the final screen after the program is submitted.",
          "Take control of the keyboard whenever the partners disagree."
        ],
        "a": "A",
        "k": 1,
        "why": "A partner can check the reasoning as the code is written. A volunteer with no available shifts gives the pair a concrete case to discuss."
      },
      {
        "n": 3,
        "t": "An app uses a small triangle to open a menu. Several new users tap the page title instead. Which change would most directly address the problem and test whether it was solved?",
        "c": [
          "Move the triangle to a different corner and count the lines of code changed.",
          "Add more options to the menu and ask the developers to list them.",
          "Show users where to tap before repeating the task with the same screen.",
          "Add the label Menu and ask new users to find a setting without hints."
        ],
        "a": "D",
        "k": 1,
        "why": "A labeled control makes the menu easier to identify. Observing new users without hints tests whether they can now find it independently."
      },
      {
        "n": 4,
        "t": "A greenhouse app receives a temperature reading from a sensor, compares it with a target, and sends a command to a fan. Which item is input to the app from another device?",
        "c": [
          "The command to switch on the fan",
          "The temperature reported by the sensor",
          "The result of comparing the two values",
          "The warning the app displays to the gardener"
        ],
        "a": "B",
        "k": 1,
        "why": "The sensor supplies a reading to the app. The comparison occurs inside the app, and the command and warning are outputs."
      },
      {
        "n": 5,
        "t": "A drawing app saves a picture only when the user releases the pointer over the Save button. Which event should trigger the save procedure?",
        "c": [
          "The user moves the pointer onto the button.",
          "The user presses the pointer down over the canvas.",
          "The user releases the pointer over the Save button.",
          "The program finishes writing the picture to storage."
        ],
        "a": "C",
        "k": 1,
        "why": "The event is the release over Save. Hovering or pressing elsewhere does not satisfy that condition. Writing the picture follows the event."
      },
      {
        "n": 6,
        "t": "A photo booth reads the text “3” and converts it to a number. It charges 4 credits per print and adds a single 2-credit setup fee per order. What total should it display for this order?",
        "c": [
          "9 credits",
          "14 credits",
          "18 credits",
          "32 credits"
        ],
        "a": "B",
        "k": 1,
        "why": "Three prints cost 3 × 4 = 12 credits. The fee is charged once per order, so the total is 12 + 2 = 14."
      },
      {
        "n": 7,
        "t": "A rehearsal app starts with sound on. Each tap of a button switches the sound between on and off, then displays the new state. What appears after three taps, in order?",
        "c": [
          "On, Off, On",
          "Off, Off, Off",
          "On, On, Off",
          "Off, On, Off"
        ],
        "a": "D",
        "k": 1,
        "why": "The first tap switches sound off before displaying the state. The next two taps turn it on and then off again."
      },
      {
        "n": 8,
        "t": "Two students both tap Undo once in a drawing program. One loses a line while the other loses a circle. Undo always removes the most recently added shape. What best explains the different results?",
        "c": [
          "The students had different drawing histories before tapping Undo.",
          "Undo must choose a shape at random.",
          "The two students must have tapped different controls.",
          "A program can have only one output for each button, so one copy must be broken."
        ],
        "a": "A",
        "k": 1,
        "why": "The last shape is part of the saved state of each drawing. The same event can have different effects when the starting states differ."
      },
      {
        "n": 9,
        "t": "A team is making a map for new students who need to find their classrooms. Which TWO actions would provide evidence about how well the map meets those students' needs?",
        "c": [
          "Count the number of files in the project.",
          "Observe new students trying to locate a classroom without assistance.",
          "Ask students which symbols were confusing after they tried a route.",
          "Ask the developer how many hours the map took to build."
        ],
        "a": "BC",
        "k": 2,
        "why": "Watching a task reveals where people struggle. Asking about symbols helps explain why. File counts and hours cannot show which symbols the students understand."
      },
      {
        "n": 10,
        "t": "A music practice app reads a target tempo from a slider and uses a clock to calculate each beat. It flashes a light on screen and sends a pulse to a wristband. Which TWO are outputs of the app?",
        "c": [
          "The flash on the screen",
          "The slider value selected by the user",
          "A clock reading received by the app",
          "The pulse sent to the wristband"
        ],
        "a": "AD",
        "k": 2,
        "why": "The flash communicates with the user, and the pulse goes to another device. The slider value and clock reading enter the app as data."
      }
    ]
  },
  {
    "id": 8005,
    "slug": "bi1-b",
    "title": "Creative Development – Design and Debugging",
    "tag": "Big Idea 1 · Part B",
    "kind": "topic",
    "src": "AlgoCore Education · Original practice · 1.3 Program Design and Development · 1.4 Identifying and Correcting Errors",
    "qs": [
      {
        "n": 1,
        "t": "A robotics team is designing a speed control that should accept whole numbers from 1 through 5. Which requirement gives the team the clearest way to check what happens with an invalid entry?",
        "c": [
          "Changing speed should feel simple.",
          "Entering 6 must display an error and leave the current speed unchanged.",
          "The robot should usually move at a reasonable speed.",
          "The speed control should work like other controls."
        ],
        "a": "B",
        "k": 1,
        "why": "The input, expected message and unchanged speed are all observable. A tester can decide whether the requirement was met."
      },
      {
        "n": 2,
        "t": "Users of a route planner misunderstand its arrival times. The team revises the existing labels, observes another group trying them, and revises the labels again. Which aspect of development does this best illustrate?",
        "c": [
          "Adding independent features in stages",
          "Removing the need to test later versions",
          "Running several instructions at the same time",
          "Improving a design through repeated feedback and revision"
        ],
        "a": "D",
        "k": 1,
        "why": "The team returns to the same feature, revises it and tests again. This feedback cycle is iterative development."
      },
      {
        "n": 3,
        "t": "A team wants to build a garden planner incrementally. Which approach best illustrates incremental development?",
        "c": [
          "Release a working planting calendar, then add tested reminders and finally add a weather view.",
          "Redraw the same icon several times after interviewing users.",
          "Write every feature before running the program for the first time.",
          "Have each developer build a separate copy of the entire planner."
        ],
        "a": "A",
        "k": 1,
        "why": "Each stage adds a working feature to the earlier version. Revising just one icon is an example of iteration."
      },
      {
        "n": 4,
        "t": "A student adapts a distance procedure from a permitted class resource. The student changes the result from meters to kilometers. Which documentation would be most useful to a classmate maintaining the program?",
        "c": [
          "Only the date on which the program was run",
          "The final number of lines in the file",
          "The source and author, what the procedure does, and how the units were changed",
          "A list of the colors used by the code editor"
        ],
        "a": "C",
        "k": 1,
        "why": "Crediting the source identifies the borrowed work. Describing the inputs, purpose and unit change helps a future reader use the adapted procedure correctly."
      },
      {
        "n": 5,
        "t": "A warehouse must ship an order for free when its total is at least 50 credits. The code grants free shipping only when total > 50. Which order total exposes this error?",
        "c": [
          "50",
          "49",
          "51",
          "100"
        ],
        "a": "A",
        "k": 1,
        "why": "Exactly 50 meets the rule, but 50 > 50 is false. Values below and above the boundary produce the expected decisions."
      },
      {
        "n": 6,
        "t": "A photo app accepts an image only when its width is at most 800 pixels. A developer corrects the condition to width ≤ 800. What should happen for widths of 799, 800 and 801 pixels, in that order?",
        "c": [
          "Accept, reject, reject",
          "Reject, accept, accept",
          "Accept, accept, accept",
          "Accept, accept, reject"
        ],
        "a": "D",
        "k": 1,
        "why": "At most 800 includes 800 itself. Both 799 and 800 qualify. A width of 801 is above the limit."
      },
      {
        "n": 7,
        "t": "A program should report how many chairs remain. It starts with 24 chairs and reserves 6. It runs without stopping but displays 30 because it adds the reserved chairs to the starting count. What kind of error occurred?",
        "c": [
          "A syntax error",
          "A logic error",
          "A run-time error that stops execution",
          "An overflow caused by a result too large to store"
        ],
        "a": "B",
        "k": 1,
        "why": "The instructions execute, but addition models the wrong operation. Subtracting the 6 reserved chairs from 24 would produce 18."
      },
      {
        "n": 8,
        "t": "A counter can store only unsigned 5-bit integers. It currently shows 29. A valid update adds 4. Why can the counter not store the exact new total?",
        "c": [
          "Five bits can represent only five different values.",
          "An unsigned integer cannot represent an odd number.",
          "The sum is 33, which exceeds the maximum stored value of 31.",
          "The value 4 requires more than five bits."
        ],
        "a": "C",
        "k": 1,
        "why": "Five bits provide 32 patterns, representing 0 through 31. Both operands fit, but their sum exceeds the range. This is overflow."
      },
      {
        "n": 9,
        "t": "A game must allow teams of 2 through 6 players, inclusive. The code allows a team only when players > 2 AND players < 6. For which TWO team sizes does the program make the wrong decision?",
        "c": [
          "1",
          "2",
          "4",
          "6"
        ],
        "a": "BD",
        "k": 2,
        "why": "Both endpoints should be accepted. The strict comparisons reject 2 and 6. Rejecting 1 and accepting 4 are correct."
      },
      {
        "n": 10,
        "t": "A shopping app used to double the quantity when a shopper edited a cart. A developer changes the update procedure. Which TWO tests best check that the bug was fixed and that a previously working action still works?",
        "c": [
          "Change an existing quantity from 2 to 3 and verify that the cart shows 3.",
          "Check that the new procedure has fewer lines than the old one.",
          "Add a different product once and verify that it appears once without changing other quantities.",
          "Read the new procedure name and confirm that it mentions the cart."
        ],
        "a": "AC",
        "k": 2,
        "why": "Editing the quantity checks the original failure. Adding another product checks for an unintended change to working behavior. Neither a name nor a line count tests the result."
      }
    ]
  },
  {
    "id": 8001,
    "title": "Algorithms and Programming",
    "tag": "Big Idea 3",
    "kind": "topic",
    "src": "AlgoCore Education · Original practice questions",
    "qs": [
      {
        "n": 1,
        "t": "A grid robot faces east. It moves forward twice, turns left, and moves forward once. All three moves are possible. Where does it finish relative to its starting square?",
        "c": [
          "One square east and two north",
          "Two squares east and one south",
          "Two squares east and one north",
          "One square west and two north"
        ],
        "a": "C",
        "k": 1,
        "why": "The first two moves go east. A left turn from east points north."
      },
      {
        "n": 2,
        "t": "The commands x ← 4, y ← x, and x ← x + 3 run in order. What does DISPLAY(y) show?",
        "c": [
          "3",
          "4",
          "7",
          "11"
        ],
        "a": "B",
        "k": 1,
        "why": "The assignment to y copies the value 4 before x changes."
      },
      {
        "n": 3,
        "t": "A list contains [\"lime\", \"plum\", \"pear\"]. With AP pseudocode indexing, what does the expression fruit[2] return if fruit stores this list?",
        "c": [
          "lime",
          "pear",
          "An index error",
          "plum"
        ],
        "a": "D",
        "k": 1,
        "why": "AP pseudocode counts list positions from 1."
      },
      {
        "n": 4,
        "t": "A program accepts whole numbers from 10 through 30, inclusive. Which condition accepts exactly those values?",
        "c": [
          "(n ≥ 10) AND (n ≤ 30)",
          "(n > 10) AND (n < 30)",
          "(n ≥ 10) OR (n ≤ 30)",
          "(n ≤ 10) AND (n ≥ 30)"
        ],
        "a": "A",
        "k": 1,
        "why": "Both comparisons must hold, and the endpoints must be accepted."
      },
      {
        "n": 5,
        "t": "A counter starts at 2. A loop runs three times and doubles the counter each time. What is its final value?",
        "c": [
          "6",
          "8",
          "12",
          "16"
        ],
        "a": "D",
        "k": 1,
        "why": "After each pass the values are 4, 8 and 16."
      },
      {
        "n": 6,
        "t": "Which two changes would allow a binary search for a student ID in an unsorted list of records? Each choice should work on its own.",
        "c": [
          "Sort the records by student ID before searching.",
          "Remove duplicate student names.",
          "Build a separate sorted list of IDs linked to the records.",
          "Move the most recent record to the front."
        ],
        "a": "AC",
        "k": 2,
        "why": "Binary search needs a known order on the search key. Both A and C provide that order."
      },
      {
        "n": 7,
        "t": "A sorting device sends item n to bin n MOD 4. Which bin receives item 23?",
        "c": [
          "0",
          "1",
          "3",
          "4"
        ],
        "a": "C",
        "k": 1,
        "why": "Dividing 23 by 4 leaves a remainder of 3."
      },
      {
        "n": 8,
        "t": "A function returns the number of values in a list that are at least a given limit. What does it return for [3, 8, 8, 10] with a limit of 8?",
        "c": [
          "1",
          "2",
          "3",
          "4"
        ],
        "a": "C",
        "k": 1,
        "why": "Both eights and the ten qualify."
      },
      {
        "n": 9,
        "t": "A program calls RANDOM(1, 6) once. All integers in that range are equally likely. What is the probability that the result exceeds 4?",
        "c": [
          "1/6",
          "1/3",
          "1/2",
          "2/3"
        ],
        "a": "B",
        "k": 1,
        "why": "Two of the six possible results are greater than 4."
      },
      {
        "n": 10,
        "t": "A loop repeats until a counter equals 0. The counter starts at 5 and is reduced by 2 on every pass. With unlimited integer storage, why does the loop continue?",
        "c": [
          "The counter skips 0.",
          "The condition is initially true.",
          "The counter is never updated.",
          "The counter becomes 0 before the first pass."
        ],
        "a": "A",
        "k": 1,
        "why": "The counter follows 5, 3, 1, −1 and so on. It never equals 0."
      }
    ]
  },
  {
    "id": 8002,
    "title": "Data and the Internet",
    "tag": "Big Ideas 2 & 4",
    "kind": "topic",
    "src": "AlgoCore Education · Original practice questions",
    "qs": [
      {
        "n": 1,
        "t": "A weather station stores one 8-bit measurement every minute. How many bytes are needed for 60 measurements, ignoring metadata?",
        "c": [
          "8",
          "60",
          "480",
          "960"
        ],
        "a": "B",
        "k": 1,
        "why": "One 8-bit measurement occupies one byte."
      },
      {
        "n": 2,
        "t": "A library needs a unique fixed-length binary code for each of 21 shelves. How many bits are needed per code at minimum?",
        "c": [
          "3",
          "4",
          "5",
          "6"
        ],
        "a": "C",
        "k": 1,
        "why": "Four bits give 16 patterns and five bits give 32."
      },
      {
        "n": 3,
        "t": "Which file most clearly requires lossless compression?",
        "c": [
          "A small thumbnail for a catalog",
          "A preview of a music rehearsal",
          "A low-resolution video call",
          "A saved computer program that must be restored exactly"
        ],
        "a": "D",
        "k": 1,
        "why": "Changing a single character in a program may change its behavior."
      },
      {
        "n": 4,
        "t": "A microphone takes twice as many samples per second for the same duration at the same bit depth. What happens to the uncompressed sample data size?",
        "c": [
          "It doubles.",
          "It stays the same.",
          "It drops by half.",
          "It increases by a factor of four."
        ],
        "a": "A",
        "k": 1,
        "why": "Each sample takes the same number of bits, and the number of samples doubles."
      },
      {
        "n": 5,
        "t": "Two trip logs record time, one in seconds and one in minutes. What should an analyst do before comparing average trip times?",
        "c": [
          "Discard all values over 60.",
          "Convert both sets to a common unit.",
          "Sort trips by driver name.",
          "Round every value to an integer."
        ],
        "a": "B",
        "k": 1,
        "why": "A common unit makes the recorded values directly comparable."
      },
      {
        "n": 6,
        "t": "Why can packets from the same message arrive in a different order from the one in which they were sent?",
        "c": [
          "Packets are required to travel alphabetically.",
          "Each message is limited to one router.",
          "Different routes and delays can affect each packet.",
          "The receiver must change the destination address."
        ],
        "a": "C",
        "k": 1,
        "why": "Packets can travel along separate routes with different delays."
      },
      {
        "n": 7,
        "t": "What is one role of the Domain Name System?",
        "c": [
          "Encrypting web pages",
          "Detecting viruses in attachments",
          "Sending a browser’s history to a router",
          "Mapping a domain name to an IP address"
        ],
        "a": "D",
        "k": 1,
        "why": "A DNS lookup can find the address associated with a host name."
      },
      {
        "n": 8,
        "t": "A network has two routes from a school to a server. Each uses a different intermediate router. What is one advantage?",
        "c": [
          "If one router fails, the other route may still work.",
          "All messages will be encrypted.",
          "Every packet will arrive at the same time.",
          "Failures become impossible."
        ],
        "a": "A",
        "k": 1,
        "why": "Redundancy can preserve a connection when a component fails."
      },
      {
        "n": 9,
        "t": "Two independent tasks take 5 and 8 seconds. A final 2-second step needs both results. How long does the job take on two processors with no transfer delay?",
        "c": [
          "7 seconds",
          "8 seconds",
          "10 seconds",
          "15 seconds"
        ],
        "a": "C",
        "k": 1,
        "why": "The longer task takes 8 seconds. The final step adds 2."
      },
      {
        "n": 10,
        "t": "Which two details can be stored as metadata for a photograph?",
        "c": [
          "The date the photo was taken",
          "The GPS coordinates of the camera",
          "The color value of each pixel",
          "The full array of pixel values"
        ],
        "a": "AB",
        "k": 2,
        "why": "The date and location describe the image. Pixel values encode the image itself."
      }
    ]
  },
  {
    "id": 8003,
    "title": "Mixed Practice Test",
    "tag": "All five big ideas",
    "kind": "exam",
    "src": "AlgoCore Education · Original practice questions",
    "qs": [
      {
        "n": 1,
        "t": "Students are building a school bus tracker. Which step best identifies what riders actually need?",
        "c": [
          "Pick a color scheme before talking to anyone.",
          "Interview riders about decisions they make at the bus stop.",
          "Implement a database before defining the task.",
          "Use the longest route as the only test case."
        ],
        "a": "B",
        "k": 1,
        "why": "Interviews reveal the decisions and problems the tool should address."
      },
      {
        "n": 2,
        "t": "A reservation system should accept 1 to 6 tickets, including both limits. A bug rejects the upper limit. Which input exposes this bug?",
        "c": [
          "0",
          "1",
          "5",
          "6"
        ],
        "a": "D",
        "k": 1,
        "why": "Six tickets should be accepted. Rejecting six reveals the boundary error."
      },
      {
        "n": 3,
        "t": "A program stores each image using a fixed palette of 16 colors. What is the minimum number of bits per pixel needed to choose a palette entry?",
        "c": [
          "4",
          "8",
          "16",
          "32"
        ],
        "a": "A",
        "k": 1,
        "why": "Four bits represent 16 distinct patterns."
      },
      {
        "n": 4,
        "t": "A score list begins as [2, 5, 7]. The program removes the second element and appends 9. What is the resulting list?",
        "c": [
          "[2, 5, 9]",
          "[5, 7, 9]",
          "[2, 7, 9]",
          "[2, 9, 7]"
        ],
        "a": "C",
        "k": 1,
        "why": "Removing 5 leaves [2, 7]. Appending places 9 at the end."
      },
      {
        "n": 5,
        "t": "A student copies the same calculation into six screens. Which change most directly reduces the risk of inconsistent updates?",
        "c": [
          "Use a different color on each screen.",
          "Put the calculation in one procedure and call it from each screen.",
          "Rename each input differently.",
          "Add a seventh copy for testing."
        ],
        "a": "B",
        "k": 1,
        "why": "One procedure gives every screen the same implementation."
      },
      {
        "n": 6,
        "t": "A school wants to send data across a growing network of different devices. How do open protocols help?",
        "c": [
          "They guarantee that no device can fail.",
          "They limit the network to one vendor.",
          "They make every connection equally fast.",
          "They give different systems shared rules for exchanging data."
        ],
        "a": "D",
        "k": 1,
        "why": "Common communication rules allow independently developed devices to interoperate."
      },
      {
        "n": 7,
        "t": "An app collects safety reports only from users with the latest phone model. What is a likely source of bias?",
        "c": [
          "Residents who use older devices are excluded.",
          "The app records dates in the same format.",
          "The app sorts reports by time.",
          "Every report contains a location."
        ],
        "a": "A",
        "k": 1,
        "why": "A device requirement can systematically exclude parts of the population."
      },
      {
        "n": 8,
        "t": "Which two actions reduce the risk of identifying individual students in a public attendance report?",
        "c": [
          "Include each student’s school email address.",
          "Publish totals for sufficiently large groups.",
          "Remove names and unique student numbers.",
          "Publish precise arrival times for individual students."
        ],
        "a": "BC",
        "k": 2,
        "why": "Aggregation and removing direct identifiers reduce exposure. Small groups may still require caution."
      },
      {
        "n": 9,
        "t": "A game randomly selects a whole number from 1 through 10 with equal probability. A player wins on 9 or 10. What should the designer expect over many rounds?",
        "c": [
          "Exactly two wins in every ten rounds",
          "About half the rounds will be wins",
          "A win is impossible after two consecutive wins",
          "The fraction of wins should tend toward 0.2"
        ],
        "a": "D",
        "k": 1,
        "why": "Two of ten equally likely outcomes are wins. Short runs can vary."
      },
      {
        "n": 10,
        "t": "A project uses a photo under a license that permits adaptation and requires attribution. What should the student do before sharing the adapted image?",
        "c": [
          "Follow the license terms, credit the creator and identify changes.",
          "Omit the creator because the file was edited.",
          "Claim sole authorship of the original.",
          "Assume every other photo from the same website has the same license."
        ],
        "a": "A",
        "k": 1,
        "why": "Permission to adapt includes the conditions specified by the license."
      }
    ]
  }
];
