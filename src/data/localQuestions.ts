import type { Difficulty } from "@/types/quiz";

/** [question, correct answer, incorrect answer ×3] */
export type LocalEntry = [question: string, correct: string, wrong1: string, wrong2: string, wrong3: string];

/**
 * "My Questions": the app's own question bank, keyed by Open Trivia DB
 * category ID so it lines up with the live categories. It is also the backup
 * when Open Trivia DB can't be reached.
 */
export const LOCAL_QUESTION_BANK: Record<number, Record<Difficulty, LocalEntry[]>> = {
  // General Knowledge
  9: {
    easy: [
      ["How many days are in a leap year?", "366", "365", "364", "367"],
      ["What color do you get by mixing blue and yellow?", "Green", "Purple", "Orange", "Brown"],
      ["How many legs does a spider have?", "8", "6", "10", "12"],
      ["Which is the largest planet in our Solar System?", "Jupiter", "Saturn", "Earth", "Neptune"],
      ["What is the capital of France?", "Paris", "Lyon", "Marseille", "Nice"],
      ["How many minutes are in an hour?", "60", "100", "30", "90"],
      ["At what temperature does water freeze, in degrees Celsius?", "0 °C", "32 °C", "100 °C", "-10 °C"],
      ["Which animal is often called the \"King of the Jungle\"?", "Lion", "Tiger", "Elephant", "Gorilla"],
      ["How many sides does a hexagon have?", "6", "5", "7", "8"],
      ["What is the opposite direction of north?", "South", "East", "West", "North-east"],
      ["Which fruit is the main ingredient of guacamole?", "Avocado", "Lime", "Tomato", "Mango"],
      ["What sweet food do bees make?", "Honey", "Maple syrup", "Jam", "Caramel"],
      ["How many continents are there on Earth?", "7", "5", "6", "8"],
      ["What is the largest ocean on Earth?", "Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"],
      ["In which country are the Pyramids of Giza?", "Egypt", "Mexico", "Peru", "Morocco"],
    ],
    medium: [
      ["Who painted the Mona Lisa?", "Leonardo da Vinci", "Michelangelo", "Raphael", "Vincent van Gogh"],
      ["What is the hardest natural substance on Earth?", "Diamond", "Quartz", "Granite", "Iron"],
      ["What is the currency of Japan?", "Yen", "Won", "Yuan", "Ringgit"],
      ["Which planet is known as the Red Planet?", "Mars", "Venus", "Mercury", "Jupiter"],
      ["How many players does a soccer team have on the field?", "11", "9", "10", "12"],
      ["What is the chemical symbol for gold?", "Au", "Ag", "Gd", "Go"],
      ["Who wrote \"Romeo and Juliet\"?", "William Shakespeare", "Charles Dickens", "Jane Austen", "Mark Twain"],
      ["In which year did World War II end?", "1945", "1939", "1944", "1950"],
      ["Which language has the most native speakers?", "Mandarin Chinese", "English", "Spanish", "Hindi"],
      ["What is the tallest mountain on Earth above sea level?", "Mount Everest", "K2", "Kangchenjunga", "Mont Blanc"],
      ["How many strings does a standard guitar have?", "6", "4", "5", "7"],
      ["What is the main ingredient of hummus?", "Chickpeas", "Lentils", "Black beans", "Green peas"],
      ["Which organ pumps blood around the human body?", "Heart", "Liver", "Lungs", "Kidneys"],
      ["What is the largest country in the world by area?", "Russia", "Canada", "China", "United States"],
      ["Which scientist developed the theory of relativity?", "Albert Einstein", "Isaac Newton", "Nikola Tesla", "Galileo Galilei"],
    ],
    hard: [
      ["What is the smallest country in the world by area?", "Vatican City", "Monaco", "San Marino", "Liechtenstein"],
      ["In which year did the Berlin Wall fall?", "1989", "1987", "1991", "1985"],
      ["What is the capital of Australia?", "Canberra", "Sydney", "Melbourne", "Perth"],
      ["Which element has the atomic number 1?", "Hydrogen", "Helium", "Oxygen", "Carbon"],
      ["How many bones are in the adult human body?", "206", "196", "212", "230"],
      ["Who was the first woman to win a Nobel Prize?", "Marie Curie", "Rosalind Franklin", "Ada Lovelace", "Dorothy Hodgkin"],
      ["What is the longest river in South America?", "Amazon", "Paraná", "Orinoco", "São Francisco"],
      ["Including polar deserts, what is the largest desert in the world?", "Antarctic Desert", "Sahara Desert", "Arctic Desert", "Gobi Desert"],
      ["How many hearts does an octopus have?", "3", "1", "2", "4"],
      ["Which painter famously cut off part of his own ear?", "Vincent van Gogh", "Claude Monet", "Pablo Picasso", "Salvador Dalí"],
      ["What is the most abundant gas in Earth's atmosphere?", "Nitrogen", "Oxygen", "Carbon dioxide", "Argon"],
      ["Which country gave the Statue of Liberty to the United States?", "France", "United Kingdom", "Spain", "Italy"],
      ["What is the official language of Brazil?", "Portuguese", "Spanish", "French", "Italian"],
      ["Who composed \"The Four Seasons\"?", "Antonio Vivaldi", "Johann Sebastian Bach", "Wolfgang Amadeus Mozart", "Ludwig van Beethoven"],
      ["What is the capital of Canada?", "Ottawa", "Toronto", "Vancouver", "Montreal"],
    ],
  },

  // Science: Computers
  18: {
    easy: [
      ["What does \"CPU\" stand for?", "Central Processing Unit", "Central Program Utility", "Computer Personal Unit", "Core Processing Utility"],
      ["Which company makes the iPhone?", "Apple", "Samsung", "Google", "Microsoft"],
      ["What does \"WWW\" stand for?", "World Wide Web", "World Web Wide", "Wide World Web", "Web World Wide"],
      ["What does \"USB\" stand for?", "Universal Serial Bus", "Universal System Bus", "Unified Serial Bridge", "United Storage Bus"],
      ["Which of these is a web browser?", "Firefox", "Excel", "Photoshop", "Spotify"],
      ["How many bits are in a byte?", "8", "4", "16", "10"],
      ["What does \"RAM\" stand for?", "Random Access Memory", "Read Access Memory", "Rapid Action Memory", "Run Anywhere Memory"],
      ["Which company created the Windows operating system?", "Microsoft", "Apple", "IBM", "Google"],
      ["What is the name of Google's mobile operating system?", "Android", "iOS", "Windows Phone", "Symbian"],
      ["What does \"PC\" stand for?", "Personal Computer", "Program Computer", "Private Computer", "Processing Computer"],
      ["Which device is used to point and click on a computer screen?", "Mouse", "Keyboard", "Monitor", "Printer"],
      ["What does \"HTML\" stand for?", "HyperText Markup Language", "High Tech Modern Language", "HyperText Machine Language", "Home Tool Markup Language"],
      ["Which symbol appears in every email address?", "@", "#", "&", "%"],
      ["What is the binary number 10 in decimal?", "2", "10", "1", "4"],
      ["Who co-founded Microsoft with Paul Allen?", "Bill Gates", "Steve Jobs", "Steve Wozniak", "Larry Page"],
    ],
    medium: [
      ["What does \"HTTP\" stand for?", "HyperText Transfer Protocol", "HyperText Transmission Program", "High Transfer Text Protocol", "HyperLink Transfer Protocol"],
      ["Which language is mainly used to style web pages?", "CSS", "Python", "SQL", "C++"],
      ["In which year was the first iPhone released?", "2007", "2005", "2008", "2010"],
      ["Which company originally developed the Java programming language?", "Sun Microsystems", "Microsoft", "Oracle", "IBM"],
      ["What does \"SQL\" stand for?", "Structured Query Language", "Simple Query Language", "Sequential Question Language", "Standard Quality Logic"],
      ["Using the binary convention, how many bytes are in a kilobyte?", "1024", "1000", "512", "2048"],
      ["Who is known as the inventor of the World Wide Web?", "Tim Berners-Lee", "Vint Cerf", "Alan Turing", "Bill Gates"],
      ["Which data structure works on a \"last in, first out\" basis?", "Stack", "Queue", "Tree", "Hash table"],
      ["What is the default port number for HTTPS?", "443", "80", "21", "8080"],
      ["Which company has owned GitHub since 2018?", "Microsoft", "Google", "Amazon", "Meta"],
    ],
    hard: [
      ["In which year was the C programming language first released?", "1972", "1965", "1980", "1985"],
      ["Who created the Linux kernel?", "Linus Torvalds", "Richard Stallman", "Ken Thompson", "Dennis Ritchie"],
      ["What does \"ASCII\" stand for?", "American Standard Code for Information Interchange", "Advanced System Code for International Interchange", "American Standard Computer Information Index", "Automated System for Character Input and Indexing"],
      ["Which sorting algorithm picks a \"pivot\" and averages O(n log n) time?", "Quicksort", "Bubble sort", "Insertion sort", "Selection sort"],
      ["How many bits long is an IPv6 address?", "128", "32", "64", "256"],
      ["Which British mathematician is considered a father of theoretical computer science?", "Alan Turing", "Charles Babbage", "George Boole", "Tim Berners-Lee"],
      ["Which general-purpose electronic computer was unveiled to the public in 1946?", "ENIAC", "UNIVAC", "Colossus", "EDSAC"],
      ["Which programming language was created by Guido van Rossum?", "Python", "Ruby", "Perl", "Java"],
      ["Which logic gate outputs true only when its two inputs are different?", "XOR", "AND", "NOR", "NAND"],
      ["What is the decimal number 255 in hexadecimal?", "FF", "FE", "100", "EF"],
    ],
  },

  // Geography
  22: {
    easy: [
      ["What is the capital of Italy?", "Rome", "Milan", "Venice", "Naples"],
      ["On which continent is Kenya?", "Africa", "Asia", "South America", "Europe"],
      ["What is the longest river in Africa?", "The Nile", "The Congo", "The Niger", "The Zambezi"],
      ["Which country is shaped like a boot?", "Italy", "Greece", "Spain", "Portugal"],
      ["What is the capital of the United Kingdom?", "London", "Manchester", "Edinburgh", "Birmingham"],
      ["On which continent is Brazil?", "South America", "Africa", "North America", "Europe"],
      ["What is the capital of Japan?", "Tokyo", "Osaka", "Kyoto", "Seoul"],
      ["Which ocean lies between Europe and North America?", "Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Arctic Ocean"],
      ["In which country is the Eiffel Tower?", "France", "Belgium", "Italy", "Germany"],
      ["What is the largest hot desert in the world?", "Sahara", "Gobi", "Kalahari", "Arabian Desert"],
    ],
    medium: [
      ["What is the capital of Spain?", "Madrid", "Barcelona", "Seville", "Valencia"],
      ["Which country has the most natural lakes?", "Canada", "Russia", "United States", "Finland"],
      ["In which country is Mount Kilimanjaro?", "Tanzania", "Kenya", "Uganda", "Ethiopia"],
      ["What is the capital of Turkey?", "Ankara", "Istanbul", "Izmir", "Antalya"],
      ["Which river flows through Baghdad?", "Tigris", "Euphrates", "Jordan", "Nile"],
      ["Which is the largest US state by area?", "Alaska", "Texas", "California", "Montana"],
      ["On which continent are the Andes mountains?", "South America", "Asia", "Africa", "Europe"],
      ["What is the capital of South Korea?", "Seoul", "Busan", "Pyongyang", "Incheon"],
      ["Which strait separates Spain from Morocco?", "Strait of Gibraltar", "Strait of Hormuz", "Bosporus", "Strait of Messina"],
      ["In which country is the city of Marrakesh?", "Morocco", "Algeria", "Tunisia", "Egypt"],
    ],
    hard: [
      ["What is the capital of New Zealand?", "Wellington", "Auckland", "Christchurch", "Queenstown"],
      ["What is the deepest lake in the world?", "Lake Baikal", "Lake Tanganyika", "Lake Superior", "Caspian Sea"],
      ["Which African country was formerly known as Abyssinia?", "Ethiopia", "Eritrea", "Somalia", "Sudan"],
      ["What is the capital of Kazakhstan?", "Astana", "Almaty", "Bishkek", "Tashkent"],
      ["Counting overseas territories, which country spans the most time zones?", "France", "Russia", "United States", "United Kingdom"],
    ],
  },

  // Science & Nature
  17: {
    easy: [
      ["Which gas do plants absorb from the air?", "Carbon dioxide", "Oxygen", "Nitrogen", "Helium"],
      ["What is H₂O more commonly called?", "Water", "Hydrogen peroxide", "Salt", "Ozone"],
      ["Which planet is closest to the Sun?", "Mercury", "Venus", "Mars", "Earth"],
      ["What is the largest mammal on Earth?", "Blue whale", "African elephant", "Giraffe", "Sperm whale"],
      ["Which force keeps us on the ground?", "Gravity", "Magnetism", "Friction", "Inertia"],
      ["Which part of a plant does most of its photosynthesis?", "Leaves", "Roots", "Stem", "Flowers"],
      ["What is the center of an atom called?", "Nucleus", "Electron", "Orbit", "Shell"],
      ["Which star is at the center of our Solar System?", "The Sun", "Polaris", "Sirius", "Alpha Centauri"],
      ["What does a caterpillar turn into?", "A butterfly or moth", "A beetle", "A bee", "A dragonfly"],
      ["How many planets are in our Solar System?", "8", "9", "7", "10"],
    ],
    medium: [
      ["What is the chemical symbol for sodium?", "Na", "So", "Sd", "S"],
      ["Which organelle is known as the powerhouse of the cell?", "Mitochondria", "Nucleus", "Ribosome", "Golgi apparatus"],
      ["Roughly how fast does light travel in a vacuum?", "300,000 km/s", "150,000 km/s", "30,000 km/s", "3,000,000 km/s"],
      ["Which blood type is known as the universal donor?", "O negative", "AB positive", "A positive", "B negative"],
      ["What is the pH of pure water at 25 °C?", "7", "0", "5", "14"],
    ],
    hard: [
      ["What is the most abundant element in the universe?", "Hydrogen", "Helium", "Oxygen", "Carbon"],
      ["Who formulated the three laws of motion?", "Isaac Newton", "Galileo Galilei", "Johannes Kepler", "Albert Einstein"],
      ["What is the approximate half-life of carbon-14?", "5,730 years", "1,200 years", "50,000 years", "12,500 years"],
      ["Which organelle contains chlorophyll?", "Chloroplast", "Mitochondrion", "Vacuole", "Lysosome"],
      ["What is the SI unit of electrical resistance?", "Ohm", "Volt", "Ampere", "Watt"],
    ],
  },

  // Entertainment: Film
  11: {
    easy: [
      ["Which film is about a ship that sinks after hitting an iceberg?", "Titanic", "Poseidon", "Jaws", "Waterworld"],
      ["Which school of witchcraft and wizardry does Harry Potter attend?", "Hogwarts", "Durmstrang", "Beauxbatons", "Ilvermorny"],
      ["What is the name of the cowboy toy in \"Toy Story\"?", "Woody", "Buzz", "Rex", "Slinky"],
      ["Which superhero is known as the \"Man of Steel\"?", "Superman", "Batman", "Iron Man", "Spider-Man"],
      ["In \"Finding Nemo\", what kind of fish is Nemo?", "Clownfish", "Goldfish", "Blue tang", "Pufferfish"],
    ],
    medium: [
      ["Who directed \"Jurassic Park\" (1993)?", "Steven Spielberg", "James Cameron", "George Lucas", "Ridley Scott"],
      ["Which film won the first Academy Award for Best Animated Feature?", "Shrek", "Toy Story", "Monsters, Inc.", "Finding Nemo"],
      ["In \"The Matrix\", which color pill does Neo take?", "Red", "Blue", "Green", "Yellow"],
      ["Which actor played Captain Jack Sparrow?", "Johnny Depp", "Orlando Bloom", "Brad Pitt", "Leonardo DiCaprio"],
      ["Which film features the line \"Here's looking at you, kid\"?", "Casablanca", "Gone with the Wind", "Citizen Kane", "The Maltese Falcon"],
    ],
    hard: [
      ["Which 1927 film was the first feature-length movie with synchronized dialogue?", "The Jazz Singer", "Metropolis", "The Birth of a Nation", "Wings"],
      ["Who composed the score for \"Star Wars\" (1977)?", "John Williams", "Hans Zimmer", "Ennio Morricone", "Howard Shore"],
      ["What is the name of the hotel in \"The Shining\"?", "The Overlook Hotel", "The Bates Motel", "The Grand Budapest Hotel", "The Continental"],
      ["Which film won Best Picture at the 1995 Academy Awards?", "Forrest Gump", "Pulp Fiction", "The Shawshank Redemption", "Quiz Show"],
      ["In \"Citizen Kane\", what turns out to be \"Rosebud\"?", "A sled", "A horse", "A woman", "A ship"],
    ],
  },
};
