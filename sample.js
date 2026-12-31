// Original English practice sets. No local question bank is bundled here.
window.QUIZZES = [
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
