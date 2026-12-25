
/* =========================================
   FR. MOVIES 2.0
   NO API - NO BACKEND - NO API KEY
========================================= */


/* 1. MOVIE DATABASE

   Format:
   title, language, year, genre, director,
   cast, rating, description, poster colour,
   poster symbol

========================================= */

const movies = [

    // =====================================
    // TELUGU MOVIES
    // =====================================

    {
        id: 1,
        title: "Ee Nagaraniki Emaindi",
        language: "Telugu",
        year: 2018,
        genre: "Comedy",
        director: "Tharun Bhascker",
        cast: "Vishwak Sen, Sushanth Reddy, Abhinav Gomatam",
        rating: 9.5,
        symbol: "🎬",
        color: "linear-gradient(145deg,#163a42,#0b151d,#b66e35)",
        description: "Four childhood friends reunite for an unexpected journey. A hilarious and heartfelt story about friendship, dreams, filmmaking and growing up."
    },

    {
        id: 2,
        title: "Saptasagaradaache Ello",
        language: "Telugu",
        year: 2023,
        genre: "Romance",
        director: "Hemanth M. Rao",
        cast: "Rakshit Shetty, Rukmini Vasanth",
        rating: 9.5,
        symbol: "🌊",
        color: "linear-gradient(145deg,#123b59,#071b30,#b58c66)",
        description: "A deeply emotional romantic drama about love, separation, sacrifice and the distance between two hearts. A poetic cinematic experience."
    },

    {
        id: 3,
        title: "Anand",
        language: "Telugu",
        year: 2004,
        genre: "Romance",
        director: "Sekhar Kammula",
        cast: "Raja, Kamalinee Mukherjee",
        rating: 9.3,
        symbol: "🌸",
        color: "linear-gradient(145deg,#73513a,#b98957,#253a32)",
        description: "A gentle romantic story about an independent woman and a thoughtful man. A beautiful film about self-respect, simplicity and love."
    },

    {
        id: 4,
        title: "Sri Anjaneyam",
        language: "Telugu",
        year: 2004,
        genre: "Fantasy",
        director: "Krishna Vamsi",
        cast: "Nithiin, Charmme Kaur, Prakash Raj",
        rating: 8.8,
        symbol: "🙏",
        color: "linear-gradient(145deg,#9a4b15,#e4a23c,#391b17)",
        description: "A devotional fantasy drama centred around faith, courage and the presence of Lord Hanuman in a young man's life."
    },

    {
        id: 5,
        title: "Godavari",
        language: "Telugu",
        year: 2006,
        genre: "Romance",
        director: "Sekhar Kammula",
        cast: "Sumanth, Kamalinee Mukherjee",
        rating: 9.4,
        symbol: "🚢",
        color: "linear-gradient(145deg,#245e67,#5caa9c,#1b3444)",
        description: "A refreshing romantic journey on the Godavari river. Beautiful conversations, scenic landscapes and a lovely exploration of relationships."
    },

    {
        id: 6,
        title: "Pelli Choopulu",
        language: "Telugu",
        year: 2016,
        genre: "Romance",
        director: "Tharun Bhascker",
        cast: "Vijay Deverakonda, Ritu Varma",
        rating: 9.2,
        symbol: "☕",
        color: "linear-gradient(145deg,#543b2c,#ba8758,#1b302d)",
        description: "Two strangers meet through an arranged marriage proposal and discover an unexpected partnership while chasing their ambitions."
    },

    {
        id: 7,
        title: "Jersey",
        language: "Telugu",
        year: 2019,
        genre: "Drama",
        director: "Gowtam Tinnanuri",
        cast: "Nani, Shraddha Srinath, Ronit Kamra",
        rating: 9.6,
        symbol: "🏏",
        color: "linear-gradient(145deg,#162c4e,#496783,#10151f)",
        description: "A former cricketer attempts an unlikely comeback, driven by personal promises and the desire to make his son proud."
    },

    {
        id: 8,
        title: "C/O Kancharapalem",
        language: "Telugu",
        year: 2018,
        genre: "Drama",
        director: "Venkatesh Maha",
        cast: "Subba Rao, Radha Bessy, Kesava Karri",
        rating: 9.6,
        symbol: "🏘️",
        color: "linear-gradient(145deg,#6c4939,#c28b5d,#243b4c)",
        description: "Four interconnected love stories unfold in a small coastal neighbourhood, celebrating ordinary people and extraordinary emotions."
    },

    {
        id: 9,
        title: "Hi Nanna",
        language: "Telugu",
        year: 2023,
        genre: "Drama",
        director: "Shouryuv",
        cast: "Nani, Mrunal Thakur, Kiara Khanna",
        rating: 9.0,
        symbol: "💌",
        color: "linear-gradient(145deg,#6e536a,#c78d9a,#273b4b)",
        description: "A father and daughter share a beautiful bond. Their lives change as a mysterious story reveals the importance of love and family."
    },

    {
        id: 10,
        title: "Sita Ramam",
        language: "Telugu",
        year: 2022,
        genre: "Romance",
        director: "Hanu Raghavapudi",
        cast: "Dulquer Salmaan, Mrunal Thakur, Rashmika Mandanna",
        rating: 9.5,
        symbol: "✉️",
        color: "linear-gradient(145deg,#374b4b,#b28a64,#482f3b)",
        description: "An unanswered letter connects two lives across time. A visually beautiful romantic drama about promises, longing and devotion."
    },

    {
        id: 11,
        title: "Ante Sundaraniki",
        language: "Telugu",
        year: 2022,
        genre: "Comedy",
        director: "Vivek Athreya",
        cast: "Nani, Nazriya Nazim",
        rating: 9.0,
        symbol: "🎭",
        color: "linear-gradient(145deg,#465b79,#9a6986,#392b36)",
        description: "Two people from different backgrounds create an elaborate story to convince their families. A charming comedy about love and identity."
    },

    {
        id: 12,
        title: "Ala Modalaindi",
        language: "Telugu",
        year: 2011,
        genre: "Romance",
        director: "Nandini Reddy",
        cast: "Nani, Nithya Menen",
        rating: 8.9,
        symbol: "❤️",
        color: "linear-gradient(145deg,#a24e53,#d69b73,#422c3e)",
        description: "An unusual first meeting leads to a playful romantic journey full of unexpected turns and memorable moments."
    },

    {
        id: 13,
        title: "Mahanati",
        language: "Telugu",
        year: 2018,
        genre: "Drama",
        director: "Nag Ashwin",
        cast: "Keerthy Suresh, Dulquer Salmaan, Samantha",
        rating: 9.4,
        symbol: "🎞️",
        color: "linear-gradient(145deg,#6e4033,#c69a63,#342d39)",
        description: "A biographical drama celebrating the extraordinary career and personal journey of legendary actress Savitri."
    },

    {
        id: 14,
        title: "Rangasthalam",
        language: "Telugu",
        year: 2018,
        genre: "Drama",
        director: "Sukumar",
        cast: "Ram Charan, Samantha Ruth Prabhu, Aadhi",
        rating: 9.2,
        symbol: "🌾",
        color: "linear-gradient(145deg,#35472b,#9a723e,#34241e)",
        description: "In a rural village, a determined young man challenges an oppressive local system. A powerful story of courage and justice."
    },

    {
        id: 15,
        title: "Arjun Reddy",
        language: "Telugu",
        year: 2017,
        genre: "Romance",
        director: "Sandeep Reddy Vanga",
        cast: "Vijay Deverakonda, Shalini Pandey",
        rating: 8.6,
        symbol: "🩺",
        color: "linear-gradient(145deg,#3c2930,#804b45,#15171e)",
        description: "An intense romantic drama following a brilliant but impulsive medical student through love, conflict and personal consequences."
    },

    {
        id: 16,
        title: "Eega",
        language: "Telugu",
        year: 2012,
        genre: "Fantasy",
        director: "S. S. Rajamouli",
        cast: "Sudeep, Nani, Samantha Ruth Prabhu",
        rating: 9.1,
        symbol: "🪰",
        color: "linear-gradient(145deg,#183e30,#729b4c,#1d2420)",
        description: "A unique fantasy revenge story that turns an unlikely little creature into the hero of an extraordinary adventure."
    },

    {
        id: 17,
        title: "Raja Rani",
        language: "Telugu",
        year: 2013,
        genre: "Romance",
        director: "Atlee",
        cast: "Arya, Nayanthara, Jai, Nazriya",
        rating: 8.8,
        symbol: "👑",
        color: "linear-gradient(145deg,#513747,#a76b72,#242c3d)",
        description: "Two people enter a marriage carrying memories of their past. Slowly, they discover how understanding can create a new beginning."
    },

    {
        id: 18,
        title: "Oohalu Gusagusalade",
        language: "Telugu",
        year: 2014,
        genre: "Romance",
        director: "Srinivas Avasarala",
        cast: "Naga Shaurya, Rashi Khanna",
        rating: 8.8,
        symbol: "🌷",
        color: "linear-gradient(145deg,#634d60,#c18e8c,#303b46)",
        description: "A light-hearted romantic comedy involving a television newsreader, his boss and a charming relationship full of misunderstandings."
    },

    {
        id: 19,
        title: "Brochevarevarura",
        language: "Telugu",
        year: 2019,
        genre: "Thriller",
        director: "Vivek Athreya",
        cast: "Sree Vishnu, Nivetha Thomas, Priyadarshi",
        rating: 9.0,
        symbol: "🕵️",
        color: "linear-gradient(145deg,#263d58,#60788d,#18232d)",
        description: "Three friends get involved in a strange situation that turns into a clever mix of mystery, humour and suspense."
    },

    {
        id: 20,
        title: "Agent Sai Srinivasa Athreya",
        language: "Telugu",
        year: 2019,
        genre: "Mystery",
        director: "Swaroop RSJ",
        cast: "Naveen Polishetty, Shruti Sharma",
        rating: 9.2,
        symbol: "🔍",
        color: "linear-gradient(145deg,#252c38,#53616b,#94734e)",
        description: "An enthusiastic small-town detective takes up an unusual case and discovers a mystery much bigger than he expected."
    },

    {
        id: 21,
        title: "Lucky Baskhar",
        language: "Telugu",
        year: 2024,
        genre: "Thriller",
        director: "Venky Atluri",
        cast: "Dulquer Salmaan, Meenakshi Chaudhary",
        rating: 9.1,
        symbol: "💰",
        color: "linear-gradient(145deg,#443522,#b48c43,#202c31)",
        description: "A middle-class bank employee becomes involved in a world of financial ambition, unexpected opportunities and risky decisions."
    },

    {
        id: 22,
        title: "Balagam",
        language: "Telugu",
        year: 2023,
        genre: "Drama",
        director: "Venu Yeldandi",
        cast: "Priyadarshi, Kavya Kalyanram",
        rating: 9.2,
        symbol: "🏡",
        color: "linear-gradient(145deg,#645039,#a88a5a,#283b2c)",
        description: "A village family comes together after a death. Their disagreements and emotions reveal the meaning of relationships and traditions."
    },

    {
        id: 23,
        title: "Mathu Vadalara",
        language: "Telugu",
        year: 2019,
        genre: "Comedy",
        director: "Ritesh Rana",
        cast: "Sri Simha, Naresh Agastya, Satya",
        rating: 8.8,
        symbol: "🧩",
        color: "linear-gradient(145deg,#34304f,#7e4b72,#20212c)",
        description: "A young delivery worker tries to solve a personal problem but gets caught in an increasingly ridiculous chain of events."
    },

    {
        id: 24,
        title: "Awe",
        language: "Telugu",
        year: 2018,
        genre: "Mystery",
        director: "Prasanth Varma",
        cast: "Kajal Aggarwal, Nithya Menen, Regina Cassandra",
        rating: 8.7,
        symbol: "🌀",
        color: "linear-gradient(145deg,#243c57,#805a85,#29233c)",
        description: "Different characters and seemingly unrelated stories come together in an unusual psychological mystery."
    },

    {
        id: 25,
        title: "Kshanam",
        language: "Telugu",
        year: 2016,
        genre: "Thriller",
        director: "Ravikanth Perepu",
        cast: "Adivi Sesh, Adah Sharma, Anasuya",
        rating: 9.0,
        symbol: "⏳",
        color: "linear-gradient(145deg,#263c4b,#526878,#182029)",
        description: "A man returns to help an old friend find her missing child. The investigation slowly reveals an unsettling mystery."
    },

    {
        id: 26,
        title: "Virupaksha",
        language: "Telugu",
        year: 2023,
        genre: "Horror",
        director: "Karthik Dandu",
        cast: "Sai Dharam Tej, Samyuktha",
        rating: 8.7,
        symbol: "🌑",
        color: "linear-gradient(145deg,#203b32,#596346,#111c20)",
        description: "A mysterious series of events troubles a remote village. An outsider attempts to uncover the secrets behind its fear."
    },

    {
        id: 27,
        title: "Karthikeya",
        language: "Telugu",
        year: 2014,
        genre: "Mystery",
        director: "Chandoo Mondeti",
        cast: "Nikhil Siddhartha, Swathi Reddy",
        rating: 8.6,
        symbol: "🛕",
        color: "linear-gradient(145deg,#3d493b,#9a8152,#292d29)",
        description: "A medical student investigates mysterious happenings connected to an ancient temple and its unexplained traditions."
    },

    {
        id: 28,
        title: "Sammohanam",
        language: "Telugu",
        year: 2018,
        genre: "Romance",
        director: "Mohan Krishna Indraganti",
        cast: "Sudheer Babu, Aditi Rao Hydari",
        rating: 8.7,
        symbol: "🎨",
        color: "linear-gradient(145deg,#4b4056,#a87c87,#35464b)",
        description: "A children's illustrator meets a film actress and discovers a different world of emotions, dreams and relationships."
    },

    {
        id: 29,
        title: "Shyam Singha Roy",
        language: "Telugu",
        year: 2021,
        genre: "Romance",
        director: "Rahul Sankrityan",
        cast: "Nani, Sai Pallavi, Krithi Shetty",
        rating: 8.8,
        symbol: "📜",
        color: "linear-gradient(145deg,#3f3542,#a36b58,#252b37)",
        description: "A filmmaker discovers a connection to another lifetime through an extraordinary story of love, art and courage."
    },

    {
        id: 30,
        title: "Jathi Ratnalu",
        language: "Telugu",
        year: 2021,
        genre: "Comedy",
        director: "Anudeep KV",
        cast: "Naveen Polishetty, Rahul Ramakrishna, Priyadarshi",
        rating: 8.7,
        symbol: "😂",
        color: "linear-gradient(145deg,#536b3b,#b1a14d,#37302b)",
        description: "Three innocent friends travel to the city in search of a better life, only to find themselves in hilarious trouble."
    },


    // =====================================
    // ENGLISH MOVIES
    // =====================================

    {
        id: 31,
        title: "Interstellar",
        language: "English",
        year: 2014,
        genre: "Sci-Fi",
        director: "Christopher Nolan",
        cast: "Matthew McConaughey, Anne Hathaway",
        rating: 9.8,
        symbol: "🚀",
        color: "linear-gradient(145deg,#132c4b,#657d95,#151923)",
        description: "A group of explorers travel beyond familiar space in search of a future for humanity. An emotional science-fiction journey about time, family and hope."
    },

    {
        id: 32,
        title: "Inception",
        language: "English",
        year: 2010,
        genre: "Sci-Fi",
        director: "Christopher Nolan",
        cast: "Leonardo DiCaprio, Joseph Gordon-Levitt",
        rating: 9.6,
        symbol: "🌀",
        color: "linear-gradient(145deg,#343c54,#73828c,#191e2a)",
        description: "A skilled specialist enters people's dreams to influence their thoughts. A layered thriller exploring dreams, memory and reality."
    },

    {
        id: 33,
        title: "The Prestige",
        language: "English",
        year: 2006,
        genre: "Mystery",
        director: "Christopher Nolan",
        cast: "Hugh Jackman, Christian Bale, Michael Caine",
        rating: 9.6,
        symbol: "🎩",
        color: "linear-gradient(145deg,#222a38,#655b55,#16181d)",
        description: "Two rival magicians become consumed by competition as they attempt to create the ultimate stage illusion."
    },

    {
        id: 34,
        title: "The Shawshank Redemption",
        language: "English",
        year: 1994,
        genre: "Drama",
        director: "Frank Darabont",
        cast: "Tim Robbins, Morgan Freeman",
        rating: 9.8,
        symbol: "🕊️",
        color: "linear-gradient(145deg,#3e4d52,#9b875f,#202c32)",
        description: "An unlikely friendship grows inside a prison. A timeless drama about patience, hope, dignity and the human spirit."
    },

    {
        id: 35,
        title: "Good Will Hunting",
        language: "English",
        year: 1997,
        genre: "Drama",
        director: "Gus Van Sant",
        cast: "Matt Damon, Robin Williams, Ben Affleck",
        rating: 9.4,
        symbol: "📚",
        color: "linear-gradient(145deg,#33433e,#8b795c,#252b29)",
        description: "A young man with exceptional mathematical talent struggles to understand himself, his past and the possibilities ahead."
    },

    {
        id: 36,
        title: "The Green Mile",
        language: "English",
        year: 1999,
        genre: "Fantasy",
        director: "Frank Darabont",
        cast: "Tom Hanks, Michael Clarke Duncan",
        rating: 9.6,
        symbol: "✨",
        color: "linear-gradient(145deg,#334c3d,#809269,#272e29)",
        description: "A prison guard encounters an unusual inmate whose presence changes the lives of everyone around him."
    },

    {
        id: 37,
        title: "The Truman Show",
        language: "English",
        year: 1998,
        genre: "Drama",
        director: "Peter Weir",
        cast: "Jim Carrey, Laura Linney",
        rating: 9.4,
        symbol: "📺",
        color: "linear-gradient(145deg,#345a65,#8ba5a0,#303b44)",
        description: "A seemingly ordinary man begins to question his perfectly arranged world and the truth behind his everyday life."
    },

    {
        id: 38,
        title: "Forrest Gump",
        language: "English",
        year: 1994,
        genre: "Drama",
        director: "Robert Zemeckis",
        cast: "Tom Hanks, Robin Wright",
        rating: 9.6,
        symbol: "🪶",
        color: "linear-gradient(145deg,#496447,#c09a61,#344336)",
        description: "Through a series of remarkable events, a kind-hearted man experiences friendship, love and important moments in history."
    },

    {
        id: 39,
        title: "The Dark Knight",
        language: "English",
        year: 2008,
        genre: "Action",
        director: "Christopher Nolan",
        cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
        rating: 9.7,
        symbol: "🦇",
        color: "linear-gradient(145deg,#1d2734,#56616a,#11151b)",
        description: "A city faces a new kind of criminal challenge, forcing its masked protector to confront difficult moral choices."
    },

    {
        id: 40,
        title: "Fight Club",
        language: "English",
        year: 1999,
        genre: "Drama",
        director: "David Fincher",
        cast: "Brad Pitt, Edward Norton, Helena Bonham Carter",
        rating: 9.3,
        symbol: "🥊",
        color: "linear-gradient(145deg,#4d292a,#a05c45,#171a22)",
        description: "An office worker meets an unpredictable stranger and becomes involved in a secret underground movement."
    },

    {
        id: 41,
        title: "Shutter Island",
        language: "English",
        year: 2010,
        genre: "Mystery",
        director: "Martin Scorsese",
        cast: "Leonardo DiCaprio, Mark Ruffalo",
        rating: 9.4,
        symbol: "🌫️",
        color: "linear-gradient(145deg,#293c50,#657e85,#1d2836)",
        description: "Two investigators travel to a remote island to examine a mysterious disappearance. Nothing is quite as it first appears."
    },

    {
        id: 42,
        title: "The Sixth Sense",
        language: "English",
        year: 1999,
        genre: "Mystery",
        director: "M. Night Shyamalan",
        cast: "Bruce Willis, Haley Joel Osment",
        rating: 9.2,
        symbol: "👁️",
        color: "linear-gradient(145deg,#4e252c,#9e625d,#1d2029)",
        description: "A child psychologist works with a troubled young boy whose unusual experiences lead to a deeply memorable mystery."
    },

    {
        id: 43,
        title: "The Pursuit of Happyness",
        language: "English",
        year: 2006,
        genre: "Drama",
        director: "Gabriele Muccino",
        cast: "Will Smith, Jaden Smith",
        rating: 9.5,
        symbol: "🌅",
        color: "linear-gradient(145deg,#725b41,#d6a56a,#34373b)",
        description: "A father faces difficult circumstances while working towards a better future for himself and his young son."
    },

    {
        id: 44,
        title: "Whiplash",
        language: "English",
        year: 2014,
        genre: "Drama",
        director: "Damien Chazelle",
        cast: "Miles Teller, J.K. Simmons",
        rating: 9.5,
        symbol: "🥁",
        color: "linear-gradient(145deg,#602b27,#b46b47,#17171c)",
        description: "An ambitious young drummer enters an intense musical training environment, where talent, discipline and ambition collide."
    },

    {
        id: 45,
        title: "La La Land",
        language: "English",
        year: 2016,
        genre: "Romance",
        director: "Damien Chazelle",
        cast: "Ryan Gosling, Emma Stone",
        rating: 9.2,
        symbol: "🎹",
        color: "linear-gradient(145deg,#4d4275,#c58d85,#252c47)",
        description: "Two ambitious artists fall in love while pursuing their dreams in Los Angeles. A colourful musical about love and ambition."
    },

    {
        id: 46,
        title: "Eternal Sunshine of the Spotless Mind",
        language: "English",
        year: 2004,
        genre: "Romance",
        director: "Michel Gondry",
        cast: "Jim Carrey, Kate Winslet",
        rating: 9.4,
        symbol: "❄️",
        color: "linear-gradient(145deg,#375b68,#8ba6a7,#343c53)",
        description: "Two former lovers undergo an unusual procedure that raises questions about memories, heartbreak and the meaning of love."
    },

    {
        id: 47,
        title: "About Time",
        language: "English",
        year: 2013,
        genre: "Romance",
        director: "Richard Curtis",
        cast: "Domhnall Gleeson, Rachel McAdams",
        rating: 9.4,
        symbol: "⌛",
        color: "linear-gradient(145deg,#52664d,#bd9971,#333d40)",
        description: "A young man discovers an unusual family ability and learns that the best moments in life are often the simplest ones."
    },

    {
        id: 48,
        title: "Interstellar",
        language: "English",
        year: 2014,
        genre: "Sci-Fi",
        director: "Christopher Nolan",
        cast: "Matthew McConaughey, Anne Hathaway",
        rating: 9.8,
        symbol: "🌌",
        color: "linear-gradient(145deg,#1b3154,#8a8178,#111827)",
        description: "An emotional journey across space that explores humanity, time, family and the search for a new home."
    },

    {
        id: 49,
        title: "Arrival",
        language: "English",
        year: 2016,
        genre: "Sci-Fi",
        director: "Denis Villeneuve",
        cast: "Amy Adams, Jeremy Renner",
        rating: 9.3,
        symbol: "👽",
        color: "linear-gradient(145deg,#394e56,#859b98,#202d38)",
        description: "A linguist is asked to communicate with mysterious visitors, opening an extraordinary story about language, time and connection."
    },

    {
        id: 50,
        title: "The Martian",
        language: "English",
        year: 2015,
        genre: "Sci-Fi",
        director: "Ridley Scott",
        cast: "Matt Damon, Jessica Chastain",
        rating: 9.2,
        symbol: "🪐",
        color: "linear-gradient(145deg,#783d2d,#d58b57,#322b28)",
        description: "An astronaut must use creativity and scientific thinking to survive an unexpected situation far from Earth."
    },

    {
        id: 51,
        title: "The Grand Budapest Hotel",
        language: "English",
        year: 2014,
        genre: "Comedy",
        director: "Wes Anderson",
        cast: "Ralph Fiennes, Tony Revolori",
        rating: 9.2,
        symbol: "🏨",
        color: "linear-gradient(145deg,#a35c75,#e2b0a0,#574056)",
        description: "An eccentric hotel concierge and his young assistant become involved in a colourful adventure involving a valuable painting."
    },

    {
        id: 52,
        title: "The Secret Life of Walter Mitty",
        language: "English",
        year: 2013,
        genre: "Adventure",
        director: "Ben Stiller",
        cast: "Ben Stiller, Kristen Wiig",
        rating: 9.1,
        symbol: "🏔️",
        color: "linear-gradient(145deg,#315d69,#8fa79b,#344c42)",
        description: "A quiet office worker steps beyond his familiar routine and discovers the world through a remarkable journey."
    },

    {
        id: 53,
        title: "The Imitation Game",
        language: "English",
        year: 2014,
        genre: "Drama",
        director: "Morten Tyldum",
        cast: "Benedict Cumberbatch, Keira Knightley",
        rating: 9.3,
        symbol: "💻",
        color: "linear-gradient(145deg,#35424c,#8c8370,#272c35)",
        description: "A brilliant mathematician and his team work on a challenging wartime codebreaking project in a story of intelligence and perseverance."
    },

    {
        id: 54,
        title: "The Social Network",
        language: "English",
        year: 2010,
        genre: "Drama",
        director: "David Fincher",
        cast: "Jesse Eisenberg, Andrew Garfield",
        rating: 9.2,
        symbol: "💻",
        color: "linear-gradient(145deg,#183a50,#557c91,#151c29)",
        description: "A college project grows into a global social platform, bringing ambition, innovation and complicated friendships into focus."
    },

    {
        id: 55,
        title: "The Terminal",
        language: "English",
        year: 2004,
        genre: "Comedy",
        director: "Steven Spielberg",
        cast: "Tom Hanks, Catherine Zeta-Jones",
        rating: 9.0,
        symbol: "✈️",
        color: "linear-gradient(145deg,#415c71,#b9a178,#293947)",
        description: "A traveller finds himself unexpectedly living in an airport terminal, where he builds friendships and finds unexpected happiness."
    },

    {
        id: 56,
        title: "Life of Pi",
        language: "English",
        year: 2012,
        genre: "Adventure",
        director: "Ang Lee",
        cast: "Suraj Sharma, Irrfan Khan",
        rating: 9.3,
        symbol: "🐅",
        color: "linear-gradient(145deg,#1b6370,#65a5a0,#d19c60)",
        description: "A young man survives an extraordinary ocean journey alongside a Bengal tiger, in a visually stunning story of faith and survival."
    },

    {
        id: 57,
        title: "The Shawshank Redemption",
        language: "English",
        year: 1994,
        genre: "Drama",
        director: "Frank Darabont",
        cast: "Tim Robbins, Morgan Freeman",
        rating: 9.8,
        symbol: "🕊️",
        color: "linear-gradient(145deg,#293f50,#8a8c76,#1c252e)",
        description: "An enduring story of friendship and hope, set within a prison where two men form an unforgettable bond."
    },

    {
        id: 58,
        title: "Knives Out",
        language: "English",
        year: 2019,
        genre: "Mystery",
        director: "Rian Johnson",
        cast: "Daniel Craig, Ana de Armas, Chris Evans",
        rating: 9.2,
        symbol: "🔪",
        color: "linear-gradient(145deg,#384d3f,#b09a70,#34302b)",
        description: "A detective investigates a wealthy family's mysterious gathering and uncovers a clever web of secrets and conflicting stories."
    },

    {
        id: 59,
        title: "The Theory of Everything",
        language: "English",
        year: 2014,
        genre: "Drama",
        director: "James Marsh",
        cast: "Eddie Redmayne, Felicity Jones",
        rating: 9.2,
        symbol: "🌌",
        color: "linear-gradient(145deg,#36434e,#b1a18a,#30333a)",
        description: "A biographical drama following physicist Stephen Hawking, his scientific work and his personal relationship with Jane."
    },

    {
        id: 60,
        title: "The Before Trilogy",
        language: "English",
        year: 1995,
        genre: "Romance",
        director: "Richard Linklater",
        cast: "Ethan Hawke, Julie Delpy",
        rating: 9.5,
        symbol: "🌙",
        color: "linear-gradient(145deg,#4b4459,#a78378,#252b37)",
        description: "A series of intimate conversations follows two people across different stages of life, exploring love, time and human connection."
    }

];


