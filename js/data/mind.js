window.DATA = window.DATA || {};
DATA.mind = {
  title: "Mind & Growth",
  icon: "🧠",
  intro: "Intelligence is not fixed — it's trained. Evidence-based methods to learn faster, remember more, react quicker, and stay motivated.",
  topics: [
    { id: "learn", title: "How to Learn Anything Faster", icon: "🚀", color: "violet", points: [
      ["Active recall", "Close the book and try to retrieve the information from memory. Testing yourself is far more effective than re-reading. Every retrieval strengthens the memory trace."],
      ["Spaced repetition", "Review material at increasing intervals (1 day, 3 days, 1 week, 2 weeks, 1 month). This beats the 'forgetting curve' discovered by Hermann Ebbinghaus. Use the Flashcards here — they schedule reviews for you."],
      ["The Feynman Technique", "1) Pick a concept. 2) Explain it as if teaching a 12-year-old. 3) Find gaps where you get stuck and go back to the source. 4) Simplify and use analogies. If you can't explain it simply, you don't understand it well enough."],
      ["Interleaving", "Mix different types of problems in one session (e.g. series circuits, then integrals, then vocabulary) instead of doing 30 of the same kind. It feels harder but builds deeper understanding."],
      ["Elaboration", "Ask 'why?' and 'how?' and connect new ideas to what you already know. Example: link capacitors to water tanks, current to water flow."],
      ["Dual coding", "Combine words with visuals: draw circuits, graphs, mind maps. Two memory channels are stronger than one."],
      ["Learn by doing", "Solve problems before you feel 'ready'. Build real circuits, write proofs, speak English aloud. Struggle is where learning happens (desirable difficulty)."],
      ["Teach others", "The 'protégé effect': explaining to others forces you to organise your knowledge. Start a study group or a blog."]
    ]},
    { id: "memory", title: "Build a Powerful Memory", icon: "💎", color: "teal", points: [
      ["Method of loci (memory palace)", "Imagine a familiar place (your home). Place vivid images of things to remember along a route. Walk through it mentally to recall. Used by memory champions to memorise thousands of digits."],
      ["Chunking", "Group information into meaningful blocks. 149217761945 is hard; 1492-1776-1945 (three historical years) is easy. Experts see patterns as chunks."],
      ["Mnemonics", "Resistor colors: 'Black Brown Red Orange Yellow Green Blue Violet Grey White' → 'Big Boys Race Our Young Girls But Violet Generally Wins'. SOH-CAH-TOA for trigonometry."],
      ["Vivid & emotional images", "The brain remembers the strange, funny, and emotional. Make mental images exaggerated, colourful and absurd."],
      ["Sleep consolidates memory", "During deep sleep and REM sleep, the brain replays and stores what you learned. Studying then sleeping beats all-nighters. Aim for 7–9 hours."],
      ["Write by hand", "Handwriting notes engages deeper processing than typing — summarise in your own words."],
      ["Review before sleep and after waking", "A quick 10-minute review at night and again in the morning dramatically improves retention."],
      ["Stay hydrated & move", "Even mild dehydration reduces concentration. Exercise increases BDNF, a protein that helps grow new brain connections."]
    ]},
    { id: "smart", title: "How to Become Smarter", icon: "💡", color: "amber", points: [
      ["Growth mindset", "Research by Carol Dweck shows people who believe abilities can be developed learn more. Replace 'I'm not good at maths' with 'I'm not good at maths yet.'"],
      ["Read every day", "Reading widely — science, history, biographies, fiction — builds vocabulary, knowledge and empathy. 20 pages a day ≈ 25 books a year."],
      ["Think from first principles", "Break problems down to fundamental truths and reason up from there, instead of reasoning by analogy. This is how physicists approach problems."],
      ["Learn mental models", "Key models: inversion (think backwards: how could I fail?), second-order thinking (and then what?), Pareto principle (80/20), Occam's razor (simplest explanation), opportunity cost."],
      ["Solve hard problems", "Do puzzles, chess, olympiad problems, programming challenges. Struggling at the edge of your ability is what grows skill (deliberate practice — Anders Ericsson)."],
      ["Learn a new skill regularly", "Learning languages, music or coding creates new neural connections and improves cognitive flexibility."],
      ["Ask better questions", "Curious people ask 'why does this work?', 'what if?', 'how could this be different?'. Keep a question journal."],
      ["Surround yourself with smart people", "You become the average of the people you spend time with. Join forums, clubs, and online communities in your field."],
      ["Reflect & journal", "Writing down what you learned each day forces reflection and consolidates knowledge."]
    ]},
    { id: "reflex", title: "Sharpen Your Reflexes & Focus", icon: "⚡", color: "rose", points: [
      ["Train reaction time", "Use the Reaction Test in the Brain Gym. Regular practice (and sports like table tennis, boxing, or video games requiring fast decisions) can improve reaction speed."],
      ["Sleep is the #1 reflex booster", "Sleep deprivation slows reaction time as much as alcohol intoxication. 7–9 hours is non-negotiable for peak speed."],
      ["Physical exercise", "Cardio improves blood flow to the brain. Coordination sports (football, martial arts, juggling) train hand-eye coordination."],
      ["Mental arithmetic", "Practise calculating quickly in your head — it trains working memory and processing speed. Try the Speed Math game."],
      ["Meditation", "10 minutes of mindfulness daily strengthens attention control and reduces mind-wandering. Focus on breath; when distracted, gently return."],
      ["Reduce distractions", "Notifications fragment attention. Put your phone in another room while studying — even a silent phone on the desk reduces cognitive capacity."],
      ["Nutrition", "Omega-3 (fish, nuts), eggs, berries, dark chocolate, green vegetables, and water support brain function. Avoid heavy sugar crashes."]
    ]},
    { id: "habits", title: "Build Good Habits", icon: "🌱", color: "green", points: [
      ["Start tiny", "Make the habit so small it's impossible to fail: read 1 page, do 1 push-up, learn 1 word. Consistency beats intensity."],
      ["Habit stacking", "Attach a new habit to an existing one: 'After I make coffee, I will review 5 flashcards.'"],
      ["Make it obvious", "Leave your book on your pillow, your notebook on your desk. Environment design beats willpower."],
      ["Make it satisfying", "Track your streak (use the Habit Tracker here). Never break the chain — and if you miss once, never miss twice."],
      ["Identity-based habits", "Don't say 'I want to study'. Say 'I am a person who learns every day.' Every action is a vote for the person you want to become."],
      ["The 1% rule", "Improving 1% each day makes you about 37 times better after a year (1.01³⁶⁵ ≈ 37.8). Small gains compound."],
      ["Morning routine", "Wake at a consistent time, drink water, move your body, plan your top 3 tasks before touching your phone."],
      ["Remove bad habits", "Make them invisible, difficult, and unattractive: log out of social media, uninstall distracting apps, add friction."]
    ]},
    { id: "productivity", title: "Be More Productive", icon: "⏱", color: "blue", points: [
      ["Pomodoro technique", "Work 25 minutes with total focus, then rest 5. After 4 rounds, take a 15–30 minute break. Use the timer in the Brain Gym."],
      ["Deep work", "Schedule 1–4 hour blocks of distraction-free concentration on hard tasks. That's where real progress happens."],
      ["Eisenhower matrix", "Sort tasks: Urgent+Important (do now), Important not urgent (schedule — this is where growth lives), Urgent not important (delegate), Neither (delete)."],
      ["Eat the frog", "Do your hardest, most important task first thing in the morning when willpower is highest."],
      ["Time blocking", "Plan your day in blocks on a calendar. What gets scheduled gets done."],
      ["The 2-minute rule", "If something takes less than 2 minutes, do it now."],
      ["Parkinson's law", "Work expands to fill the time available. Set tight but realistic deadlines."],
      ["Single-tasking", "Multitasking is a myth — task-switching can cost up to 40% of productive time. Do one thing at a time."],
      ["Weekly review", "Every Sunday: review what you learned, what worked, what didn't, and plan next week's priorities."]
    ]},
    { id: "motivation", title: "Stay Motivated", icon: "🔥", color: "orange", points: [
      ["Know your WHY", "Write down why you want to learn: to build things, to understand the universe, to help your family, to be free. Read it when motivation drops."],
      ["Action creates motivation", "Motivation often comes after starting, not before. Commit to just 5 minutes — momentum will carry you."],
      ["Set SMART goals", "Specific, Measurable, Achievable, Relevant, Time-bound. 'Master three-phase power calculations by the end of the month.'"],
      ["Celebrate small wins", "Each solved problem, each new word, each streak day releases dopamine and reinforces the behaviour."],
      ["Learn from the greats", "Faraday was a poor bookbinder's apprentice. Ramanujan was self-taught. Tesla arrived in America with almost nothing. Read their biographies in the Hall of Fame."],
      ["Embrace failure", "Edison reportedly said he found thousands of ways that don't work. Every error is data."],
      ["Discipline over motivation", "Motivation is a feeling and comes and goes; discipline and systems keep you going on hard days."],
      ["Visualise progress", "Look at how far you've come, not just how far you have to go. Check your stats on the dashboard."]
    ]},
    { id: "health", title: "Brain Health Foundations", icon: "❤", color: "pink", points: [
      ["Sleep 7–9 hours", "Sleep clears toxins from the brain (glymphatic system) and stores memories. Keep a consistent schedule; avoid screens 1 hour before bed."],
      ["Exercise 30 min/day", "Walking, running, cycling, or weights. Exercise is one of the most powerful things you can do for brain health and mood."],
      ["Eat brain food", "Fish, eggs, nuts, seeds, olive oil, berries, leafy greens, whole grains. Limit ultra-processed food and sugar."],
      ["Sunlight & nature", "Morning sunlight regulates your circadian rhythm. Time in nature reduces stress and restores attention."],
      ["Social connection", "Strong relationships protect the brain and are one of the best predictors of long-term happiness."],
      ["Manage stress", "Chronic stress (cortisol) damages the hippocampus — the memory centre. Use breathing (4-7-8), exercise, and breaks."],
      ["Limit alcohol & avoid smoking", "Both impair memory, sleep and cognitive performance."]
    ]}
  ],
  tips: [
    "Explain today's concept out loud as if teaching a child — the Feynman Technique.",
    "Review your flashcards before sleep; your brain will consolidate them overnight.",
    "Do the hardest task first. Eat the frog!",
    "Put your phone in another room for your next study session.",
    "Learn one new word today and use it in three sentences.",
    "Take a 10-minute walk — exercise boosts BDNF, fertiliser for brain cells.",
    "Solve one problem slightly above your level. Struggle = growth.",
    "Drink a glass of water now. Dehydration lowers concentration.",
    "Write down 3 things you learned today.",
    "Use the Pomodoro timer: 25 minutes of pure focus.",
    "Connect a new idea to something you already know.",
    "Read 10 pages of a book about a scientist you admire.",
    "Don't break the chain: keep your streak alive today.",
    "Replace 'I can't' with 'I can't yet'.",
    "Mix subjects in one session — interleaving beats blocking.",
    "Draw a diagram of what you're learning. Visuals double memory.",
    "Meditate 5 minutes: count your breaths to 10, then start again.",
    "Ask 'why?' five times about a formula to reach its roots.",
    "Sleep 8 hours tonight — memory is built while you sleep.",
    "Improve 1% today. After a year, that's 37× better."
  ],
  quotes: [
    ["The important thing is not to stop questioning.", "Albert Einstein"],
    ["What I cannot create, I do not understand.", "Richard Feynman"],
    ["An investment in knowledge pays the best interest.", "Benjamin Franklin"],
    ["Nothing in life is to be feared, it is only to be understood.", "Marie Curie"],
    ["Live as if you were to die tomorrow. Learn as if you were to live forever.", "Mahatma Gandhi"],
    ["The more I learn, the more I realize how much I don't know.", "Albert Einstein"],
    ["Genius is one percent inspiration and ninety-nine percent perspiration.", "Thomas Edison"],
    ["Pure mathematics is, in its way, the poetry of logical ideas.", "Albert Einstein"],
    ["The only way to learn mathematics is to do mathematics.", "Paul Halmos"],
    ["Somewhere, something incredible is waiting to be known.", "Carl Sagan"],
    ["Education is not the filling of a pail, but the lighting of a fire.", "attributed to W. B. Yeats"],
    ["It always seems impossible until it's done.", "Nelson Mandela"],
    ["We are what we repeatedly do. Excellence, then, is not an act but a habit.", "Will Durant"],
    ["The limits of my language mean the limits of my world.", "Ludwig Wittgenstein"],
    ["If I have seen further, it is by standing on the shoulders of giants.", "Isaac Newton"]
  ]
};
