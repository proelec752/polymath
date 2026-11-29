window.DATA = window.DATA || {};
// [title, url, description, tag]
DATA.resources = [
  { cat: "Free Textbooks & Books", icon: "📚", links: [
    ["OpenStax", "https://openstax.org/subjects", "Free, peer-reviewed university textbooks: Calculus, University Physics, Algebra, Statistics.", "Books"],
    ["The Feynman Lectures on Physics", "https://www.feynmanlectures.caltech.edu/", "The legendary physics lectures — free online from Caltech.", "Physics"],
    ["Lessons in Electric Circuits", "https://www.allaboutcircuits.com/textbook/", "Free complete textbook: DC, AC, semiconductors, digital, reference.", "Electrical"],
    ["LibreTexts", "https://libretexts.org/", "Huge open library of math, physics and engineering textbooks.", "Books"],
    ["Project Gutenberg", "https://www.gutenberg.org/", "70,000+ free classic e-books — Euclid's Elements, Newton, Darwin, literature.", "Books"],
    ["Open Library", "https://openlibrary.org/", "Borrow millions of books for free (Internet Archive).", "Books"],
    ["Internet Archive – Texts", "https://archive.org/details/texts", "Millions of digitised books and documents.", "Books"],
    ["Active Calculus", "https://activecalculus.org/", "Free, active-learning calculus textbook.", "Math"],
    ["Linear Algebra Done Right (free)", "https://linear.axler.net/", "Sheldon Axler's renowned textbook, free PDF.", "Math"],
    ["Book of Proof", "https://richardhammack.github.io/BookOfProof/", "Learn how to write mathematical proofs — free.", "Math"],
    ["Electrical Engineering – Wikibooks", "https://en.wikibooks.org/wiki/Subject:Electrical_engineering", "Open wiki books on circuits, electronics and power.", "Electrical"]
  ]},
  { cat: "Online Courses", icon: "🎓", links: [
    ["MIT OpenCourseWare", "https://ocw.mit.edu/", "Full MIT courses free: 6.002 Circuits, 8.01 Physics, 18.01 Calculus, 18.06 Linear Algebra.", "Courses"],
    ["Khan Academy", "https://www.khanacademy.org/", "Free lessons from arithmetic to multivariable calculus, physics, and electrical engineering.", "Courses"],
    ["Coursera (audit free)", "https://www.coursera.org/", "University courses — most can be audited for free.", "Courses"],
    ["edX", "https://www.edx.org/", "Harvard, MIT and more — free audit tracks.", "Courses"],
    ["NPTEL", "https://nptel.ac.in/", "Thousands of free engineering courses from the Indian Institutes of Technology.", "Electrical"],
    ["Brilliant", "https://brilliant.org/", "Interactive problem-solving for math, science and CS.", "Courses"],
    ["France Université Numérique (FUN)", "https://www.fun-mooc.fr/", "Free French MOOCs including électrotechnique and physics.", "Courses"],
    ["Stanford Online", "https://online.stanford.edu/free-courses", "Free courses from Stanford University.", "Courses"]
  ]},
  { cat: "YouTube Channels", icon: "▶", links: [
    ["3Blue1Brown", "https://www.youtube.com/@3blue1brown", "Beautiful visual explanations of math: calculus, linear algebra, neural networks.", "Math"],
    ["Numberphile", "https://www.youtube.com/@numberphile", "Fascinating stories about numbers.", "Math"],
    ["Veritasium", "https://www.youtube.com/@veritasium", "Science and engineering explained with experiments.", "Physics"],
    ["MinutePhysics", "https://www.youtube.com/@MinutePhysics", "Physics concepts in a few minutes.", "Physics"],
    ["PBS Space Time", "https://www.youtube.com/@pbsspacetime", "Deep dives into relativity, quantum and cosmology.", "Physics"],
    ["ElectroBOOM", "https://www.youtube.com/@ElectroBOOM", "Hilarious and educational electrical engineering (don't try at home!).", "Electrical"],
    ["The Engineering Mindset", "https://www.youtube.com/@EngineeringMindset", "Animated explanations of electrical systems, motors and HVAC.", "Electrical"],
    ["EEVblog", "https://www.youtube.com/@EEVblog", "Electronics design, teardowns and tutorials.", "Electrical"],
    ["GreatScott!", "https://www.youtube.com/@greatscottlab", "DIY electronics projects explained clearly.", "Electrical"],
    ["Professor Leonard", "https://www.youtube.com/@ProfessorLeonard", "Full-length calculus and statistics lectures.", "Math"],
    ["The Organic Chemistry Tutor", "https://www.youtube.com/@TheOrganicChemistryTutor", "Thousands of solved problems in math, physics and circuits.", "Courses"],
    ["BBC Learning English", "https://www.youtube.com/@bbclearningenglish", "Vocabulary, grammar and pronunciation.", "English"],
    ["English with Lucy", "https://www.youtube.com/@EnglishwithLucy", "Vocabulary, pronunciation and fluency.", "English"]
  ]},
  { cat: "Tools & Calculators", icon: "🛠", links: [
    ["Wolfram|Alpha", "https://www.wolframalpha.com/", "Computational engine: solve equations, integrals, circuit problems.", "Math"],
    ["Desmos", "https://www.desmos.com/calculator", "Beautiful free graphing calculator.", "Math"],
    ["GeoGebra", "https://www.geogebra.org/", "Interactive geometry, algebra and calculus.", "Math"],
    ["Falstad Circuit Simulator", "https://www.falstad.com/circuit/", "Simulate circuits in your browser and watch current flow.", "Electrical"],
    ["CircuitJS / Tinkercad Circuits", "https://www.tinkercad.com/circuits", "Build and simulate Arduino and electronics circuits.", "Electrical"],
    ["LTspice", "https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html", "Professional free SPICE circuit simulator.", "Electrical"],
    ["KiCad", "https://www.kicad.org/", "Free professional PCB design software.", "Electrical"],
    ["PhET Simulations", "https://phet.colorado.edu/", "Interactive physics & math simulations from the University of Colorado.", "Physics"],
    ["Overleaf", "https://www.overleaf.com/", "Write LaTeX documents and formulas online.", "Math"],
    ["Anki", "https://apps.ankiweb.net/", "Spaced-repetition flashcard app used by medical students and polyglots.", "Learning"]
  ]},
  { cat: "Reference & Encyclopedias", icon: "🔎", links: [
    ["Wikipedia – Mathematics Portal", "https://en.wikipedia.org/wiki/Portal:Mathematics", "Gateway to all of mathematics.", "Math"],
    ["Wikipedia – Physics Portal", "https://en.wikipedia.org/wiki/Portal:Physics", "Gateway to all of physics.", "Physics"],
    ["Wikipedia – Electrical Engineering", "https://en.wikipedia.org/wiki/Electrical_engineering", "Overview and links to every EE topic.", "Electrical"],
    ["Wolfram MathWorld", "https://mathworld.wolfram.com/", "The web's most extensive mathematics resource.", "Math"],
    ["HyperPhysics", "http://hyperphysics.phy-astr.gsu.edu/hbase/index.html", "Concept maps of all of physics with formulas.", "Physics"],
    ["MacTutor History of Mathematics", "https://mathshistory.st-andrews.ac.uk/", "Biographies of 3,000+ mathematicians.", "Math"],
    ["NIST Physical Constants", "https://physics.nist.gov/cuu/Constants/", "Official values of fundamental constants.", "Physics"],
    ["Electropedia (IEC 60050)", "https://www.electropedia.org/", "Official international electrotechnical vocabulary — EN, FR and more.", "Electrical"],
    ["Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/", "Philosophy of science, logic and mathematics.", "Learning"],
    ["Nobel Prize – All Laureates", "https://www.nobelprize.org/prizes/lists/all-nobel-prizes-in-physics/", "Every Nobel Prize in Physics and the discovery behind it.", "Physics"]
  ]},
  { cat: "Electrical Engineering Specialised", icon: "⚡", links: [
    ["All About Circuits", "https://www.allaboutcircuits.com/", "Articles, textbook, worksheets and calculators.", "Electrical"],
    ["Electronics Tutorials", "https://www.electronics-tutorials.ws/", "Clear tutorials on every component and circuit.", "Electrical"],
    ["Electrical4U", "https://www.electrical4u.com/", "Power systems, machines, transformers and protection.", "Electrical"],
    ["Schneider Electric – Electrical Installation Guide", "https://www.electrical-installation.org/", "Professional wiki for LV/MV installation design (EN/FR).", "Electrical"],
    ["IEEE Spectrum", "https://spectrum.ieee.org/", "News and articles from the world's largest engineering organisation.", "Electrical"],
    ["Electronics StackExchange", "https://electronics.stackexchange.com/", "Ask questions to expert engineers.", "Electrical"],
    ["SparkFun Learn", "https://learn.sparkfun.com/tutorials", "Beginner-friendly electronics tutorials.", "Electrical"],
    ["Arduino Docs", "https://docs.arduino.cc/", "Start building programmable electronics.", "Electrical"],
    ["IEC – International Electrotechnical Commission", "https://www.iec.ch/", "The body that writes the world's electrical standards.", "Electrical"]
  ]},
  { cat: "English Learning", icon: "🗣", links: [
    ["Cambridge Dictionary", "https://dictionary.cambridge.org/", "Definitions, pronunciation, EN–FR translation.", "English"],
    ["Merriam-Webster Word of the Day", "https://www.merriam-webster.com/word-of-the-day", "A new word every day.", "English"],
    ["Vocabulary.com", "https://www.vocabulary.com/", "Adaptive vocabulary learning game.", "English"],
    ["BBC Learning English", "https://www.bbc.co.uk/learningenglish", "Free courses for all levels.", "English"],
    ["British Council LearnEnglish", "https://learnenglish.britishcouncil.org/", "Grammar, vocabulary, listening and reading.", "English"],
    ["Thesaurus.com", "https://www.thesaurus.com/", "Find synonyms and antonyms.", "English"],
    ["Etymonline", "https://www.etymonline.com/", "The origin of English words — makes them unforgettable.", "English"],
    ["WordReference", "https://www.wordreference.com/enfr/", "Best EN⇄FR dictionary with forums.", "English"],
    ["Linguee", "https://www.linguee.com/english-french", "See translations in real technical contexts.", "English"],
    ["TED Talks", "https://www.ted.com/talks", "Listen to brilliant speakers with transcripts.", "English"]
  ]},
  { cat: "Research, Papers & Problems", icon: "🧪", links: [
    ["arXiv", "https://arxiv.org/", "Free preprints in physics, math, EE and CS — the frontier of research.", "Research"],
    ["Google Scholar", "https://scholar.google.com/", "Search academic papers.", "Research"],
    ["Project Euler", "https://projecteuler.net/", "Mathematical programming challenges.", "Math"],
    ["Art of Problem Solving", "https://artofproblemsolving.com/", "Olympiad math community and problems.", "Math"],
    ["Physics StackExchange", "https://physics.stackexchange.com/", "Q&A with physicists.", "Physics"],
    ["Math StackExchange", "https://math.stackexchange.com/", "Q&A for any math question.", "Math"],
    ["Quanta Magazine", "https://www.quantamagazine.org/", "Beautifully written news on math and physics breakthroughs.", "Research"],
    ["NASA Science", "https://science.nasa.gov/", "Space science and missions.", "Physics"]
  ]},
  { cat: "Learning How to Learn", icon: "🧠", links: [
    ["Learning How to Learn (Coursera)", "https://www.coursera.org/learn/learning-how-to-learn", "The world's most popular online course, by Barbara Oakley.", "Learning"],
    ["Farnam Street – Mental Models", "https://fs.blog/mental-models/", "Library of thinking tools.", "Learning"],
    ["The Learning Scientists", "https://www.learningscientists.org/", "Evidence-based study strategies with free downloads.", "Learning"],
    ["Huberman Lab", "https://www.hubermanlab.com/", "Neuroscience of focus, sleep, learning and motivation.", "Learning"],
    ["Lichess Puzzles", "https://lichess.org/training", "Free chess puzzles to sharpen your thinking.", "Learning"],
    ["Human Benchmark", "https://humanbenchmark.com/", "Test reaction time, memory and more.", "Learning"]
  ]}
];
// Recommended classic books (search them in the Library)
DATA.books = [
  ["The Feynman Lectures on Physics", "Richard Feynman", "Physics"],
  ["What Is Mathematics?", "Richard Courant & Herbert Robbins", "Math"],
  ["Calculus", "Michael Spivak", "Math"],
  ["How to Solve It", "George Pólya", "Math"],
  ["Gödel, Escher, Bach", "Douglas Hofstadter", "Math"],
  ["The Elements", "Euclid", "Math"],
  ["A Brief History of Time", "Stephen Hawking", "Physics"],
  ["Surely You're Joking, Mr. Feynman!", "Richard Feynman", "Biography"],
  ["The Man Who Knew Infinity", "Robert Kanigel", "Biography"],
  ["Tesla: Inventor of the Electrical Age", "W. Bernard Carlson", "Biography"],
  ["Faraday, Maxwell, and the Electromagnetic Field", "Nancy Forbes & Basil Mahon", "Biography"],
  ["The Art of Electronics", "Paul Horowitz & Winfield Hill", "Electrical"],
  ["Fundamentals of Electric Circuits", "Charles Alexander & Matthew Sadiku", "Electrical"],
  ["Electric Machinery Fundamentals", "Stephen Chapman", "Electrical"],
  ["Practical Electronics for Inventors", "Paul Scherz & Simon Monk", "Electrical"],
  ["Make It Stick", "Peter Brown, Henry Roediger, Mark McDaniel", "Learning"],
  ["A Mind for Numbers", "Barbara Oakley", "Learning"],
  ["Atomic Habits", "James Clear", "Learning"],
  ["Deep Work", "Cal Newport", "Learning"],
  ["Peak: Secrets from the New Science of Expertise", "Anders Ericsson", "Learning"],
  ["Mindset", "Carol Dweck", "Learning"],
  ["Moonwalking with Einstein", "Joshua Foer", "Learning"],
  ["Word Power Made Easy", "Norman Lewis", "English"],
  ["The Elements of Style", "William Strunk Jr. & E. B. White", "English"]
];