/* =========================================
   2. WEBSITE STATE
========================================= */

const movieGrid = document.getElementById("movieGrid");

const searchInput = document.getElementById("searchInput");

const languageFilter = document.getElementById("languageFilter");

const genreFilter = document.getElementById("genreFilter");

const movieCount = document.getElementById("movieCount");

const statusMessage = document.getElementById("statusMessage");

const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("movieModal");

let currentSort = "featured";

let currentMovieList = [...movies];


/* =========================================
   3. SAFE TEXT HANDLING
========================================= */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"

    })[char]);

}


/* =========================================
   4. POSTER GENERATOR
========================================= */

function createPoster(movie, extraClass = "") {

    const languageLabel =
        movie.language === "Telugu"
            ? "TELUGU CINEMA"
            : "WORLD CINEMA";

    return `

        <div class="movie-poster ${extraClass}"
             style="--poster-color:${escapeHTML(movie.color)}">

            <div class="poster-top">

                <span>FR. MOVIES</span>

            </div>

            <span class="poster-language">
                ${languageLabel}
            </span>

            <span class="poster-rating">
                ★ ${Number(movie.rating).toFixed(1)}
            </span>

            <div class="poster-symbol">
                ${escapeHTML(movie.symbol)}
            </div>

            <div class="poster-bottom">

                <div class="poster-title">
                    ${escapeHTML(movie.title)}
                </div>

                <span class="poster-year">
                    ${movie.year} · ${escapeHTML(movie.genre.toUpperCase())}
                </span>

            </div>

            <div class="poster-hover">
                <span>VIEW DETAILS ↗</span>
            </div>

        </div>

    `;

}


