
        // Audio System
        class AudioSystem {
            constructor() {
                this.ctx = new (window.AudioContext || window.webkitAudioContext)();
                this.enabled = true;
            }

            playTone(freq, type, duration) {
                if (!this.enabled) return;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.frequency.value = freq;
                osc.type = type;
                gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
                osc.start(this.ctx.currentTime);
                osc.stop(this.ctx.currentTime + duration);
            }

            correct() {
                this.playTone(523.25, 'sine', 0.1);
                setTimeout(() => this.playTone(659.25, 'sine', 0.1), 100);
                setTimeout(() => this.playTone(783.99, 'sine', 0.2), 200);
            }

            wrong() {
                this.playTone(200, 'sawtooth', 0.3);
                setTimeout(() => this.playTone(150, 'sawtooth', 0.3), 150);
            }

            door() {
                this.playTone(300, 'square', 0.1);
                setTimeout(() => this.playTone(400, 'square', 0.1), 100);
                setTimeout(() => this.playTone(600, 'square', 0.2), 200);
            }

            win() {
                [523, 659, 783, 1046].forEach((f, i) => {
                    setTimeout(() => this.playTone(f, 'sine', 0.2), i * 150);
                });
            }

            golden() {
                [523, 659, 783, 1046, 1318].forEach((f, i) => {
                    setTimeout(() => this.playTone(f, 'sine', 0.15), i * 100);
                });
            }

            joker() {
                [440, 554, 659, 880].forEach((f, i) => {
                    setTimeout(() => this.playTone(f, 'square', 0.1), i * 80);
                });
            }

            gameOver() {
                [150, 100, 80, 60].forEach((f, i) => {
                    setTimeout(() => this.playTone(f, 'sawtooth', 0.5), i * 300);
                });
            }
        }

        // Question Database - 100+ Questions
        const questionDB = [
            // Easy (0-39)
            { q: "What is the capital of France?", a: ["Paris", "London", "Berlin", "Madrid"], c: 0, d: "easy" },
            { q: "How many continents are there on Earth?", a: ["5", "6", "7", "8"], c: 2, d: "easy" },
            { q: "What is the largest planet in our solar system?", a: ["Earth", "Mars", "Jupiter", "Saturn"], c: 2, d: "easy" },
            { q: "Who wrote 'Romeo and Juliet'?", a: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], c: 1, d: "easy" },
            { q: "What is the chemical symbol for water?", a: ["CO2", "H2O", "O2", "NaCl"], c: 1, d: "easy" },
            { q: "Which animal is known as the 'King of the Jungle'?", a: ["Tiger", "Lion", "Elephant", "Giraffe"], c: 1, d: "easy" },
            { q: "What color do you get by mixing red and blue?", a: ["Green", "Orange", "Purple", "Yellow"], c: 2, d: "easy" },
            { q: "How many days are in a leap year?", a: ["365", "366", "364", "367"], c: 1, d: "easy" },
            { q: "What is the smallest prime number?", a: ["0", "1", "2", "3"], c: 2, d: "easy" },
            { q: "Which planet is closest to the Sun?", a: ["Venus", "Earth", "Mercury", "Mars"], c: 2, d: "easy" },
            { q: "What is the main ingredient in guacamole?", a: ["Tomato", "Avocado", "Onion", "Pepper"], c: 1, d: "easy" },
            { q: "How many sides does a hexagon have?", a: ["5", "6", "7", "8"], c: 1, d: "easy" },
            { q: "What is the freezing point of water?", a: ["0°C", "100°C", "50°C", "-10°C"], c: 0, d: "easy" },
            { q: "Which ocean is the largest?", a: ["Atlantic", "Indian", "Arctic", "Pacific"], c: 3, d: "easy" },
            { q: "What is the capital of Japan?", a: ["Seoul", "Beijing", "Tokyo", "Bangkok"], c: 2, d: "easy" },
            { q: "Who painted the Mona Lisa?", a: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"], c: 1, d: "easy" },
            { q: "What is the currency of Brazil?", a: ["Peso", "Real", "Dollar", "Euro"], c: 1, d: "easy" },
            { q: "How many states does Brazil have?", a: ["26", "27", "28", "25"], c: 1, d: "easy" },
            { q: "What is the largest country in South America?", a: ["Argentina", "Brazil", "Colombia", "Peru"], c: 1, d: "easy" },
            { q: "Who was the first president of Brazil?", a: ["Dom Pedro II", "Deodoro da Fonseca", "Getúlio Vargas", "Juscelino Kubitschek"], c: 1, d: "easy" },
            { q: "What is 2 + 2 × 2?", a: ["4", "6", "8", "2"], c: 1, d: "easy" },
            { q: "What is the opposite of 'hot'?", a: ["Cold", "Warm", "Cool", "Freezing"], c: 0, d: "easy" },
            { q: "How many legs does a spider have?", a: ["6", "8", "10", "4"], c: 1, d: "easy" },
            { q: "What is the first letter of the alphabet?", a: ["A", "B", "C", "Z"], c: 0, d: "easy" },
            { q: "What color is the sky on a clear day?", a: ["Red", "Blue", "Green", "Yellow"], c: 1, d: "easy" },
            { q: "What gas do plants release during photosynthesis?", a: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], c: 0, d: "easy" },
            { q: "What is the largest mammal?", a: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"], c: 1, d: "easy" },
            { q: "What is 10 ÷ 2?", a: ["3", "4", "5", "6"], c: 2, d: "easy" },
            { q: "Which shape has three sides?", a: ["Square", "Circle", "Triangle", "Rectangle"], c: 2, d: "easy" },
            { q: "What do bees make?", a: ["Wax", "Honey", "Silk", "Milk"], c: 1, d: "easy" },
            { q: "How many fingers do humans have on one hand?", a: ["4", "5", "6", "3"], c: 1, d: "easy" },
            { q: "What is the capital of the USA?", a: ["New York", "Los Angeles", "Washington D.C.", "Chicago"], c: 2, d: "easy" },
            { q: "What is the largest organ in the human body?", a: ["Heart", "Brain", "Liver", "Skin"], c: 3, d: "easy" },
            { q: "How many wheels does a bicycle have?", a: ["1", "2", "3", "4"], c: 1, d: "easy" },
            { q: "What is the main gas in Earth's atmosphere?", a: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], c: 2, d: "easy" },
            { q: "What is the square root of 9?", a: ["2", "3", "4", "5"], c: 1, d: "easy" },
            { q: "Which season comes after winter?", a: ["Summer", "Autumn", "Spring", "Rainy"], c: 2, d: "easy" },
            { q: "How many players are in a soccer team on field?", a: ["9", "10", "11", "12"], c: 2, d: "easy" },
            { q: "What is the chemical symbol for gold?", a: ["Go", "Gd", "Au", "Ag"], c: 2, d: "easy" },
            { q: "Which bird cannot fly?", a: ["Eagle", "Penguin", "Sparrow", "Falcon"], c: 1, d: "easy" },

            // Medium (40-69)
            { q: "What is the speed of light approximately?", a: ["300,000 km/s", "150,000 km/s", "1,000,000 km/s", "50,000 km/s"], c: 0, d: "medium" },
            { q: "What is 7 x 8?", a: ["54", "56", "58", "60"], c: 1, d: "medium" },
            { q: "What is the hardest natural substance on Earth?", a: ["Gold", "Iron", "Diamond", "Platinum"], c: 2, d: "medium" },
            { q: "In which year did World War II end?", a: ["1943", "1944", "1945", "1946"], c: 2, d: "medium" },
            { q: "What is the longest river in the world?", a: ["Amazon", "Nile", "Yangtze", "Mississippi"], c: 1, d: "medium" },
            { q: "Which gas makes up about 78% of Earth's atmosphere?", a: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], c: 2, d: "medium" },
            { q: "What is the square root of 144?", a: ["10", "11", "12", "13"], c: 2, d: "medium" },
            { q: "Who was the first person to walk on the moon?", a: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "Michael Collins"], c: 1, d: "medium" },
            { q: "What is the largest desert in the world?", a: ["Sahara", "Arabian", "Antarctic", "Gobi"], c: 2, d: "medium" },
            { q: "Which vitamin is produced when skin is exposed to sunlight?", a: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E"], c: 2, d: "medium" },
            { q: "Which scientist developed the theory of evolution?", a: ["Newton", "Darwin", "Einstein", "Curie"], c: 1, d: "medium" },
            { q: "Who wrote 'Dom Casmurro'?", a: ["José de Alencar", "Machado de Assis", "Monteiro Lobato", "Jorge Amado"], c: 1, d: "medium" },
            { q: "What is the highest mountain in Brazil?", a: ["Pico da Neblina", "Pico 31 de Março", "Monte Roraima", "Pico do Paraná"], c: 0, d: "medium" },
            { q: "In which year was Brazil discovered?", a: ["1498", "1500", "1502", "1492"], c: 1, d: "medium" },
            { q: "Who led the independence of Brazil?", a: ["Tiradentes", "Dom Pedro I", "José Bonifácio", "Marquês de Pombal"], c: 1, d: "medium" },
            { q: "What is the largest Brazilian biome?", a: ["Amazon", "Cerrado", "Atlantic Forest", "Caatinga"], c: 0, d: "medium" },
            { q: "What is the official language of Angola?", a: ["English", "French", "Portuguese", "Spanish"], c: 2, d: "medium" },
            { q: "Who painted 'The Last Supper'?", a: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Caravaggio"], c: 1, d: "medium" },
            { q: "What is the chemical symbol for silver?", a: ["Si", "Ag", "Au", "Sr"], c: 1, d: "medium" },
            { q: "How many bones are in the adult human body?", a: ["206", "208", "210", "212"], c: 0, d: "medium" },
            { q: "What is the smallest country in the world?", a: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], c: 1, d: "medium" },
            { q: "Who invented the telephone?", a: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Guglielmo Marconi"], c: 1, d: "medium" },
            { q: "What is the largest island in the world?", a: ["Australia", "Greenland", "Madagascar", "Borneo"], c: 1, d: "medium" },
            { q: "In which year did the Berlin Wall fall?", a: ["1987", "1988", "1989", "1990"], c: 2, d: "medium" },
            { q: "What is the deepest ocean trench?", a: ["Puerto Rico Trench", "Mariana Trench", "Tonga Trench", "Philippine Trench"], c: 1, d: "medium" },
            { q: "Who wrote 'The Theory of Relativity'?", a: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Galileo"], c: 1, d: "medium" },
            { q: "How many chambers does the human heart have?", a: ["4", "3", "2", "5"], c: 0, d: "medium" },
            { q: "Which country has the most natural lakes?", a: ["USA", "Russia", "Canada", "Brazil"], c: 2, d: "medium" },
            { q: "What is the speed of sound in air?", a: ["343 m/s", "300 m/s", "400 m/s", "250 m/s"], c: 0, d: "medium" },
            { q: "Who discovered penicillin?", a: ["Louis Pasteur", "Alexander Fleming", "Robert Koch", "Joseph Lister"], c: 1, d: "medium" },

            // Hard (70-99)
            { q: "What is the Heisenberg Uncertainty Principle related to?", a: ["Gravity", "Quantum Mechanics", "Thermodynamics", "Relativity"], c: 1, d: "hard" },
            { q: "Which ancient wonder of the world still exists today?", a: ["Colossus of Rhodes", "Great Pyramid of Giza", "Hanging Gardens", "Lighthouse of Alexandria"], c: 1, d: "hard" },
            { q: "What is the Riemann Hypothesis related to?", a: ["Geometry", "Number Theory", "Algebra", "Calculus"], c: 1, d: "hard" },
            { q: "Who wrote 'The Divine Comedy'?", a: ["Dante Alighieri", "Petrarch", "Boccaccio", "Machiavelli"], c: 0, d: "hard" },
            { q: "What is the most abundant element in the universe?", a: ["Oxygen", "Carbon", "Hydrogen", "Helium"], c: 2, d: "hard" },
            { q: "What is Schrödinger's cat thought experiment about?", a: ["Gravity", "Quantum Superposition", "Relativity", "String Theory"], c: 1, d: "hard" },
            { q: "Which pharaoh built the Great Pyramid of Giza?", a: ["Ramses II", "Tutankhamun", "Khufu", "Akhenaten"], c: 2, d: "hard" },
            { q: "What is the Planck constant approximately?", a: ["6.63 × 10^-34", "3.14 × 10^-10", "9.81 × 10^-5", "1.38 × 10^-23"], c: 0, d: "hard" },
            { q: "Who composed 'The Four Seasons'?", a: ["Bach", "Mozart", "Vivaldi", "Beethoven"], c: 2, d: "hard" },
            { q: "What is the largest known prime number type called?", a: ["Fermat Prime", "Mersenne Prime", "Gaussian Prime", "Euclid Prime"], c: 1, d: "hard" },
            { q: "Which particle is responsible for giving other particles mass?", a: ["Photon", "Gluon", "Higgs Boson", "Neutrino"], c: 2, d: "hard" },
            { q: "What was the name of the first computer virus?", a: ["ILOVEYOU", "Creeper", "Melissa", "Stuxnet"], c: 1, d: "hard" },
            { q: "In which year did Constantinople fall to the Ottoman Empire?", a: ["1453", "1492", "1517", "1066"], c: 0, d: "hard" },
            { q: "What is Gödel's Incompleteness Theorem about?", a: ["Physics", "Mathematical Logic", "Chemistry", "Biology"], c: 1, d: "hard" },
            { q: "Who was the first emperor of Brazil?", a: ["Dom Pedro I", "Dom Pedro II", "Dom João VI", "Deodoro da Fonseca"], c: 0, d: "hard" },
            { q: "What is the unit of measurement for radioactivity?", a: ["Newton", "Pascal", "Becquerel", "Joule"], c: 2, d: "hard" },
            { q: "Who formulated the laws of planetary motion?", a: ["Newton", "Galileo", "Kepler", "Copernicus"], c: 2, d: "hard" },
            { q: "What is the liquid metal at room temperature?", a: ["Lead", "Mercury", "Aluminum", "Gallium"], c: 1, d: "hard" },
            { q: "In which year was the Republic proclaimed in Brazil?", a: ["1888", "1889", "1890", "1891"], c: 1, d: "hard" },
            { q: "What is the approximate age of the universe?", a: ["4.5 billion years", "13.8 billion years", "10 billion years", "20 billion years"], c: 1, d: "hard" },
            { q: "Who developed the polio vaccine?", a: ["Louis Pasteur", "Jonas Salk", "Albert Sabin", "Edward Jenner"], c: 1, d: "hard" },
            { q: "What is the most complex mathematical problem ever solved?", a: ["Fermat's Last Theorem", "Poincaré Conjecture", "Riemann Hypothesis", "Goldbach's Conjecture"], c: 1, d: "hard" },
            { q: "Which element has the highest melting point?", a: ["Tungsten", "Carbon", "Osmium", "Tantalum"], c: 0, d: "hard" },
            { q: "Who wrote 'Critique of Pure Reason'?", a: ["Hegel", "Kant", "Nietzsche", "Schopenhauer"], c: 1, d: "hard" },
            { q: "What is the approximate number of neurons in the human brain?", a: ["10 billion", "86 billion", "100 billion", "1 trillion"], c: 1, d: "hard" },
            { q: "Which mathematician proved the Poincaré Conjecture?", a: ["Andrew Wiles", "Grigori Perelman", "Terence Tao", "Maryam Mirzakhani"], c: 1, d: "hard" },
            { q: "What is the name of the boundary around a black hole?", a: ["Singularity", "Event Horizon", "Accretion Disk", "Photon Sphere"], c: 1, d: "hard" },
            { q: "Who discovered the structure of DNA?", a: ["Rosalind Franklin", "Watson and Crick", "Linus Pauling", "Maurice Wilkins"], c: 1, d: "hard" },
            { q: "What is the hardest known natural material?", a: ["Diamond", "Lonsdaleite", "Wurtzite Boron Nitride", "Graphene"], c: 1, d: "hard" },
            { q: "Which ancient library was considered the largest in the ancient world?", a: ["Library of Alexandria", "Library of Pergamum", "Library of Nineveh", "Library of Athens"], c: 0, d: "hard" },
            { q: "Which instrument usually has 88 keys?", a: ["Piano", "Violin", "Drum", "Flute"], c: 0, d: "easy" },
            { q: "What is the fastest land animal?", a: ["Cheetah", "Lion", "Horse", "Tiger"], c: 0, d: "easy" },
            { q: "What do plants absorb from the atmosphere?", a: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Helium"], c: 0, d: "easy" },
            { q: "Which day comes after Friday?", a: ["Saturday", "Thursday", "Sunday", "Monday"], c: 0, d: "easy" },
            { q: "How many hours are there in two days?", a: ["24", "36", "48", "72"], c: 2, d: "easy" },
            { q: "Which country is famous for inventing pizza?", a: ["Italy", "France", "Spain", "Greece"], c: 0, d: "medium" },
            { q: "What do we call an animal that eats both plants and meat?", a: ["Herbivore", "Carnivore", "Omnivore", "Insectivore"], c: 2, d: "medium" },
            { q: "Which language has the most native speakers in the world?", a: ["Mandarin Chinese", "English", "Spanish", "Hindi"], c: 0, d: "medium" },
            { q: "What is the currency of Japan?", a: ["Yen", "Won", "Yuan", "Baht"], c: 0, d: "medium" },
            { q: "Which scientist proposed the three laws of motion?", a: ["Isaac Newton", "Galileo", "Kepler", "James Clerk Maxwell"], c: 0, d: "medium" },
            { q: "What does CPU stand for?", a: ["Central Processing Unit", "Computer Primary Unit", "Central Program Utility", "Core Power Unit"], c: 0, d: "medium" },
            { q: "What is the study of earthquakes called?", a: ["Seismology", "Volcanology", "Meteorology", "Oceanography"], c: 0, d: "hard" },
            { q: "Which continent is Egypt in?", a: ["Africa", "Asia", "Europe", "Oceania"], c: 0, d: "easy" },
            { q: "Which sport uses a racket and a shuttlecock?", a: ["Badminton", "Tennis", "Baseball", "Golf"], c: 0, d: "easy" },
            { q: "How many planets are in the Solar System?", a: ["8", "7", "9", "10"], c: 0, d: "easy" },
            { q: "What is the tallest animal in the world?", a: ["Giraffe", "Elephant", "Camel", "Ostrich"], c: 0, d: "easy" },
            { q: "What is the capital of Canada?", a: ["Ottawa", "Toronto", "Vancouver", "Montreal"], c: 0, d: "medium" },
            { q: "Which chess piece moves in an L shape?", a: ["Knight", "Bishop", "Rook", "Queen"], c: 0, d: "medium" },
            { q: "What is the name of our galaxy?", a: ["Milky Way", "Andromeda", "Orion", "Sombrero"], c: 0, d: "medium" },
            { q: "Which country gifted the Statue of Liberty to the USA?", a: ["France", "United Kingdom", "Spain", "Italy"], c: 0, d: "medium" },
            { q: "Which branch of science studies stars and planets?", a: ["Astronomy", "Geology", "Biology", "Chemistry"], c: 0, d: "medium" },
            { q: "Which composer became deaf near the end of his life?", a: ["Beethoven", "Mozart", "Bach", "Chopin"], c: 0, d: "hard" }
        ];

        // Riddle Database
        const riddleDB = [
            { q: "What has teeth but doesn't bite, has a head but doesn't think?", a: ["A dog", "Garlic", "A comb", "A hammer"], c: 2, explanation: "A COMB has 'teeth' to comb hair, but doesn't bite!" },
            { q: "The more you take away, the larger it becomes. What is it?", a: ["A hole", "A debt", "A shadow", "A photo"], c: 0, explanation: "The more earth you remove from a HOLE, the larger it gets!" },
            { q: "What has a neck but no head?", a: ["A bottle", "A giraffe", "A shirt", "A guitar"], c: 0, explanation: "A BOTTLE has a 'neck' (the narrow part) but no head!" },
            { q: "It falls standing up and runs lying down?", a: ["A person", "Rain", "Wind", "A cat"], c: 1, explanation: "RAIN falls standing (vertical drops) and runs lying (horizontal rivers)!" },
            { q: "What has eyes but cannot see, has water but cannot drink?", a: ["A fish", "A potato", "A cactus", "A human"], c: 1, explanation: "A POTATO has 'eyes' (sprouts) and is washed in water, but cannot see or drink!" },
            { q: "What enters the water but doesn't get wet?", a: ["A fish", "Light", "A shadow", "The sun"], c: 1, explanation: "LIGHT enters water (refraction) but doesn't get wet!" },
            { q: "What has scales but isn't a fish, has a crown but isn't a king?", a: ["A pineapple", "A snake", "A dragon", "An eagle"], c: 0, explanation: "A PINEAPPLE has 'scales' on its skin and a 'crown' of leaves on top!" },
            { q: "What stays in the middle of the street but isn't run over?", a: ["A pedestrian", "The crosswalk", "The curb", "A traffic light"], c: 2, explanation: "The CURB stays in the middle of the street (dividing road and sidewalk) and isn't run over!" },
            { q: "What has wings but doesn't fly, has a beak but doesn't eat?", a: ["An airplane", "A penguin", "A fan", "A hat"], c: 2, explanation: "A FAN has 'wings' (blades) and a 'beak' (front guard), but doesn't fly or eat!" },
            { q: "The more you heat it, the fresher it becomes?", a: ["Ice cream", "A soft drink", "Iced tea", "Ice"], c: 3, explanation: "ICE when 'heated' (melted) becomes fresh water!" },
            { q: "I speak without a mouth and hear without ears. What am I?", a: ["A phone", "An echo", "A radio", "A ghost"], c: 1, explanation: "An ECHO speaks without a mouth and hears without ears!" },
            { q: "The more of me you remove, the bigger I get. What am I?", a: ["A hole", "Debt", "A shadow", "Darkness"], c: 0, explanation: "A HOLE gets bigger the more you remove from it!" },
            { q: "I have cities but no houses, forests but no trees, water but no fish. What am I?", a: ["A dream", "A map", "A painting", "A mirror"], c: 1, explanation: "A MAP has all these things represented but not real!" },
            { q: "What can travel around the world while staying in a corner?", a: ["A stamp", "A letter", "A postcard", "A pen"], c: 0, explanation: "A STAMP stays in the corner of an envelope but travels the world!" },
            { q: "What has hands but cannot clap?", a: ["A clock", "A statue", "A doll", "A robot"], c: 0, explanation: "A CLOCK has hands but cannot clap!" },
            { q: "What has keys but can't open locks?", a: ["A piano", "A map", "A door", "A car"], c: 0, explanation: "A PIANO has keys, but none of them open locks!" },
            { q: "What gets wetter the more it dries?", a: ["A towel", "The sun", "A sponge", "A fan"], c: 0, explanation: "A TOWEL gets wetter as it dries something else!" },
            { q: "What can you catch but never throw?", a: ["A cold", "A ball", "A fish", "A rope"], c: 0, explanation: "You can catch A COLD, but you cannot throw it!" },
            { q: "What has one eye but cannot see?", a: ["A needle", "A storm", "A potato", "A bird"], c: 0, explanation: "A NEEDLE has one eye, but it cannot see!" },
            { q: "What goes up but never comes down?", a: ["Your age", "Smoke", "A kite", "A balloon"], c: 0, explanation: "YOUR AGE always goes up and never comes down!" },
            { q: "What has many letters but no words?", a: ["A mailbox", "A book", "A newspaper", "A dictionary"], c: 0, explanation: "A MAILBOX can hold many letters but no words by itself." },
            { q: "What has legs but doesn't walk?", a: ["A table", "A dog", "A chair", "A horse"], c: 0, explanation: "A TABLE has legs but does not walk." },
            { q: "What can fill a room but takes up no space?", a: ["Light", "Air", "Sound", "Dust"], c: 0, explanation: "LIGHT fills a room without taking up space." },
            { q: "What has a ring but no finger?", a: ["A phone", "A bell", "A tree", "A cup"], c: 0, explanation: "A PHONE rings but has no finger." },
            { q: "What has a bed but never sleeps?", a: ["A river", "A cat", "A shoe", "A train"], c: 0, explanation: "A RIVER has a riverbed but never sleeps." }
        ];

        // Logic Challenges Database
        const logicDB = [
            { q: "If 5 cats catch 5 rats in 5 minutes, how many cats are needed to catch 100 rats in 100 minutes?", a: ["5 cats", "20 cats", "100 cats", "1 cat"], c: 0, explanation: "5 cats catch 5 rats in 5 minutes, so 1 cat catches 1 rat in 5 minutes. In 100 minutes, 1 cat catches 20 rats. So 5 cats catch 100 rats in 100 minutes!" },
            { q: "You have 9 identical coins, but one is fake (lighter). With a balance scale, what is the MINIMUM weighings needed to find the fake coin?", a: ["2 weighings", "3 weighings", "4 weighings", "9 weighings"], c: 0, explanation: "1st weighing: divide into 3 groups of 3. Weigh 3 vs 3. 2nd weighing: take the lighter group, weigh 1 vs 1. If balanced, the third is fake!" },
            { q: "A die is rolled 3 times. What is the probability of getting at least one 6?", a: ["1/6", "91/216", "1/2", "3/6"], c: 1, explanation: "Easier to calculate the opposite: probability of NOT getting 6 in 3 rolls = (5/6)³ = 125/216. So probability of at least one 6 = 1 - 125/216 = 91/216!" },
            { q: "A boat is in a lake. A heavy rock is thrown from the boat into the water. The water level of the lake will:", a: ["Rise", "Fall", "Stay the same", "Depend on weight"], c: 1, explanation: "When the rock is in the boat, it displaces water equal to its weight. When it sinks, it displaces water equal to its volume. Since rock is denser than water, its volume is less than the water of same weight, so the level FALLS!" },
            { q: "A clock strikes 6 times in 6 seconds. How long does it take to strike 12 times?", a: ["12 seconds", "11 seconds", "13 seconds", "6 seconds"], c: 1, explanation: "6 strikes have 5 INTERVALS between them (1-2, 2-3, 3-4, 4-5, 5-6), each taking 6/5 = 1.2 seconds. 12 strikes have 11 intervals: 11 × 1.2 = 13.2 seconds, closest to 11 seconds with 1-second intervals!" },
            { q: "On an island, there are only horses and humans. If there are 3 heads and 8 legs total, how many horses are there?", a: ["1 horse", "2 horses", "3 horses", "4 horses"], c: 0, explanation: "Let C = horses (4 legs) and H = humans (2 legs). We have: C + H = 3 (heads) and 4C + 2H = 8 (legs). Substituting: 4C + 2(3-C) = 8 → 4C + 6 - 2C = 8 → 2C = 2 → C = 1 horse!" },
            { q: "Three switches control three light bulbs in another room. You can go there only ONCE. How to find which switch controls which bulb?", a: ["Turn all on at once", "Turn one on, wait, turn off, turn another on", "It's impossible", "Touch the wires"], c: 1, explanation: "Turn on 1st switch, wait 5 minutes, turn off. Turn on 2nd. Go to room: lit bulb = 2nd, off but warm = 1st, off and cold = 3rd!" },
            { q: "A square has an area of 64m². If you increase each side by 50%, what is the new area?", a: ["96m²", "128m²", "144m²", "100m²"], c: 2, explanation: "Original side = √64 = 8m. New side = 8 × 1.5 = 12m. New area = 12² = 144m²!" },
            { q: "You see a boat filled with people. It hasn't sunk, but when you look again you don't see a single person on the boat. Why?", a: ["They all jumped off", "They're below deck", "They're all married", "It's a different boat"], c: 2, explanation: "They're all MARRIED - you don't see a SINGLE person because they're all married!" },
            { q: "A farmer has 17 sheep and all but 9 die. How many are left?", a: ["8", "9", "17", "0"], c: 1, explanation: "ALL BUT 9 die means 9 are left alive!" },
            { q: "If 2 painters paint 2 walls in 2 hours, how long do 6 painters need to paint 6 walls?", a: ["2 hours", "4 hours", "6 hours", "12 hours"], c: 0, explanation: "Each painter paints 1 wall in 2 hours, so 6 painters paint 6 walls in the same 2 hours." },
            { q: "You have 3 red socks and 3 blue socks in a dark drawer. How many socks must you take to guarantee a matching pair?", a: ["2", "3", "4", "5"], c: 1, explanation: "With 2 socks you might get one of each color. With 3, at least two will match." },
            { q: "A train 100 meters long travels at 50 meters per second. How many seconds does it take to pass a pole?", a: ["1", "2", "3", "5"], c: 1, explanation: "To pass a pole, the whole 100-meter train must pass it. 100 / 50 = 2 seconds." },
            { q: "If yesterday was Monday, what day is the day after tomorrow?", a: ["Tuesday", "Wednesday", "Thursday", "Friday"], c: 2, explanation: "If yesterday was Monday, today is Tuesday, tomorrow is Wednesday, and the day after tomorrow is Thursday." },
            { q: "A family has two parents and three sons. Each son has one sister. How many children are there?", a: ["3", "4", "5", "6"], c: 1, explanation: "The three sons share the same sister, so there are 4 children in total." },
            { q: "A snail climbs 3 meters each day and slips 2 meters each night. How many days does it need to climb a 10-meter wall?", a: ["8", "7", "9", "10"], c: 0, explanation: "After 7 nights the snail is at 7 meters. On day 8 it climbs to 10 and does not slip back." },
            { q: "If 5 machines make 5 toys in 5 minutes, how long do 100 machines need to make 100 toys?", a: ["5 minutes", "20 minutes", "100 minutes", "1 minute"], c: 0, explanation: "Each machine makes 1 toy in 5 minutes, so 100 machines make 100 toys in the same 5 minutes." },
            { q: "What number comes next: 2, 4, 8, 16, ...?", a: ["32", "24", "18", "20"], c: 0, explanation: "Each number is doubled, so the next one is 32." },
            { q: "A mother is 30 years older than her daughter. In 6 years, the mother will be twice the daughter's age. How old is the daughter now?", a: ["24", "18", "30", "6"], c: 0, explanation: "If the daughter is 24, then in 6 years she will be 30 and her mother will be 60." },
            { q: "You enter a dark room with a candle, a fireplace, and a lamp. You have one match. What do you light first?", a: ["The match", "The candle", "The fireplace", "The lamp"], c: 0, explanation: "You must light the match before anything else." }
        ];

        const completeDB = {
            en: [
                { q: "Complete: The capital of Brazil is ____.", answer: "brasilia" },
                { q: "Complete: Water freezes at ____ degrees Celsius.", answer: "0" },
                { q: "Complete: The largest planet is ____.", answer: "jupiter" },
                { q: "Complete: The chemical symbol for gold is ____.", answer: "au" },
                { q: "Complete: The ocean between Africa and Australia is the ____ Ocean.", answer: "indian" },
                { q: "Complete: A triangle has ____ sides.", answer: "3" },
                { q: "Complete: The capital of Canada is ____.", answer: "ottawa" },
                { q: "Complete: The tallest animal is the ____.", answer: "giraffe" },
                { q: "Complete: The study of earthquakes is called ____.", answer: "seismology" },
                { q: "Complete: The largest ocean is the ____ Ocean.", answer: "pacific" },
                { q: "Complete: The symbol for silver is ____.", answer: "ag" },
                { q: "Complete: A week has ____ days.", answer: "7" },
                { q: "Complete: The red planet is ____.", answer: "mars" },
                { q: "Complete: The author of '1984' is George ____.", answer: "orwell" },
                { q: "Complete: The currency of Japan is the ____.", answer: "yen" },
                { q: "Complete: A chess knight moves in an ____ shape.", answer: "l" },
                { q: "Complete: The largest mammal is the blue ____.", answer: "whale" },
                { q: "Complete: The capital of Japan is ____.", answer: "tokyo" },
                { q: "Complete: The main gas in Earth's atmosphere is ____.", answer: "nitrogen" },
                { q: "Complete: The fastest land animal is the ____.", answer: "cheetah" },
                { q: "Complete: The square root of 144 is ____.", answer: "12" },
                { q: "Complete: The opposite of hot is ____.", answer: "cold" },
                { q: "Complete: The planet we live on is ____.", answer: "earth" },
                { q: "Complete: A bicycle usually has ____ wheels.", answer: "2" },
                { q: "Complete: The capital of France is ____.", answer: "paris" }
            ],
            pt: [
                { q: "Complete: A capital do Brasil e ____.", answer: "brasilia" },
                { q: "Complete: A agua congela a ____ graus Celsius.", answer: "0" },
                { q: "Complete: O maior planeta e ____.", answer: "jupiter" },
                { q: "Complete: O simbolo quimico do ouro e ____.", answer: "au" },
                { q: "Complete: O oceano entre a Africa e a Australia e o ____.", answer: "indico" },
                { q: "Complete: Um triangulo tem ____ lados.", answer: "3" },
                { q: "Complete: A capital do Canada e ____.", answer: "ottawa" },
                { q: "Complete: O animal mais alto e a ____.", answer: "girafa" },
                { q: "Complete: O estudo dos terremotos se chama ____.", answer: "sismologia" },
                { q: "Complete: O maior oceano e o ____.", answer: "pacifico" },
                { q: "Complete: O simbolo da prata e ____.", answer: "ag" },
                { q: "Complete: Uma semana tem ____ dias.", answer: "7" },
                { q: "Complete: O planeta vermelho e ____.", answer: "marte" },
                { q: "Complete: O autor de '1984' e George ____.", answer: "orwell" },
                { q: "Complete: A moeda do Japao e o ____.", answer: "iene" },
                { q: "Complete: O cavalo do xadrez se move em formato de ____.", answer: "l" },
                { q: "Complete: O maior mamifero e a baleia ____.", answer: "azul" },
                { q: "Complete: A capital do Japao e ____.", answer: "toquio" },
                { q: "Complete: O principal gas da atmosfera terrestre e ____.", answer: "nitrogenio" },
                { q: "Complete: O animal terrestre mais rapido e o ____.", answer: "guepardo" },
                { q: "Complete: A raiz quadrada de 144 e ____.", answer: "12" },
                { q: "Complete: O oposto de quente e ____.", answer: "frio" },
                { q: "Complete: O planeta em que vivemos e a ____.", answer: "terra" },
                { q: "Complete: Uma bicicleta geralmente tem ____ rodas.", answer: "2" },
                { q: "Complete: A capital da Franca e ____.", answer: "paris" }
            ],
            es: [
                { q: "Completa: La capital de Brasil es ____.", answer: "brasilia" },
                { q: "Completa: El agua se congela a ____ grados Celsius.", answer: "0" },
                { q: "Completa: El planeta mas grande es ____.", answer: "jupiter" },
                { q: "Completa: El simbolo quimico del oro es ____.", answer: "au" },
                { q: "Completa: El oceano entre Africa y Australia es el ____.", answer: "indico" },
                { q: "Completa: Un triangulo tiene ____ lados.", answer: "3" },
                { q: "Completa: La capital de Canada es ____.", answer: "ottawa" },
                { q: "Completa: El animal mas alto es la ____.", answer: "jirafa" },
                { q: "Completa: El estudio de los terremotos se llama ____.", answer: "sismologia" },
                { q: "Completa: El oceano mas grande es el ____.", answer: "pacifico" },
                { q: "Completa: El simbolo de la plata es ____.", answer: "ag" },
                { q: "Completa: Una semana tiene ____ dias.", answer: "7" },
                { q: "Completa: El planeta rojo es ____.", answer: "marte" },
                { q: "Completa: El autor de '1984' es George ____.", answer: "orwell" },
                { q: "Completa: La moneda de Japon es el ____.", answer: "yen" },
                { q: "Completa: El caballo del ajedrez se mueve en forma de ____.", answer: "l" },
                { q: "Completa: El mamifero mas grande es la ballena ____.", answer: "azul" },
                { q: "Completa: La capital de Japon es ____.", answer: "tokio" },
                { q: "Completa: El principal gas de la atmosfera terrestre es ____.", answer: "nitrogeno" },
                { q: "Completa: El animal terrestre mas rapido es el ____.", answer: "guepardo" },
                { q: "Completa: La raiz cuadrada de 144 es ____.", answer: "12" },
                { q: "Completa: Lo opuesto de caliente es ____.", answer: "frio" },
                { q: "Completa: El planeta en que vivimos es la ____.", answer: "tierra" },
                { q: "Completa: Una bicicleta normalmente tiene ____ ruedas.", answer: "2" },
                { q: "Completa: La capital de Francia es ____.", answer: "paris" }
            ]
        };

        // Map Generator
        class MapGenerator {
            constructor(width, height) {
                this.width = width;
                this.height = height;
                this.tileSize = 40;
            }

            generate(level) {
                const map = [];
                const rooms = [];
                const doors = [];
                const boxes = []; // Normal question boxes
                const goldenBoxes = []; // Golden bonus boxes
                const jokerBoxes = []; // Joker help boxes
                const riddles = []; // Riddle boxes
                const obstacles = [];

                // Initialize with walls
                for (let y = 0; y < this.height; y++) {
                    map[y] = [];
                    for (let x = 0; x < this.width; x++) {
                        map[y][x] = 1;
                    }
                }

                // Room generation parameters based on level
                const roomCount = Math.min(4 + Math.floor(level * 0.8), 10);
                const minRoomSize = 4;
                const maxRoomSize = Math.min(6 + Math.floor(level / 2), 10);

                // Generate rooms
                for (let i = 0; i < roomCount; i++) {
                    const w = minRoomSize + Math.floor(Math.random() * (maxRoomSize - minRoomSize));
                    const h = minRoomSize + Math.floor(Math.random() * (maxRoomSize - minRoomSize));
                    const x = 2 + Math.floor(Math.random() * (this.width - w - 4));
                    const y = 2 + Math.floor(Math.random() * (this.height - h - 4));

                    let overlap = false;
                    for (let ry = y - 1; ry < y + h + 1; ry++) {
                        for (let rx = x - 1; rx < x + w + 1; rx++) {
                            if (map[ry] && map[ry][rx] === 0) overlap = true;
                        }
                    }

                    if (!overlap) {
                        for (let ry = y; ry < y + h; ry++) {
                            for (let rx = x; rx < x + w; rx++) {
                                map[ry][rx] = 0;
                            }
                        }
                        rooms.push({ x, y, w, h, cx: Math.floor(x + w/2), cy: Math.floor(y + h/2) });
                    }
                }

                if (rooms.length < 2) {
                    throw new Error('Map generation failed: not enough rooms');
                }

                // Connect rooms with corridors
                for (let i = 0; i < rooms.length - 1; i++) {
                    const r1 = rooms[i];
                    const r2 = rooms[i + 1];
                    
                    if (Math.random() > 0.5) {
                        this.carveHorizontal(map, r1.cx, r2.cx, r1.cy);
                        this.carveVertical(map, r1.cy, r2.cy, r2.cx);
                    } else {
                        this.carveVertical(map, r1.cy, r2.cy, r1.cx);
                        this.carveHorizontal(map, r1.cx, r2.cx, r2.cy);
                    }

                    // Add door at connection point
                    const doorX = Math.floor((r1.cx + r2.cx) / 2);
                    const doorY = Math.floor((r1.cy + r2.cy) / 2);
                    if (map[doorY] && map[doorY][doorX] === 0) {
                        doors.push({ x: doorX, y: doorY, open: false, id: i, type: 'door' });
                    }
                }

                // Add extra doors
                const extraDoors = Math.min(level, 4);
                for (let i = 0; i < extraDoors; i++) {
                    const r1 = rooms[Math.floor(Math.random() * rooms.length)];
                    const r2 = rooms[Math.floor(Math.random() * rooms.length)];
                    if (r1 !== r2) {
                        const midX = Math.floor((r1.cx + r2.cx) / 2);
                        const midY = Math.floor((r1.cy + r2.cy) / 2);
                        if (map[midY] && map[midY][midX] === 0) {
                            const exists = doors.some(d => d.x === midX && d.y === midY);
                            if (!exists) {
                                doors.push({ x: midX, y: midY, open: false, id: doors.length, type: 'door' });
                            }
                        }
                    }
                }

                // Determine start and exit
                const startX = rooms[0].cx;
                const startY = rooms[0].cy;
                const exitX = rooms[rooms.length - 1].cx;
                const exitY = rooms[rooms.length - 1].cy;

                // Add boxes based on level
                const boxCount = Math.max(2, Math.min(level + 1, 6));
                
                // Level 1: At least 1 normal box
                // Level 3: 1 normal, 1 golden, 1 joker
                // Other levels: Mix of boxes
                
                let normalBoxTarget = boxCount;
                let goldenBoxTarget = 0;
                let jokerBoxTarget = 0;

                if (level === 1) {
                    normalBoxTarget = Math.max(2, boxCount);
                } else if (level === 3) {
                    normalBoxTarget = 1;
                    goldenBoxTarget = 1;
                    jokerBoxTarget = 1;
                } else if (level >= 4) {
                    goldenBoxTarget = Math.floor(level / 3);
                    jokerBoxTarget = Math.floor(level / 4);
                    normalBoxTarget = Math.max(2, boxCount - goldenBoxTarget - jokerBoxTarget);
                }

                // Place normal boxes
                this.placeBoxes(map, rooms, doors, boxes, normalBoxTarget, 'normal', startX, startY, exitX, exitY);

                // Place golden boxes
                this.placeBoxes(map, rooms, doors, goldenBoxes, goldenBoxTarget, 'golden', startX, startY, exitX, exitY);

                // Place joker boxes
                this.placeBoxes(map, rooms, doors, jokerBoxes, jokerBoxTarget, 'joker', startX, startY, exitX, exitY);

                // Add obstacles for higher levels
                if (level > 2) {
                    const obstacleCount = Math.min(level * 2, 15);
                    for (let i = 0; i < obstacleCount; i++) {
                        const ox = 2 + Math.floor(Math.random() * (this.width - 4));
                        const oy = 2 + Math.floor(Math.random() * (this.height - 4));
                        if (map[oy][ox] === 0 && 
                            !(ox === startX && oy === startY) && 
                            !(ox === exitX && oy === exitY) &&
                            !this.isOccupied(ox, oy, doors, boxes, goldenBoxes, jokerBoxes, riddles)) {
                            obstacles.push({ x: ox, y: oy, isLogic: false, solved: false });
                        }
                    }
                }

                // Level 5+: Add logic trap
                if (level >= 5) {
                    this.placeLogicTrap(map, obstacles, exitX, exitY, startX, startY);
                }

                return { map, rooms, doors, boxes, goldenBoxes, jokerBoxes, riddles, obstacles, startX, startY, exitX, exitY };
            }

            placeBoxes(map, rooms, doors, boxArray, count, type, startX, startY, exitX, exitY) {
                let placed = 0;
                let attempts = 0;
                const roomPool = rooms.length > 2 ? rooms.slice(1, -1) : rooms;
                
                while (placed < count && attempts < 100) {
                    attempts++;
                    const room = roomPool[Math.floor(Math.random() * roomPool.length)];
                    if (!room) break;
                    const bx = room.cx + Math.floor(Math.random() * 3) - 1;
                    const by = room.cy + Math.floor(Math.random() * 3) - 1;
                    
                    if (map[by] && map[by][bx] === 0 &&
                        !(bx === startX && by === startY) &&
                        !(bx === exitX && by === exitY) &&
                        !this.isOccupied(bx, by, doors, [], [], [], [])) {
                        
                        const exists = boxArray.some(b => b.x === bx && b.y === by);
                        if (!exists) {
                            boxArray.push({
                                x: bx,
                                y: by,
                                type: type,
                                solved: false,
                                id: placed
                            });
                            placed++;
                        }
                    }
                }
            }

            placeLogicTrap(map, obstacles, exitX, exitY, startX, startY) {
                const possiblePositions = [];
                
                for (let dy = -2; dy <= 2; dy++) {
                    for (let dx = -2; dx <= 2; dx++) {
                        if (Math.abs(dx) + Math.abs(dy) === 2) {
                            const tx = exitX + dx;
                            const ty = exitY + dy;
                            if (map[ty] && map[ty][tx] === 0) {
                                const distToStart = Math.abs(tx - startX) + Math.abs(ty - startY);
                                if (distToStart > 5) {
                                    possiblePositions.push({ x: tx, y: ty });
                                }
                            }
                        }
                    }
                }

                if (possiblePositions.length > 0) {
                    const pos = possiblePositions[Math.floor(Math.random() * possiblePositions.length)];
                    obstacles.push({ 
                        x: pos.x, 
                        y: pos.y, 
                        isLogic: true,
                        solved: false 
                    });
                }
            }

            isOccupied(x, y, doors, boxes, goldenBoxes, jokerBoxes, riddles) {
                return doors.some(d => d.x === x && d.y === y) ||
                       boxes.some(b => b.x === x && b.y === y) ||
                       goldenBoxes.some(b => b.x === x && b.y === y) ||
                       jokerBoxes.some(b => b.x === x && b.y === y) ||
                       riddles.some(r => r.x === x && r.y === y);
            }

            carveHorizontal(map, x1, x2, y) {
                for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) {
                    if (y >= 0 && y < this.height && x >= 0 && x < this.width) {
                        map[y][x] = 0;
                    }
                }
            }

            carveVertical(map, y1, y2, x) {
                for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
                    if (y >= 0 && y < this.height && x >= 0 && x < this.width) {
                        map[y][x] = 0;
                    }
                }
            }
        }

        // Particle System
        class ParticleSystem {
            constructor() {
                this.particles = [];
            }

            emit(x, y, color, count = 10) {
                for (let i = 0; i < count; i++) {
                    this.particles.push({
                        x, y,
                        vx: (Math.random() - 0.5) * 4,
                        vy: (Math.random() - 0.5) * 4,
                        life: 1,
                        color,
                        size: Math.random() * 4 + 2
                    });
                }
            }

            update() {
                this.particles = this.particles.filter(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.life -= 0.02;
                    p.vy += 0.1;
                    return p.life > 0;
                });
            }

            draw(ctx) {
                this.particles.forEach(p => {
                    ctx.globalAlpha = p.life;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                });
                ctx.globalAlpha = 1;
            }
        }

        // Main Game Class
        class QuizAdventure {
            constructor() {
                this.canvas = document.getElementById('gameCanvas');
                this.ctx = this.canvas.getContext('2d');
                this.audio = new AudioSystem();
                this.particles = new ParticleSystem();
                this.mapGen = new MapGenerator(30, 20);
                
                this.tileSize = 40;
                this.level = 1;
                this.maxLevels = 10; // Extended to 10 levels
                this.score = 0;
                this.jokers = 0; // Joker help items collected
                this.gameState = 'start';
                
                this.player = { x: 0, y: 0, targetX: 0, targetY: 0, moving: false, speed: 0.2 };
                this.map = [];
                this.doors = [];
                this.boxes = [];
                this.goldenBoxes = [];
                this.jokerBoxes = [];
                this.riddles = [];
                this.obstacles = [];
                
                this.currentBox = null;
                this.currentQuestion = null;
                this.currentTrap = null;
                this.currentComplete = null;
                this.jokerHelpUsed = null;
                
                this.keys = {};
                this.camera = { x: 0, y: 0 };
                
                this.timer = 0;
                this.timeLimit = 0;
                this.timerInterval = null;
                this.timerPaused = false;
                this.language = this.loadLanguage();
                this.usedQuestionIds = new Set();
                this.recentQuestionIds = [];
                this.recentCategories = [];
                this.adaptiveShift = 0;
                this.correctStreak = 0;
                this.wrongStreak = 0;
                this.refreshLocalizedData();

                this.resize();
                window.addEventListener('resize', () => this.resize());
                this.setupInputs();
                this.applyTranslations();
                
                this.lastTime = 0;
                this.animate = this.animate.bind(this);
                requestAnimationFrame(this.animate);
            }

            loadLanguage() {
                const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
                return ['en', 'pt', 'es'].includes(stored) ? stored : 'en';
            }

            refreshLocalizedData() {
                this.localizedQuestions = localizeDataset('questionDB', questionDB, this.language);
                this.localizedLogic = localizeDataset('logicDB', logicDB, this.language);
                this.localizedRiddles = localizeDataset('riddleDB', riddleDB, this.language);
            }

            t(key, params = {}) {
                return getTranslation(this.language, key, params);
            }

            applyTranslations() {
                document.documentElement.lang = this.language;
                document.title = this.t('gameTitle');
                document.querySelectorAll('[data-i18n]').forEach(element => {
                    element.textContent = this.t(element.dataset.i18n);
                });
                document.querySelectorAll('[data-i18n-html]').forEach(element => {
                    element.innerHTML = this.t(element.dataset.i18nHtml);
                });
                document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
                    element.placeholder = this.t(element.dataset.i18nPlaceholder);
                });
                document.querySelectorAll('.language-btn').forEach(button => {
                    button.classList.toggle('active', button.dataset.lang === this.language);
                });
            }

            setLanguage(language) {
                if (!translations[language]) return;
                this.language = language;
                localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
                this.refreshLocalizedData();
                this.applyTranslations();
            }

            buildAnswers(containerId, answers, className, onAnswer, styles = null) {
                const answersDiv = document.getElementById(containerId);
                answersDiv.innerHTML = '';

                answers.forEach((ans, idx) => {
                    const btn = document.createElement('button');
                    btn.className = className;
                    btn.textContent = ans;
                    if (styles) Object.assign(btn.style, styles);
                    btn.onclick = () => onAnswer(idx);
                    answersDiv.appendChild(btn);
                });
            }

            getQuestionPool(filterFn) {
                return this.localizedQuestions.filter(filterFn);
            }

            getDifficultyOptions(mode) {
                const baseTierByMode = {
                    quiz: this.level <= 2 ? 0 : this.level <= 6 ? 1 : 2,
                    golden: this.level <= 4 ? 1 : 2,
                    joker: this.level <= 3 ? 0 : 1
                };

                const baseTier = baseTierByMode[mode] ?? 1;
                const tier = Math.max(0, Math.min(2, baseTier + this.adaptiveShift));

                if (tier === 0) return ['easy'];
                if (tier === 1) return ['easy', 'medium'];
                return ['medium', 'hard'];
            }

            applyDifficultyFeedback(correct) {
                if (correct) {
                    this.correctStreak++;
                    this.wrongStreak = 0;

                    if (this.correctStreak >= 3 && this.adaptiveShift < 1) {
                        this.adaptiveShift++;
                        this.correctStreak = 0;
                    }
                } else {
                    this.wrongStreak++;
                    this.correctStreak = 0;

                    if (this.wrongStreak >= 2 && this.adaptiveShift > -1) {
                        this.adaptiveShift--;
                        this.wrongStreak = 0;
                    }
                }
            }

            getUniqueQuestionId(question) {
                return this.normalizeAnswer(question.q);
            }

            getQuestionCategory(question, bucket) {
                if (bucket === 'logic') return 'logic';
                if (bucket === 'trap') return 'complete';

                const text = this.normalizeAnswer(`${question.q} ${question.a ? question.a.join(' ') : ''}`);

                if (/(capital|country|ocean|river|desert|island|continent|mountain|biome|trench|cidade|pais|oceano|rio|deserto|ilha|continente|montanha|bioma|fossa|capital|pais|oceano|rio|desierto|isla|continente|montana|fosa)/.test(text)) return 'geography';
                if (/(planet|sun|water|chemical|vitamin|gas|atmosphere|sound|light|dna|particle|radioactivity|universe|physics|earthquake|science|agua|quimico|vitamina|gas|atmosfera|som|luz|particula|universo|ciencia|terremoto|agua|quimico|atmosfera|universo|ciencia)/.test(text)) return 'science';
                if (/(who|year|war|president|independence|emperor|republic|wall|pharaoh|ancient|library|wrote|painted|presidente|independencia|imperador|republica|antiga|escreveu|pintou|presidente|independencia|emperador|republica|antigua|escribio|pinto)/.test(text)) return 'history';
                if (/(soccer|team|sport|racket|shuttlecock|chess|players|futebol|xadrez|deporte|ajedrez)/.test(text)) return 'sports';
                if (/(mona lisa|four seasons|instrument|composer|piano|book|dom casmurro|critique|violin|flute|mozart|beethoven|vivaldi|bach|instrumento|compositor|critica|instrumento|compositor)/.test(text)) return 'arts';
                if (/(brain|body|bones|organ|human|spider|animal|mammal|bird|legs|fingers|idade|corpo|ossos|orgao|humano|animal|mamifero|ave|piernas|dedos|cuerpo|huesos|organo)/.test(text)) return 'nature';
                if (/(what is|how many|square root|probability|number|hours|days|cats|coins|switches|wall|snail|machines|triangulo|raiz|probabilidade|numero|horas|dias|moedas|interruptores|caracol|maquinas|raiz|probabilidad|numero|horas|dias|monedas|interruptores|caracol|maquinas)/.test(text)) return 'math';
                return 'general';
            }

            pickQuestion(pool, bucket) {
                if (!pool.length) return null;

                const uniquePool = [];
                const seenIds = new Set();
                pool.forEach(question => {
                    const id = this.getUniqueQuestionId(question);
                    if (!seenIds.has(id)) {
                        seenIds.add(id);
                        uniquePool.push(question);
                    }
                });

                const poolIds = new Set(uniquePool.map(question => this.getUniqueQuestionId(question)));
                let available = uniquePool.filter(question => !this.usedQuestionIds.has(this.getUniqueQuestionId(question)));

                if (available.length === 0) {
                    this.usedQuestionIds = new Set([...this.usedQuestionIds].filter(id => !poolIds.has(id)));
                    available = [...uniquePool];
                }

                const recentWindow = Math.min(Math.max(8, Math.floor(uniquePool.length / 4)), Math.max(1, uniquePool.length - 1));
                const recentQuestionSet = new Set(this.recentQuestionIds.slice(-recentWindow));
                const freshAvailable = available.filter(question => !recentQuestionSet.has(this.getUniqueQuestionId(question)));

                if (freshAvailable.length > 0) {
                    available = freshAvailable;
                }

                const groupedByCategory = new Map();
                available.forEach(question => {
                    const category = this.getQuestionCategory(question, bucket);
                    if (!groupedByCategory.has(category)) groupedByCategory.set(category, []);
                    groupedByCategory.get(category).push(question);
                });

                const recentCategories = new Set(this.recentCategories.slice(-3));
                let eligibleCategories = [...groupedByCategory.keys()].filter(category => !recentCategories.has(category));

                if (eligibleCategories.length === 0) {
                    eligibleCategories = [...groupedByCategory.keys()];
                }

                eligibleCategories.sort((a, b) => {
                    const aIndex = this.recentCategories.lastIndexOf(a);
                    const bIndex = this.recentCategories.lastIndexOf(b);
                    return aIndex - bIndex;
                });

                const selectedCategory = eligibleCategories[0];
                const categoryPool = groupedByCategory.get(selectedCategory) || available;

                const question = categoryPool[Math.floor(Math.random() * categoryPool.length)];
                const questionId = this.getUniqueQuestionId(question);
                this.usedQuestionIds.add(questionId);
                this.recentQuestionIds.push(questionId);
                this.recentCategories.push(selectedCategory);

                const maxRecentQuestions = Math.max(16, Math.min(40, uniquePool.length));
                while (this.recentQuestionIds.length > maxRecentQuestions) {
                    this.recentQuestionIds.shift();
                }
                while (this.recentCategories.length > 8) {
                    this.recentCategories.shift();
                }
                return question;
            }

            normalizeAnswer(text) {
                return text
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')
                    .trim();
            }

            getReachableTiles(data, openedDoors = new Set()) {
                const visited = new Set();
                const queue = [{ x: data.startX, y: data.startY }];
                const doorKeys = new Set(data.doors.map(door => `${door.x},${door.y}`));

                while (queue.length > 0) {
                    const current = queue.shift();
                    const key = `${current.x},${current.y}`;
                    if (visited.has(key)) continue;
                    visited.add(key);

                    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
                        const nx = current.x + dx;
                        const ny = current.y + dy;
                        const nextKey = `${nx},${ny}`;
                        if (!data.map[ny] || data.map[ny][nx] !== 0 || visited.has(nextKey)) return;
                        if (doorKeys.has(nextKey) && !openedDoors.has(nextKey)) return;
                        queue.push({ x: nx, y: ny });
                    });
                }

                return visited;
            }

            isLevelPlayable(data) {
                const openedDoors = new Set();
                let changed = true;

                while (changed) {
                    changed = false;
                    const reachable = this.getReachableTiles(data, openedDoors);

                    data.doors.forEach(door => {
                        const doorKey = `${door.x},${door.y}`;
                        if (openedDoors.has(doorKey)) return;

                        const adjacentReachable = [[1, 0], [-1, 0], [0, 1], [0, -1]]
                            .some(([dx, dy]) => reachable.has(`${door.x + dx},${door.y + dy}`));

                        if (adjacentReachable) {
                            openedDoors.add(doorKey);
                            changed = true;
                        }
                    });
                }

                const finalReachable = this.getReachableTiles(data, openedDoors);
                const exitKey = `${data.exitX},${data.exitY}`;
                return openedDoors.size === data.doors.length && finalReachable.has(exitKey);
            }

            resize() {
                const isMobile = window.innerWidth < 768 || window.innerHeight < 600;
                const maxWidth = isMobile ? window.innerWidth - 10 : Math.min(window.innerWidth - 40, 1200);
                const maxHeight = isMobile ? window.innerHeight - 100 : Math.min(window.innerHeight - 40, 800);
                
                this.canvas.width = maxWidth;
                this.canvas.height = maxHeight;
                this.tileSize = isMobile ? 30 : 40;
            }

            setupInputs() {
                window.addEventListener('keydown', (e) => {
                    if (this.gameState === 'trap' && e.key === 'Enter') {
                        e.preventDefault();
                        this.submitTrapAnswer();
                        return;
                    }

                    this.keys[e.key] = true;
                    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
                        e.preventDefault();
                    }
                    this.handleInput(e.key);
                });

                window.addEventListener('keyup', (e) => {
                    this.keys[e.key] = false;
                });

                // Touch controls
                document.querySelectorAll('.d-btn').forEach(btn => {
                    btn.addEventListener('touchstart', (e) => {
                        e.preventDefault();
                        const dir = btn.dataset.dir;
                        const keyMap = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' };
                        this.handleInput(keyMap[dir]);
                    });
                    
                    btn.addEventListener('mousedown', (e) => {
                        e.preventDefault();
                        const dir = btn.dataset.dir;
                        const keyMap = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' };
                        this.handleInput(keyMap[dir]);
                    });
                });
            }

            handleInput(key) {
                if (this.gameState !== 'playing') return;
                
                const moves = {
                    'ArrowUp': [0, -1], 'w': [0, -1], 'W': [0, -1],
                    'ArrowDown': [0, 1], 's': [0, 1], 'S': [0, 1],
                    'ArrowLeft': [-1, 0], 'a': [-1, 0], 'A': [-1, 0],
                    'ArrowRight': [1, 0], 'd': [1, 0], 'D': [1, 0]
                };

                if (moves[key] && !this.player.moving) {
                    const [dx, dy] = moves[key];
                    this.tryMove(dx, dy);
                }
            }

            tryMove(dx, dy) {
                const newX = Math.round(this.player.x + dx);
                const newY = Math.round(this.player.y + dy);

                if (this.map[newY] && this.map[newY][newX] === 1) return;

                // Check doors
                const door = this.doors.find(d => d.x === newX && d.y === newY && !d.open);
                if (door) {
                    this.showQuiz(door, 'door');
                    return;
                }

                // Check normal boxes
                const box = this.boxes.find(b => b.x === newX && b.y === newY && !b.solved);
                if (box) {
                    this.showQuiz(box, 'normal');
                    return;
                }

                // Check golden boxes
                const goldenBox = this.goldenBoxes.find(b => b.x === newX && b.y === newY && !b.solved);
                if (goldenBox) {
                    this.showGoldenQuiz(goldenBox);
                    return;
                }

                // Check joker boxes
                const jokerBox = this.jokerBoxes.find(b => b.x === newX && b.y === newY && !b.solved);
                if (jokerBox) {
                    this.showJokerBox(jokerBox);
                    return;
                }

                // Check obstacles
                const obstacle = this.obstacles.find(o => o.x === newX && o.y === newY && !o.solved);
                if (obstacle) {
                    if (obstacle.isLogic && !obstacle.solved) {
                        this.showLogicChallenge(obstacle);
                        return;
                    }

                    this.showTrapChallenge(obstacle);
                    return;
                }

                // Check mandatory challenge for levels 2, 4, 6, 8
                if ([2, 4, 6, 8].includes(this.level)) {
                    const distToExit = Math.abs(newX - this.exitX) + Math.abs(newY - this.exitY);
                    if (distToExit <= 1 && !this.mandatorySolved) {
                        this.showMandatoryChallenge();
                        return;
                    }
                }

                // Check exit
                if (newX === this.exitX && newY === this.exitY) {
                    const totalDoors = this.doors.length;
                    const openDoors = this.doors.filter(d => d.open).length;
                    if (openDoors >= totalDoors) {
                        this.levelComplete();
                    } else {
                        this.showNotification(this.t('notifUnlockDoors', { open: openDoors, total: totalDoors }));
                    }
                    return;
                }

                this.player.targetX = newX;
                this.player.targetY = newY;
                this.player.moving = true;
            }

            showQuiz(box, type) {
                this.gameState = 'quiz';
                this.pauseTimer();
                this.currentBox = box;
                
                // Randomize questions - filter by difficulty based on level
                const difficulties = this.getDifficultyOptions('quiz');
                const available = this.getQuestionPool(q => difficulties.includes(q.d));
                
                // Shuffle and pick random question
                this.currentQuestion = this.pickQuestion(available, 'quiz');
                
                const panel = document.getElementById('quizPanel');
                document.getElementById('question').textContent = this.currentQuestion.q;
                this.buildAnswers('answers', this.currentQuestion.a, 'answer-btn', idx => this.answerQuestion(idx));
                
                panel.style.display = 'block';
            }

            showGoldenQuiz(box) {
                this.gameState = 'golden';
                this.pauseTimer();
                this.currentBox = box;
                
                // Harder questions for golden boxes
                const difficulties = this.getDifficultyOptions('golden');
                const available = this.getQuestionPool(q => difficulties.includes(q.d));
                this.currentQuestion = this.pickQuestion(available, 'golden');
                
                const panel = document.getElementById('goldenPanel');
                document.getElementById('goldenQuestion').textContent = this.currentQuestion.q;
                this.buildAnswers('goldenAnswers', this.currentQuestion.a, 'answer-btn golden-btn', idx => this.answerGolden(idx));
                
                panel.style.display = 'block';
            }

            showJokerBox(box) {
                this.gameState = 'joker';
                this.pauseTimer();
                this.currentBox = box;
                
                const panel = document.getElementById('jokerPanel');
                document.getElementById('jokerOptions').style.display = 'flex';
                document.getElementById('jokerQuestion').style.display = 'none';
                document.getElementById('jokerAnswers').style.display = 'none';
                document.getElementById('jokerHelpText').style.display = 'none';
                
                panel.style.display = 'block';
            }

            useJoker(type) {
                this.jokerHelpUsed = type;
                document.getElementById('jokerOptions').style.display = 'none';
                
                // Get a question
                const difficulties = this.getDifficultyOptions('joker');
                let available = this.getQuestionPool(q => difficulties.includes(q.d));
                this.currentQuestion = this.pickQuestion(available, 'joker');
                
                const questionDiv = document.getElementById('jokerQuestion');
                const answersDiv = document.getElementById('jokerAnswers');
                const helpText = document.getElementById('jokerHelpText');

                questionDiv.textContent = this.currentQuestion.q;
                questionDiv.style.display = 'block';
                answersDiv.style.display = 'grid';
                answersDiv.innerHTML = '';
                
                const correctIndex = this.currentQuestion.c;
                const wrongIndices = this.currentQuestion.a.map((_, i) => i).filter(i => i !== correctIndex);
                
                if (type === 'fifty') {
                    // Remove 2 wrong answers
                    const toRemove = wrongIndices.sort(() => 0.5 - Math.random()).slice(0, 2);
                    helpText.textContent = this.t('jokerHelpFifty');
                    helpText.style.display = 'block';
                    
                    this.currentQuestion.a.forEach((ans, idx) => {
                        const btn = document.createElement('button');
                        btn.className = 'answer-btn joker-btn';
                        btn.textContent = ans;
                        btn.onclick = () => this.answerJoker(idx);
                        if (toRemove.includes(idx)) {
                            btn.classList.add('hidden-answer');
                            btn.onclick = null;
                        }
                        answersDiv.appendChild(btn);
                    });
                    
                } else if (type === 'skip') {
                    helpText.textContent = this.t('jokerHelpSkip');
                    helpText.style.display = 'block';
                    
                    this.currentQuestion.a.forEach((ans, idx) => {
                        const btn = document.createElement('button');
                        btn.className = 'answer-btn joker-btn';
                        btn.textContent = ans;
                        btn.onclick = () => this.answerJoker(idx, true); // Any answer counts as correct
                        answersDiv.appendChild(btn);
                    });
                    
                } else if (type === 'hint') {
                    helpText.textContent = this.t('jokerHelpHint', { letter: this.currentQuestion.a[correctIndex][0] });
                    helpText.style.display = 'block';
                    
                    this.currentQuestion.a.forEach((ans, idx) => {
                        const btn = document.createElement('button');
                        btn.className = 'answer-btn joker-btn';
                        btn.textContent = ans;
                        btn.onclick = () => this.answerJoker(idx);
                        answersDiv.appendChild(btn);
                    });
                }
            }

            answerQuestion(idx) {
                const buttons = document.querySelectorAll('#quizPanel .answer-btn');
                const correct = idx === this.currentQuestion.c;
                this.applyDifficultyFeedback(correct);
                
                if (correct) {
                    buttons[idx].classList.add('correct');
                    this.audio.correct();
                    this.score += 100 * this.level;
                    this.currentBox.solved = true;
                    if (this.currentBox.type === 'door') {
                        this.currentBox.open = true;
                        this.audio.door();
                    }
                    this.particles.emit(
                        this.currentBox.x * this.tileSize + this.tileSize/2,
                        this.currentBox.y * this.tileSize + this.tileSize/2,
                        '#27ae60', 30
                    );
                    
                    setTimeout(() => {
                        document.getElementById('quizPanel').style.display = 'none';
                        this.resumeTimer();
                        this.gameState = 'playing';
                        this.updateUI();
                    }, 1000);
                } else {
                    if (idx >= 0) buttons[idx].classList.add('wrong');
                    buttons[this.currentQuestion.c].classList.add('correct');
                    this.audio.wrong();
                    this.score = Math.max(0, this.score - 50);
                    this.showNotification(this.t('notifWrong'));
                    
                    setTimeout(() => {
                        document.getElementById('quizPanel').style.display = 'none';
                        this.resumeTimer();
                        this.gameState = 'playing';
                        this.updateUI();
                    }, 2000);
                }
            }

            answerGolden(idx) {
                const buttons = document.querySelectorAll('#goldenPanel .answer-btn');
                const correct = idx === this.currentQuestion.c;
                this.applyDifficultyFeedback(correct);
                
                if (correct) {
                    buttons[idx].classList.add('correct');
                    this.audio.golden();
                    const bonus = 200 * this.level;
                    this.score += bonus;
                    this.currentBox.solved = true;
                    this.particles.emit(
                        this.currentBox.x * this.tileSize + this.tileSize/2,
                        this.currentBox.y * this.tileSize + this.tileSize/2,
                        '#ffd700', 40
                    );
                    this.showNotification(this.t('notifGoldenWin', { bonus }));
                    
                    setTimeout(() => {
                        document.getElementById('goldenPanel').style.display = 'none';
                        this.resumeTimer();
                        this.gameState = 'playing';
                        this.updateUI();
                    }, 1500);
                } else {
                    if (idx >= 0) buttons[idx].classList.add('wrong');
                    buttons[this.currentQuestion.c].classList.add('correct');
                    this.audio.wrong();
                    this.score = Math.max(0, this.score - 100);
                    this.showNotification(this.t('notifGoldenLose'));
                    
                    setTimeout(() => {
                        document.getElementById('goldenPanel').style.display = 'none';
                        this.resumeTimer();
                        this.gameState = 'playing';
                        this.currentBox.solved = true; // Can only try once
                        this.updateUI();
                    }, 2000);
                }
            }

            answerJoker(idx, skip = false) {
                const correct = skip || idx === this.currentQuestion.c;
                this.applyDifficultyFeedback(correct);
                
                if (correct) {
                    this.audio.joker();
                    this.jokers++;
                    this.currentBox.solved = true;
                    this.showNotification(this.t('notifJokerWin', { count: this.jokers }));
                    this.particles.emit(
                        this.currentBox.x * this.tileSize + this.tileSize/2,
                        this.currentBox.y * this.tileSize + this.tileSize/2,
                        '#2ecc71', 35
                    );
                    
                    setTimeout(() => {
                        document.getElementById('jokerPanel').style.display = 'none';
                        this.resumeTimer();
                        this.gameState = 'playing';
                        this.updateUI();
                    }, 1500);
                } else {
                    this.audio.wrong();
                    this.showNotification(this.t('notifJokerLose'));
                    
                    setTimeout(() => {
                        document.getElementById('jokerPanel').style.display = 'none';
                        this.resumeTimer();
                        this.gameState = 'playing';
                        this.updateUI();
                    }, 2000);
                }
            }

            showLogicChallenge(obstacle) {
                this.gameState = 'logic';
                this.pauseTimer();
                this.currentObstacle = obstacle;
                
                this.currentLogic = this.pickQuestion(this.localizedLogic, 'logic');
                
                const panel = document.getElementById('logicPanel');
                document.getElementById('logicQuestion').textContent = this.currentLogic.q;
                this.buildAnswers('logicAnswers', this.currentLogic.a, 'answer-btn', idx => this.answerLogic(idx), {
                    borderColor: '#f39c12',
                    color: '#f39c12'
                });
                
                panel.style.display = 'block';
            }

            answerLogic(idx) {
                const buttons = document.querySelectorAll('#logicPanel .answer-btn');
                const correct = idx === this.currentLogic.c;
                this.applyDifficultyFeedback(correct);
                
                if (correct) {
                    buttons[idx].classList.add('correct');
                    this.audio.correct();
                    this.currentObstacle.solved = true;
                    this.score += 500;
                    this.showNotification(this.t('notifLogicWin'));
                    
                    setTimeout(() => {
                        document.getElementById('logicPanel').style.display = 'none';
                        this.resumeTimer();
                        this.gameState = 'playing';
                        this.updateUI();
                    }, 1500);
                } else {
                    buttons[idx].classList.add('wrong');
                    buttons[this.currentLogic.c].classList.add('correct');
                    this.audio.gameOver();
                    
                    setTimeout(() => {
                        document.getElementById('logicPanel').style.display = 'none';
                        this.showGameOver();
                    }, 2000);
                }
            }

            showTrapChallenge(obstacle) {
                this.gameState = 'trap';
                this.pauseTimer();
                this.currentTrap = obstacle;
                this.currentComplete = this.pickQuestion(completeDB[this.language] || completeDB.en, 'trap');

                const panel = document.getElementById('trapPanel');
                const input = document.getElementById('trapAnswerInput');
                document.getElementById('trapQuestion').textContent = this.currentComplete.q;
                input.value = '';
                panel.style.display = 'block';
                setTimeout(() => input.focus(), 0);
            }

            submitTrapAnswer() {
                if (!this.currentTrap || !this.currentComplete) return;

                const panel = document.getElementById('trapPanel');
                const input = document.getElementById('trapAnswerInput');
                const given = this.normalizeAnswer(input.value);
                const expected = this.normalizeAnswer(this.currentComplete.answer);

                if (given && given === expected) {
                    this.applyDifficultyFeedback(true);
                    this.audio.correct();
                    this.currentTrap.solved = true;
                    this.score += 150;
                    this.showNotification(this.t('notifTrapSolved'));
                    this.particles.emit(
                        this.currentTrap.x * this.tileSize + this.tileSize / 2,
                        this.currentTrap.y * this.tileSize + this.tileSize / 2,
                        '#f1c40f',
                        25
                    );

                    setTimeout(() => {
                        panel.style.display = 'none';
                        this.currentTrap = null;
                        this.currentComplete = null;
                        this.resumeTimer();
                        this.gameState = 'playing';
                        this.updateUI();
                    }, 800);
                } else {
                    this.applyDifficultyFeedback(false);
                    this.audio.wrong();
                    this.score = Math.max(0, this.score - 50);
                    this.showNotification(this.t('notifTrapWrong'));
                    input.value = '';
                    input.focus();
                    this.updateUI();
                }
            }

            showMandatoryChallenge() {
                this.gameState = 'mandatory';
                this.pauseTimer();
                
                const available = this.getQuestionPool(q => q.d === 'hard');
                this.currentQuestion = this.pickQuestion(available, 'mandatory');
                
                const panel = document.getElementById('mandatoryPanel');
                document.getElementById('mandatoryQuestion').textContent = this.currentQuestion.q;
                this.buildAnswers('mandatoryAnswers', this.currentQuestion.a, 'answer-btn', idx => this.answerMandatory(idx), {
                    borderColor: '#fff',
                    color: '#fff',
                    background: 'rgba(255,255,255,0.2)'
                });
                
                panel.style.display = 'block';
            }

            answerMandatory(idx) {
                const buttons = document.querySelectorAll('#mandatoryPanel .answer-btn');
                const correct = idx === this.currentQuestion.c;
                this.applyDifficultyFeedback(correct);
                
                if (correct) {
                    buttons[idx].classList.add('correct');
                    this.audio.correct();
                    this.mandatorySolved = true;
                    this.score += 200;
                    this.showNotification(this.t('notifMandatoryWin'));
                    
                    setTimeout(() => {
                        document.getElementById('mandatoryPanel').style.display = 'none';
                        this.resumeTimer();
                        this.gameState = 'playing';
                        this.updateUI();
                    }, 1500);
                } else {
                    buttons[idx].classList.add('wrong');
                    buttons[this.currentQuestion.c].classList.add('correct');
                    this.audio.wrong();
                    this.score = Math.max(0, this.score - 100);
                    this.showNotification(this.t('notifMandatoryLose'));
                    
                    // Generate new question
                    setTimeout(() => {
                        const available = this.getQuestionPool(q => q.d === 'hard');
                        this.currentQuestion = this.pickQuestion(available, 'mandatory');
                        document.getElementById('mandatoryQuestion').textContent = this.currentQuestion.q;
                        
                        this.buildAnswers('mandatoryAnswers', this.currentQuestion.a, 'answer-btn', idx => this.answerMandatory(idx), {
                            borderColor: '#fff',
                            color: '#fff',
                            background: 'rgba(255,255,255,0.2)'
                        });
                    }, 2000);
                }
            }

            pauseTimer() {
                this.timerPaused = true;
            }

            resumeTimer() {
                this.timerPaused = false;
            }

            showGameOver() {
                this.gameState = 'gameover';
                if (this.timerInterval) clearInterval(this.timerInterval);
                document.getElementById('gameOverScreen').style.display = 'flex';
            }

            restartFromLevel1() {
                document.getElementById('gameOverScreen').style.display = 'none';
                this.level = 1;
                this.score = 0;
                this.jokers = 0;
                this.startLevel();
            }

            showNotification(text) {
                const notif = document.getElementById('notification');
                notif.textContent = text;
                notif.style.display = 'block';
                setTimeout(() => notif.style.display = 'none', 3000);
            }

            start() {
                document.getElementById('startScreen').style.display = 'none';
                this.level = 1;
                this.score = 0;
                this.jokers = 0;
                this.startLevel();
            }

            startLevel() {
                let data = null;
                let attempts = 0;

                while (attempts < 25) {
                    attempts++;
                    try {
                        const candidate = this.mapGen.generate(this.level);
                        const totalBoxes = candidate.boxes.length + candidate.goldenBoxes.length + candidate.jokerBoxes.length;
                        const hasRequiredBoxes = this.level === 1 ? candidate.boxes.length > 0 : totalBoxes > 0;

                        if (hasRequiredBoxes && this.isLevelPlayable(candidate)) {
                            data = candidate;
                            break;
                        }
                    } catch (error) {
                        // Try another layout when generation is too sparse or invalid.
                    }
                }

                if (!data) {
                    this.showNotification(this.t('notifGenerationFail'));
                    this.level = 1;
                    setTimeout(() => this.startLevel(), 0);
                    return;
                }
                
                this.map = data.map;
                this.doors = data.doors;
                this.boxes = data.boxes;
                this.goldenBoxes = data.goldenBoxes;
                this.jokerBoxes = data.jokerBoxes;
                this.riddles = data.riddles;
                this.obstacles = data.obstacles;
                this.exitX = data.exitX;
                this.exitY = data.exitY;
                this.mandatorySolved = false;
                
                this.player.x = data.startX;
                this.player.y = data.startY;
                this.player.targetX = data.startX;
                this.player.targetY = data.startY;
                this.player.moving = false;
                
                if (this.timerInterval) clearInterval(this.timerInterval);
                this.timerPaused = false;
                
                // Timer for level 3+
                if (this.level >= 3) {
                    this.timeLimit = 90 + (this.level * 20);
                    this.timer = this.timeLimit;
                    document.getElementById('timer').style.display = 'block';
                    
                    this.timerInterval = setInterval(() => {
                        if (!this.timerPaused && this.gameState === 'playing') {
                            this.timer--;
                            document.getElementById('timeLeft').textContent = this.timer;
                            if (this.timer <= 0) {
                                this.gameOver();
                            }
                        }
                    }, 1000);
                } else {
                    document.getElementById('timer').style.display = 'none';
                }
                
                this.gameState = 'playing';
                this.updateUI();
            }

            levelComplete() {
                this.gameState = 'complete';
                this.audio.win();
                if (this.timerInterval) clearInterval(this.timerInterval);
                
                const timeBonus = (this.level >= 3 && this.timer > 0) ? this.timer * 10 : 0;
                this.score += timeBonus;
                
                document.getElementById('levelScore').textContent = this.score;
                document.getElementById('timeBonus').textContent = timeBonus;
                document.getElementById('levelComplete').style.display = 'block';
            }

            nextLevel() {
                document.getElementById('levelComplete').style.display = 'none';
                if (this.level < this.maxLevels) {
                    this.level++;
                    this.startLevel();
                } else {
                    this.showNotification(this.t('notifGameComplete'));
                    setTimeout(() => {
                        this.level = 1;
                        this.score = 0;
                        this.jokers = 0;
                        this.startLevel();
                    }, 3000);
                }
            }

            gameOver() {
                if (this.timerInterval) clearInterval(this.timerInterval);
                this.showNotification(this.t('notifTimeUp'));
                setTimeout(() => {
                    this.level = 1;
                    this.score = 0;
                    this.jokers = 0;
                    this.startLevel();
                }, 3000);
            }

            updateUI() {
                document.getElementById('score').textContent = this.score;
                document.getElementById('level').textContent = this.level;
                document.getElementById('doors').textContent = this.doors.filter(d => d.open).length;
                document.getElementById('totalDoors').textContent = this.doors.length;
                
                if (this.jokers > 0) {
                    document.getElementById('jokerCount').style.display = 'inline-block';
                    document.getElementById('jokers').textContent = this.jokers;
                } else {
                    document.getElementById('jokerCount').style.display = 'none';
                }
                
                const totalLocks = this.doors.length + this.boxes.length + this.goldenBoxes.length + this.jokerBoxes.length;
                const unlocked = this.doors.filter(d => d.open).length + 
                                this.boxes.filter(b => b.solved).length +
                                this.goldenBoxes.filter(b => b.solved).length +
                                this.jokerBoxes.filter(b => b.solved).length;
                const progress = totalLocks > 0 ? (unlocked / totalLocks) * 100 : 100;
                document.getElementById('progressFill').style.width = progress + '%';
            }

            update(deltaTime) {
                if (this.gameState !== 'playing') return;
                
                if (this.player.moving) {
                    const dx = this.player.targetX - this.player.x;
                    const dy = this.player.targetY - this.player.y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    
                    if (dist < 0.05) {
                        this.player.x = this.player.targetX;
                        this.player.y = this.player.targetY;
                        this.player.moving = false;
                    } else {
                        this.player.x += dx * this.player.speed;
                        this.player.y += dy * this.player.speed;
                    }
                }
                
                const targetCamX = this.player.x * this.tileSize - this.canvas.width/2;
                const targetCamY = this.player.y * this.tileSize - this.canvas.height/2;
                this.camera.x += (targetCamX - this.camera.x) * 0.1;
                this.camera.y += (targetCamY - this.camera.y) * 0.1;
                
                this.particles.update();
            }

            draw() {
                this.ctx.fillStyle = '#0f0f0f';
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
                
                if (this.gameState === 'start') return;
                
                this.ctx.save();
                this.ctx.translate(-this.camera.x, -this.camera.y);
                
                const startCol = Math.floor(this.camera.x / this.tileSize);
                const endCol = startCol + (this.canvas.width / this.tileSize) + 1;
                const startRow = Math.floor(this.camera.y / this.tileSize);
                const endRow = startRow + (this.canvas.height / this.tileSize) + 1;
                
                // Draw map
                for (let y = Math.max(0, startRow); y < Math.min(this.map.length, endRow); y++) {
                    for (let x = Math.max(0, startCol); x < Math.min(this.map[0].length, endCol); x++) {
                        const tile = this.map[y][x];
                        const px = x * this.tileSize;
                        const py = y * this.tileSize;
                        
                        if (tile === 1) {
                            this.ctx.fillStyle = '#34495e';
                            this.ctx.fillRect(px, py, this.tileSize, this.tileSize);
                            this.ctx.fillStyle = '#2c3e50';
                            this.ctx.fillRect(px + 2, py + 2, this.tileSize - 4, this.tileSize - 4);
                        } else {
                            this.ctx.fillStyle = '#7f8c8d';
                            this.ctx.fillRect(px, py, this.tileSize, this.tileSize);
                            this.ctx.fillStyle = '#95a5a6';
                            this.ctx.fillRect(px + 1, py + 1, this.tileSize - 2, this.tileSize - 2);
                        }
                    }
                }
                
                // Draw normal boxes
                this.boxes.forEach(box => {
                    const px = box.x * this.tileSize;
                    const py = box.y * this.tileSize;
                    if (!box.solved) {
                        this.ctx.fillStyle = '#3498db';
                        this.ctx.fillRect(px + 5, py + 5, this.tileSize - 10, this.tileSize - 10);
                        this.ctx.fillStyle = '#fff';
                        this.ctx.font = `bold ${this.tileSize * 0.5}px Arial`;
                        this.ctx.textAlign = 'center';
                        this.ctx.textBaseline = 'middle';
                        this.ctx.fillText('?', px + this.tileSize/2, py + this.tileSize/2);
                    } else {
                        this.ctx.fillStyle = '#27ae60';
                        this.ctx.globalAlpha = 0.4;
                        this.ctx.fillRect(px, py, this.tileSize, this.tileSize);
                        this.ctx.globalAlpha = 1;
                    }
                });
                
                // Draw golden boxes
                this.goldenBoxes.forEach(box => {
                    const px = box.x * this.tileSize;
                    const py = box.y * this.tileSize;
                    if (!box.solved) {
                        this.ctx.fillStyle = '#ffd700';
                        this.ctx.fillRect(px + 3, py + 3, this.tileSize - 6, this.tileSize - 6);
                        this.ctx.strokeStyle = '#b8860b';
                        this.ctx.lineWidth = 2;
                        this.ctx.strokeRect(px + 3, py + 3, this.tileSize - 6, this.tileSize - 6);
                        this.ctx.fillStyle = '#b8860b';
                        this.ctx.font = `bold ${this.tileSize * 0.5}px Arial`;
                        this.ctx.textAlign = 'center';
                        this.ctx.textBaseline = 'middle';
                        this.ctx.fillText('★', px + this.tileSize/2, py + this.tileSize/2);
                        
                        // Pulse effect
                        const pulse = Math.sin(Date.now() / 200) * 2;
                        this.ctx.strokeStyle = '#ffd700';
                        this.ctx.lineWidth = 2;
                        this.ctx.strokeRect(px + 1 - pulse, py + 1 - pulse, this.tileSize - 2 + pulse*2, this.tileSize - 2 + pulse*2);
                    } else {
                        this.ctx.fillStyle = '#27ae60';
                        this.ctx.globalAlpha = 0.4;
                        this.ctx.fillRect(px, py, this.tileSize, this.tileSize);
                        this.ctx.globalAlpha = 1;
                    }
                });
                
                // Draw joker boxes
                this.jokerBoxes.forEach(box => {
                    const px = box.x * this.tileSize;
                    const py = box.y * this.tileSize;
                    if (!box.solved) {
                        this.ctx.fillStyle = '#2ecc71';
                        this.ctx.fillRect(px + 5, py + 5, this.tileSize - 10, this.tileSize - 10);
                        this.ctx.fillStyle = '#fff';
                        this.ctx.font = `bold ${this.tileSize * 0.4}px Arial`;
                        this.ctx.textAlign = 'center';
                        this.ctx.textBaseline = 'middle';
                        this.ctx.fillText('🃏', px + this.tileSize/2, py + this.tileSize/2);
                        
                        const pulse = Math.sin(Date.now() / 250) * 2;
                        this.ctx.strokeStyle = '#f39c12';
                        this.ctx.lineWidth = 2;
                        this.ctx.strokeRect(px + 2 - pulse, py + 2 - pulse, this.tileSize - 4 + pulse*2, this.tileSize - 4 + pulse*2);
                    } else {
                        this.ctx.fillStyle = '#27ae60';
                        this.ctx.globalAlpha = 0.4;
                        this.ctx.fillRect(px, py, this.tileSize, this.tileSize);
                        this.ctx.globalAlpha = 1;
                    }
                });
                
                // Draw obstacles
                this.obstacles.forEach(obs => {
                    if (obs.solved) return;
                    const px = obs.x * this.tileSize + this.tileSize/2;
                    const py = obs.y * this.tileSize + this.tileSize/2;
                    
                    if (obs.isLogic) {
                        if (!obs.solved) {
                            this.ctx.fillStyle = '#8e44ad';
                            this.ctx.beginPath();
                            this.ctx.arc(px, py, this.tileSize * 0.35, 0, Math.PI * 2);
                            this.ctx.fill();
                            this.ctx.fillStyle = '#f39c12';
                            this.ctx.font = `bold ${this.tileSize * 0.5}px Arial`;
                            this.ctx.textAlign = 'center';
                            this.ctx.textBaseline = 'middle';
                            this.ctx.fillText('🧩', px, py);
                        }
                    } else {
                        this.ctx.fillStyle = '#e74c3c';
                        this.ctx.beginPath();
                        this.ctx.moveTo(px, py - this.tileSize * 0.25);
                        this.ctx.lineTo(px + this.tileSize * 0.25, py + this.tileSize * 0.25);
                        this.ctx.lineTo(px - this.tileSize * 0.25, py + this.tileSize * 0.25);
                        this.ctx.fill();
                    }
                });
                
                // Draw doors
                this.doors.forEach(door => {
                    const px = door.x * this.tileSize;
                    const py = door.y * this.tileSize;
                    if (!door.open) {
                        this.ctx.fillStyle = '#8e44ad';
                        this.ctx.fillRect(px + 5, py + 5, this.tileSize - 10, this.tileSize - 10);
                        this.ctx.fillStyle = '#fff';
                        this.ctx.font = `bold ${this.tileSize * 0.5}px Arial`;
                        this.ctx.textAlign = 'center';
                        this.ctx.textBaseline = 'middle';
                        this.ctx.fillText('🔒', px + this.tileSize/2, py + this.tileSize/2);
                    } else {
                        this.ctx.fillStyle = '#27ae60';
                        this.ctx.globalAlpha = 0.5;
                        this.ctx.fillRect(px + 5, py + 15, this.tileSize - 10, this.tileSize - 30);
                        this.ctx.globalAlpha = 1;
                    }
                });
                
                // Draw exit
                const ex = this.exitX * this.tileSize;
                const ey = this.exitY * this.tileSize;
                this.ctx.fillStyle = '#f39c12';
                this.ctx.beginPath();
                this.ctx.arc(ex + this.tileSize/2, ey + this.tileSize/2, this.tileSize * 0.35, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.fillStyle = '#fff';
                this.ctx.font = `bold ${this.tileSize * 0.3}px Arial`;
                this.ctx.textAlign = 'center';
                this.ctx.fillText(this.t('exitLabel'), ex + this.tileSize/2, ey - this.tileSize * 0.2);
                
                // Draw particles
                this.particles.draw(this.ctx);
                
                // Draw player
                const px = this.player.x * this.tileSize + this.tileSize/2;
                const py = this.player.y * this.tileSize + this.tileSize/2;
                this.ctx.fillStyle = '#3498db';
                this.ctx.beginPath();
                this.ctx.arc(px, py, this.tileSize * 0.3, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.fillStyle = '#2980b9';
                this.ctx.beginPath();
                this.ctx.arc(px, py, this.tileSize * 0.2, 0, Math.PI * 2);
                this.ctx.fill();
                
                // Player eyes
                this.ctx.fillStyle = '#fff';
                this.ctx.fillRect(px - this.tileSize * 0.1, py - this.tileSize * 0.1, this.tileSize * 0.08, this.tileSize * 0.08);
                this.ctx.fillRect(px + this.tileSize * 0.02, py - this.tileSize * 0.1, this.tileSize * 0.08, this.tileSize * 0.08);
                
                this.ctx.restore();
            }

            animate(timestamp) {
                const deltaTime = timestamp - this.lastTime;
                this.lastTime = timestamp;
                
                this.update(deltaTime);
                this.draw();
                
                requestAnimationFrame(this.animate);
            }
        }

        // Initialize game
        const game = new QuizAdventure();
        window.game = game;
    
