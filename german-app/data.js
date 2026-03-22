const LESSONS = [
  {
    id: 1,
    title: "Basics 1",
    subtitle: "Greetings & People",
    icon: "👋",
    color: "#58CC02",
    xpReward: 10,
    exercises: [
      {
        type: "translate",
        direction: "de-en",
        question: "Hallo",
        answer: "Hello",
        hint: "A common greeting"
      },
      {
        type: "multiple_choice",
        question: 'What does "Guten Morgen" mean?',
        options: ["Good morning", "Good night", "Good evening", "Goodbye"],
        answer: "Good morning"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "The man",
        answer: "Der Mann",
        hint: "Masculine noun"
      },
      {
        type: "multiple_choice",
        question: 'What does "die Frau" mean?',
        options: ["The woman", "The girl", "The wife", "The lady"],
        answer: "The woman"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Das Kind",
        answer: "The child",
        hint: "Neuter noun"
      },
      {
        type: "word_match",
        question: "Match the words",
        pairs: [
          { german: "Hallo", english: "Hello" },
          { german: "Tschüss", english: "Bye" },
          { german: "Danke", english: "Thank you" },
          { german: "Bitte", english: "Please / You're welcome" }
        ]
      },
      {
        type: "multiple_choice",
        question: 'How do you say "Good evening" in German?',
        options: ["Guten Abend", "Guten Morgen", "Gute Nacht", "Auf Wiedersehen"],
        answer: "Guten Abend"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "Good night",
        answer: "Gute Nacht",
        hint: "Used before sleeping"
      }
    ]
  },
  {
    id: 2,
    title: "Basics 2",
    subtitle: "Numbers & Colors",
    icon: "🔢",
    color: "#1CB0F6",
    xpReward: 10,
    exercises: [
      {
        type: "multiple_choice",
        question: 'What does "drei" mean?',
        options: ["Three", "Two", "Four", "One"],
        answer: "Three"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Fünf",
        answer: "Five",
        hint: "A number"
      },
      {
        type: "multiple_choice",
        question: 'What is "red" in German?',
        options: ["Rot", "Blau", "Grün", "Gelb"],
        answer: "Rot"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "Blue",
        answer: "Blau",
        hint: "A color"
      },
      {
        type: "multiple_choice",
        question: 'What does "zehn" mean?',
        options: ["Ten", "Six", "Eight", "Nine"],
        answer: "Ten"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Grün",
        answer: "Green",
        hint: "A color"
      },
      {
        type: "multiple_choice",
        question: 'How do you say "seven" in German?',
        options: ["Sieben", "Sechs", "Acht", "Neun"],
        answer: "Sieben"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "White",
        answer: "Weiß",
        hint: "The color of snow"
      }
    ]
  },
  {
    id: 3,
    title: "Food",
    subtitle: "Eating & Drinking",
    icon: "🍎",
    color: "#FF4B4B",
    xpReward: 15,
    exercises: [
      {
        type: "multiple_choice",
        question: 'What does "das Brot" mean?',
        options: ["The bread", "The butter", "The cake", "The soup"],
        answer: "The bread"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "The water",
        answer: "Das Wasser",
        hint: "Neuter noun - essential drink"
      },
      {
        type: "multiple_choice",
        question: 'What does "das Fleisch" mean?',
        options: ["The meat", "The fish", "The egg", "The cheese"],
        answer: "The meat"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Der Apfel",
        answer: "The apple",
        hint: "A fruit"
      },
      {
        type: "multiple_choice",
        question: 'How do you say "I am hungry" in German?',
        options: ["Ich habe Hunger", "Ich bin satt", "Ich trinke Wasser", "Ich esse Brot"],
        answer: "Ich habe Hunger"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Der Kaffee",
        answer: "The coffee",
        hint: "A popular hot drink"
      },
      {
        type: "multiple_choice",
        question: 'What does "die Milch" mean?',
        options: ["The milk", "The juice", "The tea", "The beer"],
        answer: "The milk"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "The egg",
        answer: "Das Ei",
        hint: "Neuter noun"
      }
    ]
  },
  {
    id: 4,
    title: "Animals",
    subtitle: "Pets & Wildlife",
    icon: "🐶",
    color: "#FF9600",
    xpReward: 15,
    exercises: [
      {
        type: "multiple_choice",
        question: 'What does "der Hund" mean?',
        options: ["The dog", "The cat", "The horse", "The bird"],
        answer: "The dog"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Die Katze",
        answer: "The cat",
        hint: "A popular pet"
      },
      {
        type: "multiple_choice",
        question: 'How do you say "The bird" in German?',
        options: ["Der Vogel", "Der Fisch", "Die Maus", "Das Pferd"],
        answer: "Der Vogel"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "The horse",
        answer: "Das Pferd",
        hint: "Neuter noun - large animal"
      },
      {
        type: "multiple_choice",
        question: 'What does "der Bär" mean?',
        options: ["The bear", "The wolf", "The fox", "The deer"],
        answer: "The bear"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Der Fisch",
        answer: "The fish",
        hint: "Lives in water"
      },
      {
        type: "multiple_choice",
        question: 'What does "die Maus" mean?',
        options: ["The mouse", "The rat", "The rabbit", "The hamster"],
        answer: "The mouse"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "The cow",
        answer: "Die Kuh",
        hint: "Feminine noun - farm animal"
      }
    ]
  },
  {
    id: 5,
    title: "Travel",
    subtitle: "Getting Around",
    icon: "✈️",
    color: "#CE82FF",
    xpReward: 20,
    exercises: [
      {
        type: "multiple_choice",
        question: 'What does "der Bahnhof" mean?',
        options: ["The train station", "The airport", "The bus stop", "The hotel"],
        answer: "The train station"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Das Hotel",
        answer: "The hotel",
        hint: "Where you stay on a trip"
      },
      {
        type: "multiple_choice",
        question: 'How do you say "Where is the toilet?" in German?',
        options: ["Wo ist die Toilette?", "Wie heißen Sie?", "Was kostet das?", "Ich verstehe nicht."],
        answer: "Wo ist die Toilette?"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "The ticket",
        answer: "Die Fahrkarte",
        hint: "Feminine noun - needed for trains"
      },
      {
        type: "multiple_choice",
        question: 'What does "links" mean?',
        options: ["Left", "Right", "Straight", "Back"],
        answer: "Left"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Rechts",
        answer: "Right",
        hint: "A direction"
      },
      {
        type: "multiple_choice",
        question: 'What does "Wie viel kostet das?" mean?',
        options: ["How much does it cost?", "Where is this?", "What time is it?", "Can you help me?"],
        answer: "How much does it cost?"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "The passport",
        answer: "Der Reisepass",
        hint: "Masculine noun - needed for travel abroad"
      }
    ]
  },
  {
    id: 6,
    title: "Phrases",
    subtitle: "Everyday Conversation",
    icon: "💬",
    color: "#FF4B4B",
    xpReward: 20,
    exercises: [
      {
        type: "multiple_choice",
        question: 'What does "Wie geht es Ihnen?" mean?',
        options: ["How are you? (formal)", "Where are you going?", "What is your name?", "How old are you?"],
        answer: "How are you? (formal)"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Ich verstehe nicht.",
        answer: "I don't understand.",
        hint: "Useful when learning!"
      },
      {
        type: "multiple_choice",
        question: 'How do you say "My name is..." in German?',
        options: ["Ich heiße...", "Ich bin...", "Mein Name ist...", "Both A and C are correct"],
        answer: "Both A and C are correct"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "Can you speak more slowly?",
        answer: "Können Sie langsamer sprechen?",
        hint: "Polite request"
      },
      {
        type: "multiple_choice",
        question: 'What does "Es tut mir leid" mean?',
        options: ["I am sorry", "Thank you very much", "You are welcome", "Excuse me"],
        answer: "I am sorry"
      },
      {
        type: "translate",
        direction: "de-en",
        question: "Entschuldigung!",
        answer: "Excuse me! / Sorry!",
        hint: "Used to get attention or apologize"
      },
      {
        type: "multiple_choice",
        question: 'What does "Sprechen Sie Englisch?" mean?',
        options: ["Do you speak English?", "Do you speak German?", "Can you help me?", "Where are you from?"],
        answer: "Do you speak English?"
      },
      {
        type: "translate",
        direction: "en-de",
        question: "I am from England.",
        answer: "Ich komme aus England.",
        hint: "Use 'kommen aus' for origin"
      }
    ]
  }
];

const ACHIEVEMENTS = [
  { id: "first_lesson", title: "First Steps", desc: "Complete your first lesson", icon: "🌱", condition: (s) => s.completedLessons.length >= 1 },
  { id: "three_lessons", title: "On a Roll", desc: "Complete 3 lessons", icon: "🔥", condition: (s) => s.completedLessons.length >= 3 },
  { id: "all_lessons", title: "Graduate", desc: "Complete all lessons", icon: "🎓", condition: (s) => s.completedLessons.length >= LESSONS.length },
  { id: "hundred_xp", title: "Century", desc: "Earn 100 XP", icon: "💯", condition: (s) => s.xp >= 100 },
  { id: "perfect_score", title: "Perfectionist", desc: "Complete a lesson without any mistakes", icon: "⭐", condition: (s) => s.perfectLessons >= 1 },
  { id: "streak_3", title: "Habit Forming", desc: "Reach a 3-day streak", icon: "📅", condition: (s) => s.streak >= 3 },
];