/* =========================================
   5. LOAD GENRES
========================================= */

function loadGenres() {

    const allGenres = [
        ...new Set(movies.map(movie => movie.genre))
    ].sort();

    allGenres.forEach(genre => {

        const option = document.createElement("option");

        option.value = genre;

        option.textContent = genre;

        genreFilter.appendChild(option);

    });

}


/* =========================================
   6. GET FILTERED MOVIES
========================================= */

function getFilteredMovies() {

    const searchTerm =
        searchInput.value.trim().toLowerCase();

    const language = languageFilter.value;

    const genre = genreFilter.value;

    let result = movies.filter(movie => {

        const searchableText = [

            movie.title,
            movie.director,
            movie.cast,
            movie.genre,
            movie.language,
            movie.description

        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(searchTerm);

        const matchesLanguage =
            language === "all" ||
            movie.language === language;

        const matchesGenre =
            genre === "all" ||
            movie.genre === genre;

        return (
            matchesSearch &&
            matchesLanguage &&
            matchesGenre
        );

    });


    /* SORTING */

    if (currentSort === "rating") {

        result.sort((a, b) => b.rating - a.rating);

    } else if (currentSort === "year") {

        result.sort((a, b) => b.year - a.year);

    } else {

        result.sort((a, b) => a.id - b.id);

    }

    return result;

}


/* =========================================
   7. DISPLAY MOVIES
========================================= */

function displayMovies() {

    const filteredMovies = getFilteredMovies();

    currentMovieList = filteredMovies;

    movieGrid.innerHTML = "";

    movieCount.textContent = filteredMovies.length;

    emptyState.hidden = filteredMovies.length !== 0;

    movieGrid.hidden = filteredMovies.length === 0;

    if (filteredMovies.length === 0) {

        statusMessage.textContent = "No matching movies found.";

        return;

    }

    statusMessage.textContent =
        `Showing ${filteredMovies.length} movies from our collection.`;

    filteredMovies.forEach((movie, index) => {

        const card = document.createElement("article");

        card.className = "movie-card";

        card.tabIndex = 0;

        card.setAttribute("role", "button");

        card.setAttribute(
            "aria-label",
            `View details of ${movie.title}`
        );

        card.innerHTML = `

            ${createPoster(movie)}

            <h3>${escapeHTML(movie.title)}</h3>

            <p class="movie-subtitle">

                ${movie.year} · ${escapeHTML(movie.language)} ·
                ${escapeHTML(movie.genre)}

            </p>

            <p class="card-rating">
                ★ ${movie.rating.toFixed(1)} / 10
                <span style="color:#858791;font-weight:400">
                    · Fr. score
                </span>
            </p>

        `;

        card.style.animationDelay =
            `${Math.min(index * 0.025, 0.4)}s`;

        card.addEventListener("click", () => {

            showMovieDetails(movie.id);

        });

        card.addEventListener("keydown", event => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                showMovieDetails(movie.id);

            }

        });

        movieGrid.appendChild(card);

    });

}


/* =========================================
   8. SEARCH
========================================= */

function searchMovies() {

    displayMovies();

}

searchInput.addEventListener("input", searchMovies);

document.getElementById("searchButton")
    .addEventListener("click", searchMovies);


/* =========================================
   9. FILTER EVENTS
========================================= */

languageFilter.addEventListener("change", displayMovies);

genreFilter.addEventListener("change", displayMovies);


/* =========================================
   10. SORT BUTTONS
========================================= */

document.querySelectorAll(".quick-filter")
    .forEach(button => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".quick-filter")
                .forEach(item => {

                    item.classList.remove("active");

                });

            button.classList.add("active");

            currentSort = button.dataset.sort;

            displayMovies();

        });

    });


/* =========================================
   11. MOVIE DETAILS
========================================= */

function showMovieDetails(id) {

    const movie = movies.find(item => item.id === Number(id));

    if (!movie) return;

    const number = String(movie.id).padStart(2, "0");

    document.getElementById("modalNumber").textContent =
        number;

    document.getElementById("modalPosterTitle").textContent =
        movie.title;

    document.getElementById("modalPosterLanguage").textContent =
        movie.language.toUpperCase() + " CINEMA";

    document.getElementById("modalPoster").style.setProperty(
        "--poster-color",
        movie.color
    );

    document.getElementById("modalCategory").textContent =
        `${movie.language.toUpperCase()} CINEMA · FR. COLLECTION`;

    document.getElementById("modalTitle").textContent =
        movie.title;

    document.getElementById("modalMeta").textContent =
        `${movie.year} · ${movie.language} · ${movie.genre}`;

    document.getElementById("modalRating").textContent =
        `★ ${movie.rating.toFixed(1)} / 10 · FR. EDITORIAL SCORE`;

    document.getElementById("modalOverview").textContent =
        movie.description;

    document.getElementById("modalDirector").textContent =
        movie.director;

    document.getElementById("modalCast").textContent =
        movie.cast;

    document.getElementById("modalGenres").innerHTML = `

        <span>${escapeHTML(movie.genre)}</span>

        <span>${escapeHTML(movie.language)}</span>

        <span>${movie.year}</span>

    `;


    /* TRAILER REDIRECTION */

    const trailerButton =
        document.getElementById("trailerButton");

    const trailerSearch = encodeURIComponent(
        movie.title + " " + movie.year + " official trailer"
    );

    trailerButton.href =
        `https://www.youtube.com/results?search_query=${trailerSearch}`;


    /* OPEN MODAL */

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    document.getElementById("modalClose").focus();

}


/* =========================================
   12. CLOSE MODAL
========================================= */

function closeModal() {

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}

document.getElementById("modalClose")
    .addEventListener("click", closeModal);

document.getElementById("modalDone")
    .addEventListener("click", closeModal);

document.getElementById("modalBackdrop")
    .addEventListener("click", closeModal);

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeModal();

    }

});


/* =========================================
   13. RANDOM RECOMMENDATION
========================================= */

function recommendMovie() {

    const pool = currentMovieList.length
        ? currentMovieList
        : movies;

    const movie = pool[
        Math.floor(Math.random() * pool.length)
    ];

    const result =
        document.getElementById("recommendResult");

    result.innerHTML = `

        <h3>${escapeHTML(movie.title)}</h3>

        ${createPoster(movie)}

        <p style="
            color:#a3a3ad;
            margin:15px 0;
            font-size:13px;
        ">

            ${escapeHTML(movie.language)} ·
            ${movie.year} ·
            ${escapeHTML(movie.genre)}

        </p>

        <button class="primary-button"
                id="recommendDetails">

            Discover This Movie ↗

        </button>

    `;

    document.getElementById("recommendDetails")
        .addEventListener("click", () => {

            showMovieDetails(movie.id);

        });

}

document.getElementById("recommendButton")
    .addEventListener("click", recommendMovie);

document.getElementById("randomHero")
    .addEventListener("click", () => {

        recommendMovie();

        document.getElementById("recommendResult")
            .scrollIntoView({ behavior: "smooth", block: "center" });

    });


/* =========================================
   14. CLEAR FILTERS
========================================= */

function clearFilters() {

    searchInput.value = "";

    languageFilter.value = "all";

    genreFilter.value = "all";

    currentSort = "featured";

    document.querySelectorAll(".quick-filter")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.sort === "featured"
            );

        });

    displayMovies();

}

document.getElementById("clearFilters")
    .addEventListener("click", clearFilters);

document.getElementById("resetSearch")
    .addEventListener("click", clearFilters);


/* =========================================
   15. INITIALIZE WEBSITE
========================================= */

function initializeWebsite() {

    loadGenres();

    displayMovies();

    console.log("Fr. Movies 2.0 successfully loaded.");

    console.log("Total movies:", movies.length);

}

initializeWebsite();


/* =========================================
   END OF FR. MOVIES 2.0
========================================= */
