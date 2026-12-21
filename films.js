const INITIAL_FILMS = [
  {
    "position": 1,
    "id": "tt28490044",
    "title": "Evil Does Not Exist",
    "originalTitle": "Aku wa sonzai shinai",
    "year": 2023,
    "runtime": 106,
    "imdbRating": 7,
    "yourRating": 8,
    "genres": [
      "Drama"
    ],
    "directors": "Ryūsuke Hamaguchi",
    "notes": "",
    "url": "https://www.imdb.com/title/tt28490044/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNmNhMzM2ZjAtNTRlMy00MGQwLWE3MzAtNWVkMWIxZTQ1ODhmXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 2,
    "id": "tt17009710",
    "title": "Anatomy of a Fall",
    "originalTitle": "Anatomie d'une chute",
    "year": 2023,
    "runtime": 151,
    "imdbRating": 7.6,
    "yourRating": 8,
    "genres": [
      "Crime",
      "Drama",
      "Mystery",
      "Thriller"
    ],
    "directors": "Justine Triet",
    "notes": "",
    "url": "https://www.imdb.com/title/tt17009710/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYTk3MjFkZmQtMThiYi00N2JhLTk2YzItZTE5ZGUxZTIyZDVkXkEyXkFqcGc@._V1_QL75_UY562_CR2,0,380,562_.jpg"
  },
  {
    "position": 3,
    "id": "tt14230458",
    "title": "Poor Things",
    "originalTitle": "Poor Things",
    "year": 2023,
    "runtime": 141,
    "imdbRating": 7.7,
    "yourRating": 8,
    "genres": [
      "Comedy",
      "Drama",
      "Romance",
      "Sci-Fi"
    ],
    "directors": "Yorgos Lanthimos",
    "notes": "",
    "url": "https://www.imdb.com/title/tt14230458/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYWU2MjRjZTYtMjVkMS00MTBjLWFiMTAtYmZlYTk1YjkyMWFkXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 4,
    "id": "tt28277817",
    "title": "Bird",
    "originalTitle": "Bird",
    "year": 2024,
    "runtime": 119,
    "imdbRating": 7,
    "yourRating": 9,
    "genres": [
      "Drama"
    ],
    "directors": "Andrea Arnold",
    "notes": "26 May 2024",
    "url": "https://www.imdb.com/title/tt28277817/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMGYzZDI4OTktZWJkZC00NjdiLTlkMjYtMzA1ZTVjMDU2M2FhXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 5,
    "id": "tt15239678",
    "title": "Dune: Part Two",
    "originalTitle": "Dune: Part Two",
    "year": 2024,
    "runtime": 166,
    "imdbRating": 8.4,
    "yourRating": 5,
    "genres": [
      "Action",
      "Adventure",
      "Drama",
      "Sci-Fi"
    ],
    "directors": "Denis Villeneuve",
    "notes": "",
    "url": "https://www.imdb.com/title/tt15239678/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 6,
    "id": "tt19637052",
    "title": "Love Lies Bleeding",
    "originalTitle": "Love Lies Bleeding",
    "year": 2024,
    "runtime": 104,
    "imdbRating": 6.6,
    "yourRating": 7,
    "genres": [
      "Crime",
      "Drama",
      "Mystery",
      "Romance",
      "Thriller"
    ],
    "directors": "Rose Glass",
    "notes": "29 June 2024",
    "url": "https://www.imdb.com/title/tt19637052/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNWUxZTliMDgtOWVkZS00MjkwLWI5ZWUtNTZmMjhlYTFlN2I5XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 7,
    "id": "tt18412256",
    "title": "Alien: Romulus",
    "originalTitle": "Alien: Romulus",
    "year": 2024,
    "runtime": 119,
    "imdbRating": 7.1,
    "yourRating": 7,
    "genres": [
      "Horror",
      "Sci-Fi",
      "Thriller"
    ],
    "directors": "Fede Alvarez",
    "notes": "1 September 2024",
    "url": "https://www.imdb.com/title/tt18412256/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMDU0NjcwOGQtNjNjOS00NzQ3LWIwM2YtYWVmODZjMzQzN2ExXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 8,
    "id": "tt14858658",
    "title": "Blink Twice",
    "originalTitle": "Blink Twice",
    "year": 2024,
    "runtime": 102,
    "imdbRating": 6.5,
    "yourRating": 7,
    "genres": [
      "Mystery",
      "Thriller"
    ],
    "directors": "Zoë Kravitz",
    "notes": "25 August 3024",
    "url": "https://www.imdb.com/title/tt14858658/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMzczYmQ0NTUtMTM5OS00Mzc4LWExZDYtOWE4YjRkOWJkYWRlXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"
  },
  {
    "position": 9,
    "id": "tt25752340",
    "title": "Breaking Point",
    "originalTitle": "Un coup de dés",
    "year": 2023,
    "runtime": 85,
    "imdbRating": 5.2,
    "yourRating": 6,
    "genres": [
      "Drama",
      "Thriller"
    ],
    "directors": "Yvan Attal",
    "notes": "Taught, lean thriller. Straight to the point xxxoo",
    "url": "https://www.imdb.com/title/tt25752340/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMDVjNGQ0NzctZjQyNi00YTlhLWI0MGItMzA5YmIyZDk4NmVlXkEyXkFqcGc@._V1_QL75_UY562_CR7,0,380,562_.jpg"
  },
  {
    "position": 10,
    "id": "tt16426418",
    "title": "Challengers",
    "originalTitle": "Challengers",
    "year": 2024,
    "runtime": 131,
    "imdbRating": 7,
    "yourRating": 7,
    "genres": [
      "Comedy",
      "Drama",
      "Romance",
      "Sport"
    ],
    "directors": "Luca Guadagnino",
    "notes": "Good up to a point .... could have ended 30 minutes earlier xxxoo19 May 2024",
    "url": "https://www.imdb.com/title/tt16426418/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZTcyZGIyODctZGJhOS00MWUyLWI5ZWEtMjg4YzhkMDczMDBhXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 11,
    "id": "tt26446278",
    "title": "The Count of Monte Cristo",
    "originalTitle": "Le Comte de Monte-Cristo",
    "year": 2024,
    "runtime": 178,
    "imdbRating": 7.6,
    "yourRating": 7,
    "genres": [
      "Action",
      "Adventure",
      "Drama",
      "Romance",
      "Thriller"
    ],
    "directors": "Alexandre de La Patellière, Matthieu Delaporte",
    "notes": "Great movie ... long but well engaging xxxoo",
    "url": "https://www.imdb.com/title/tt26446278/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMTY4NTA3ZDYtMWVkYy00MGNkLTlmYzUtODQ5YjZlZTA3YjA5XkEyXkFqcGc@._V1_QL75_UY562_CR17,0,380,562_.jpg"
  },
  {
    "position": 12,
    "id": "tt2049403",
    "title": "Beetlejuice Beetlejuice",
    "originalTitle": "Beetlejuice Beetlejuice",
    "year": 2024,
    "runtime": 105,
    "imdbRating": 6.6,
    "yourRating": 6,
    "genres": [
      "Comedy",
      "Fantasy",
      "Horror"
    ],
    "directors": "Tim Burton",
    "notes": "Loved this film ... really funny xxxxo",
    "url": "https://www.imdb.com/title/tt2049403/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNTQ4Y2MzY2MtYzQyMS00ZTQ3LWIzZGQtNjVjYzgwYzA1MDkzXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 13,
    "id": "tt28607951",
    "title": "Anora",
    "originalTitle": "Anora",
    "year": 2024,
    "runtime": 139,
    "imdbRating": 7.4,
    "yourRating": 7,
    "genres": [
      "Comedy",
      "Drama",
      "Romance"
    ],
    "directors": "Sean Baker",
    "notes": "18 November 2024",
    "url": "https://www.imdb.com/title/tt28607951/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYThiN2M0NTItODRmNC00NDhlLWFiYTgtMWM2YTEyYzI3ZTY1XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 14,
    "id": "tt27490099",
    "title": "Beating Hearts",
    "originalTitle": "L'amour ouf",
    "year": 2024,
    "runtime": 161,
    "imdbRating": 7,
    "yourRating": 7,
    "genres": [
      "Comedy",
      "Crime",
      "Drama",
      "Romance"
    ],
    "directors": "Gilles Lellouche",
    "notes": "3 November 2024",
    "url": "https://www.imdb.com/title/tt27490099/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNjY0NGU4NDMtYWI2ZS00NDE2LWE5MzUtM2UyODUyNmFmN2ZhXkEyXkFqcGc@._V1_QL75_UY562_CR17,0,380,562_.jpg"
  },
  {
    "position": 15,
    "id": "tt11315808",
    "title": "Joker: Folie à Deux",
    "originalTitle": "Joker: Folie à Deux",
    "year": 2024,
    "runtime": 138,
    "imdbRating": 5.2,
    "yourRating": 7,
    "genres": [
      "Drama",
      "Musical",
      "Thriller"
    ],
    "directors": "Todd Phillips",
    "notes": "",
    "url": "https://www.imdb.com/title/tt11315808/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNTRlNmU1NzEtODNkNC00ZGM3LWFmNzQtMjBlMWRiYTcyMGRhXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 16,
    "id": "tt17526714",
    "title": "The Substance",
    "originalTitle": "The Substance",
    "year": 2024,
    "runtime": 141,
    "imdbRating": 7.2,
    "yourRating": 7,
    "genres": [
      "Drama",
      "Horror",
      "Sci-Fi"
    ],
    "directors": "Coralie Fargeat",
    "notes": "15 December 2024",
    "url": "https://www.imdb.com/title/tt17526714/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZDQ1NGE5MGMtYzdlZC00ODExLWJlMDMtNWU4NjA5OWYwMDEwXkEyXkFqcGc@._V1_QL75_UY562_CR2,0,380,562_.jpg"
  },
  {
    "position": 17,
    "id": "tt22694908",
    "title": "My Sunshine",
    "originalTitle": "Boku no ohisama",
    "year": 2024,
    "runtime": 90,
    "imdbRating": 6.9,
    "yourRating": 7,
    "genres": [
      "Drama",
      "Sport"
    ],
    "directors": "Hiroshi Okuyama",
    "notes": "28 December 2024",
    "url": "https://www.imdb.com/title/tt22694908/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZWI0ODFkYWMtYjAxNy00NWQyLWI3NmMtNzhiNDBmYmE3NzIwXkEyXkFqcGc@._V1_QL75_UY562_CR9,0,380,562_.jpg"
  },
  {
    "position": 18,
    "id": "tt13622970",
    "title": "Moana 2",
    "originalTitle": "Moana 2",
    "year": 2024,
    "runtime": 100,
    "imdbRating": 6.3,
    "yourRating": 6,
    "genres": [
      "Animation",
      "Adventure",
      "Comedy",
      "Family",
      "Fantasy",
      "Musical"
    ],
    "directors": "David G. Derrick Jr., Jason Hand, Dana Ledoux Miller",
    "notes": "31 December 2024",
    "url": "https://www.imdb.com/title/tt13622970/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZDUxNThhYTUtYjgxNy00MGQ4LTgzOTEtZjg1YTU5NTcwNThlXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 19,
    "id": "tt12037194",
    "title": "Furiosa: A Mad Max Saga",
    "originalTitle": "Furiosa: A Mad Max Saga",
    "year": 2024,
    "runtime": 148,
    "imdbRating": 7.4,
    "yourRating": 7,
    "genres": [
      "Action",
      "Adventure",
      "Sci-Fi"
    ],
    "directors": "George Miller",
    "notes": "18 January",
    "url": "https://www.imdb.com/title/tt12037194/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNTcwYWE1NTYtOWNiYy00NzY3LWIwY2MtNjJmZDkxNDNmOWE1XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 20,
    "id": "tt14260836",
    "title": "Better Man",
    "originalTitle": "Better Man",
    "year": 2024,
    "runtime": 135,
    "imdbRating": 7.5,
    "yourRating": 7,
    "genres": [
      "Biography",
      "Fantasy",
      "Music",
      "Musical"
    ],
    "directors": "Michael Gracey",
    "notes": "1st Feb 2025",
    "url": "https://www.imdb.com/title/tt14260836/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYWU3YzU0NTItMGVlYi00YTFmLWE5MmQtNjg4ODQ3ZWYyNjRkXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 21,
    "id": "tt32063050",
    "title": "Bridget Jones: Mad About the Boy",
    "originalTitle": "Bridget Jones: Mad About the Boy",
    "year": 2025,
    "runtime": 124,
    "imdbRating": 6.5,
    "yourRating": 6,
    "genres": [
      "Comedy",
      "Drama",
      "Romance"
    ],
    "directors": "Michael Morris",
    "notes": "",
    "url": "https://www.imdb.com/title/tt32063050/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMDdlY2Y2ZWEtYjk4Mi00Yjg3LWFlM2MtMWI1ZjVlNGQ5NTNjXkEyXkFqcGc@._V1_QL75_UX380_CR0,20,380,562_.jpg"
  },
  {
    "position": 22,
    "id": "tt14961016",
    "title": "I'm Still Here",
    "originalTitle": "Ainda Estou Aqui",
    "year": 2024,
    "runtime": 137,
    "imdbRating": 8.1,
    "yourRating": 8,
    "genres": [
      "Biography",
      "Drama",
      "History"
    ],
    "directors": "Walter Salles",
    "notes": "",
    "url": "https://www.imdb.com/title/tt14961016/",
    "poster": "https://m.media-amazon.com/images/M/MV5BM2FjMjBiZjgtZDkyYy00YTRlLTk5N2QtODE2ZWIyYWE0Yzg0XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 23,
    "id": "tt8999762",
    "title": "The Brutalist",
    "originalTitle": "The Brutalist",
    "year": 2024,
    "runtime": 216,
    "imdbRating": 7.2,
    "yourRating": 7,
    "genres": [
      "Drama"
    ],
    "directors": "Brady Corbet",
    "notes": "",
    "url": "https://www.imdb.com/title/tt8999762/",
    "poster": "https://m.media-amazon.com/images/M/MV5BM2U0MWRjZTMtMDVhNC00MzY4LTgwOTktZGQ2MDdiYTI4OWMxXkEyXkFqcGc@._V1_QL75_UX380_CR0,15,380,562_.jpg"
  },
  {
    "position": 24,
    "id": "tt12299608",
    "title": "Mickey 17",
    "originalTitle": "Mickey 17",
    "year": 2025,
    "runtime": 137,
    "imdbRating": 6.7,
    "yourRating": 7,
    "genres": [
      "Adventure",
      "Comedy",
      "Fantasy",
      "Sci-Fi"
    ],
    "directors": "Bong Joon Ho",
    "notes": "",
    "url": "https://www.imdb.com/title/tt12299608/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZGQwYmEzMzktYzBmMy00NmVmLTkyYTUtOTYyZjliZDNhZGVkXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 25,
    "id": "tt30988739",
    "title": "Black Bag",
    "originalTitle": "Black Bag",
    "year": 2025,
    "runtime": 93,
    "imdbRating": 6.7,
    "yourRating": 6,
    "genres": [
      "Drama",
      "Mystery",
      "Romance",
      "Thriller"
    ],
    "directors": "Steven Soderbergh",
    "notes": "",
    "url": "https://www.imdb.com/title/tt30988739/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNzA1OWU4NDMtMDUxMC00NWI4LWJhYjUtYWQ0OGQ5MTc2NDRjXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 26,
    "id": "tt11891850",
    "title": "Hard Truths",
    "originalTitle": "Hard Truths",
    "year": 2024,
    "runtime": 97,
    "imdbRating": 7.1,
    "yourRating": 7,
    "genres": [
      "Comedy",
      "Drama"
    ],
    "directors": "Mike Leigh",
    "notes": "",
    "url": "https://www.imdb.com/title/tt11891850/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZTBmNzBlZGYtMTJjMC00YzdiLWFmOGMtZGQ1OWZjYWUxNjI2XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 27,
    "id": "tt31193180",
    "title": "Sinners",
    "originalTitle": "Sinners",
    "year": 2025,
    "runtime": 137,
    "imdbRating": 7.5,
    "yourRating": 8,
    "genres": [
      "Horror"
    ],
    "directors": "Ryan Coogler",
    "notes": "",
    "url": "https://www.imdb.com/title/tt31193180/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNjIwZWY4ZDEtMmIxZS00NDA4LTg4ZGMtMzUwZTYyNzgxMzk5XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 28,
    "id": "tt20969586",
    "title": "Thunderbolts*",
    "originalTitle": "Thunderbolts*",
    "year": 2025,
    "runtime": 127,
    "imdbRating": 7.1,
    "yourRating": 7,
    "genres": [
      "Action",
      "Adventure",
      "Crime",
      "Drama",
      "Fantasy",
      "Sci-Fi"
    ],
    "directors": "Jake Schreier",
    "notes": "",
    "url": "https://www.imdb.com/title/tt20969586/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNDIzNGUwZmYtODM0Yy00NjA3LTgxOGUtOTY0ZGM5MjBkM2I3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 29,
    "id": "tt16311594",
    "title": "F1: The Movie",
    "originalTitle": "F1",
    "year": 2025,
    "runtime": 155,
    "imdbRating": 7.6,
    "yourRating": 7,
    "genres": [
      "Drama",
      "Sport"
    ],
    "directors": "Joseph Kosinski",
    "notes": "",
    "url": "https://www.imdb.com/title/tt16311594/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNGI0MDI4NjEtOWU3ZS00ODQyLWFhYTgtNGYxM2ZkM2Q2YjE3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 30,
    "id": "tt26581740",
    "title": "Weapons",
    "originalTitle": "Weapons",
    "year": 2025,
    "runtime": 128,
    "imdbRating": 7.4,
    "yourRating": 9,
    "genres": [
      "Horror",
      "Mystery"
    ],
    "directors": "Zach Cregger",
    "notes": "",
    "url": "https://www.imdb.com/title/tt26581740/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_QL75_UY562_CR35,0,380,562_.jpg"
  },
  {
    "position": 31,
    "id": "tt1674782",
    "title": "Karate Kid: Legends",
    "originalTitle": "Karate Kid: Legends",
    "year": 2025,
    "runtime": 94,
    "imdbRating": 6.3,
    "yourRating": 6,
    "genres": [
      "Action",
      "Drama",
      "Family",
      "Sport"
    ],
    "directors": "Jonathan Entwistle",
    "notes": "",
    "url": "https://www.imdb.com/title/tt1674782/",
    "poster": "https://m.media-amazon.com/images/M/MV5BM2MwYTlkY2MtNmUzNy00MTljLThjNDAtZGUzNzMxMzcxNzM5XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 32,
    "id": "tt0078748",
    "title": "Alien",
    "originalTitle": "Alien",
    "year": 1979,
    "runtime": 117,
    "imdbRating": 8.4,
    "yourRating": 8,
    "genres": [
      "Horror",
      "Sci-Fi"
    ],
    "directors": "Ridley Scott",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0078748/",
    "poster": "https://m.media-amazon.com/images/M/MV5BN2NhMDk2MmEtZDQzOC00MmY5LThhYzAtMDdjZGFjOGZjMjdjXkEyXkFqcGc@._V1_QL75_UX380_CR0,6,380,562_.jpg"
  },
  {
    "position": 33,
    "id": "tt32149847",
    "title": "Drop",
    "originalTitle": "Drop",
    "year": 2025,
    "runtime": 95,
    "imdbRating": 6.1,
    "yourRating": 6,
    "genres": [
      "Drama",
      "Mystery",
      "Thriller"
    ],
    "directors": "Christopher Landon",
    "notes": "",
    "url": "https://www.imdb.com/title/tt32149847/",
    "poster": "https://m.media-amazon.com/images/M/MV5BOWUyOTNlMjItNWUyZC00ZGJiLTg3MDMtODJmMGQyMGY3NzU3XkEyXkFqcGc@._V1_QL75_UX380_CR0,20,380,562_.jpg"
  },
  {
    "position": 34,
    "id": "tt1493274",
    "title": "Caught Stealing",
    "originalTitle": "Caught Stealing",
    "year": 2025,
    "runtime": 107,
    "imdbRating": 6.8,
    "yourRating": 7,
    "genres": [
      "Comedy",
      "Crime",
      "Thriller"
    ],
    "directors": "Darren Aronofsky",
    "notes": "",
    "url": "https://www.imdb.com/title/tt1493274/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYTk0YTIyYmMtMTJjOC00NmNiLTkxMTktYTU0ZDFhNjJlMTJiXkEyXkFqcGc@._V1_QL75_UY562_CR35,0,380,562_.jpg"
  },
  {
    "position": 35,
    "id": "tt31973693",
    "title": "The Roses",
    "originalTitle": "The Roses",
    "year": 2025,
    "runtime": 105,
    "imdbRating": 6.6,
    "yourRating": 6,
    "genres": [
      "Comedy"
    ],
    "directors": "Jay Roach",
    "notes": "",
    "url": "https://www.imdb.com/title/tt31973693/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYzliNTEyYjEtNGE3Mi00ZDIzLTg1NzYtZDBhNTQ5ZDVkMmM3XkEyXkFqcGc@._V1_QL75_UX380_CR0,3,380,562_.jpg"
  },
  {
    "position": 36,
    "id": "tt0104029",
    "title": "Cronos",
    "originalTitle": "Cronos",
    "year": 1992,
    "runtime": 94,
    "imdbRating": 6.7,
    "yourRating": 6,
    "genres": [
      "Drama",
      "Fantasy",
      "Horror",
      "Thriller"
    ],
    "directors": "Guillermo del Toro",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0104029/",
    "poster": "https://m.media-amazon.com/images/M/MV5BOTI1YTVjNDEtYjE3Yi00NDFlLWI4M2MtNjUyYzIyOTMxMzQzXkEyXkFqcGc@._V1_QL75_UX380_CR0,8,380,562_.jpg"
  },
  {
    "position": 37,
    "id": "tt30144839",
    "title": "One Battle After Another",
    "originalTitle": "One Battle After Another",
    "year": 2025,
    "runtime": 161,
    "imdbRating": 7.6,
    "yourRating": 8,
    "genres": [
      "Crime",
      "Thriller"
    ],
    "directors": "Paul Thomas Anderson",
    "notes": "",
    "url": "https://www.imdb.com/title/tt30144839/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMzBkZmQ0NjMtNTZlMy00ZjdlLTg5ODUtYWFlNGM0YzE3MTg0XkEyXkFqcGc@._V1_QL75_UY562_CR35,0,380,562_.jpg"
  },
  {
    "position": 38,
    "id": "tt10374610",
    "title": "The Long Walk",
    "originalTitle": "The Long Walk",
    "year": 2025,
    "runtime": 108,
    "imdbRating": 6.6,
    "yourRating": 8,
    "genres": [
      "Horror",
      "Thriller"
    ],
    "directors": "Francis Lawrence",
    "notes": "",
    "url": "https://www.imdb.com/title/tt10374610/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNmE4YmIxNWQtMzJhMy00NDI5LWFmYjEtMGYyMmFhNzdjODVmXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 39,
    "id": "tt0206634",
    "title": "Children of Men",
    "originalTitle": "Children of Men",
    "year": 2006,
    "runtime": 109,
    "imdbRating": 7.9,
    "yourRating": 6,
    "genres": [
      "Drama",
      "Sci-Fi",
      "Thriller"
    ],
    "directors": "Alfonso Cuarón",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0206634/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMDNkNmNiYzYtYWY0YS00NWEwLTgwMWUtYjM0M2E4Nzk3MzhmXkEyXkFqcGc@._V1_QL75_UY562_CR0,0,380,562_.jpg"
  },
  {
    "position": 40,
    "id": "tt0377092",
    "title": "Mean Girls",
    "originalTitle": "Mean Girls",
    "year": 2004,
    "runtime": 97,
    "imdbRating": 7.1,
    "yourRating": 6,
    "genres": [
      "Comedy"
    ],
    "directors": "Mark Waters",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0377092/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMjE1MDQ4MjI1OV5BMl5BanBnXkFtZTcwNzcwODAzMw@@._V1_QL75_UY562_CR9,0,380,562_.jpg"
  },
  {
    "position": 41,
    "id": "tt31923069",
    "title": "Springsteen: Deliver Me from Nowhere",
    "originalTitle": "Springsteen: Deliver Me from Nowhere",
    "year": 2025,
    "runtime": 119,
    "imdbRating": 6.6,
    "yourRating": 7,
    "genres": [
      "Biography",
      "Drama",
      "Music"
    ],
    "directors": "Scott Cooper",
    "notes": "",
    "url": "https://www.imdb.com/title/tt31923069/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZGE4NzJiNTUtNWQ3Mi00ZGE5LWI3NmUtMjQwNWIxMWMyZDA2XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 42,
    "id": "tt29729103",
    "title": "Ablaze",
    "originalTitle": "Les braises",
    "year": 2025,
    "runtime": 102,
    "imdbRating": 6.1,
    "yourRating": 8,
    "genres": [
      "Drama"
    ],
    "directors": "Thomas Kruithof",
    "notes": "",
    "url": "https://www.imdb.com/title/tt29729103/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNDIwYTE5ZGMtYjkwYi00ODc0LWExYmQtMzMyMTg5MjBmZGYxXkEyXkFqcGc@._V1_QL75_UY562_CR17,0,380,562_.jpg"
  },
  {
    "position": 43,
    "id": "tt34794183",
    "title": "Case 137",
    "originalTitle": "Dossier 137",
    "year": 2025,
    "runtime": 116,
    "imdbRating": 7.1,
    "yourRating": 7,
    "genres": [
      "Crime",
      "Drama"
    ],
    "directors": "Dominik Moll",
    "notes": "",
    "url": "https://www.imdb.com/title/tt34794183/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMGEwNTUwOGUtZWIwOS00ZDcxLWIwMGEtM2VhZmZlZmI2MDAzXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 44,
    "id": "tt29361963",
    "title": "Rebuilding",
    "originalTitle": "Rebuilding",
    "year": 2025,
    "runtime": 96,
    "imdbRating": 6.8,
    "yourRating": 7,
    "genres": [
      "Drama"
    ],
    "directors": "Max Walker-Silverman",
    "notes": "",
    "url": "https://www.imdb.com/title/tt29361963/"
  },
  {
    "position": 45,
    "id": "tt0120663",
    "title": "Eyes Wide Shut",
    "originalTitle": "Eyes Wide Shut",
    "year": 1999,
    "runtime": 159,
    "imdbRating": 7.5,
    "yourRating": 7,
    "genres": [
      "Drama",
      "Mystery",
      "Thriller"
    ],
    "directors": "Stanley Kubrick",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0120663/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZTQ0MmM5MDAtYmYyZS00MzlmLTlhZTAtZDJlZWY5ZTZkZjZmXkEyXkFqcGc@._V1_QL75_UY562_CR0,0,380,562_.jpg"
  },
  {
    "position": 46,
    "id": "tt22898462",
    "title": "The Conjuring: Last Rites",
    "originalTitle": "The Conjuring: Last Rites",
    "year": 2025,
    "runtime": 135,
    "imdbRating": 6.2,
    "yourRating": 5,
    "genres": [
      "Horror",
      "Mystery",
      "Thriller"
    ],
    "directors": "Michael Chaves",
    "notes": "",
    "url": "https://www.imdb.com/title/tt22898462/",
    "poster": "https://m.media-amazon.com/images/M/MV5BM2VmMzRkYzgtMzg2ZC00OTFkLTkwMTYtNTMxNjM2YzI1MjgyXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 47,
    "id": "tt36491653",
    "title": "It Was Just an Accident",
    "originalTitle": "Yek tasadof-e sadeh",
    "year": 2025,
    "runtime": 103,
    "imdbRating": 7.4,
    "yourRating": 8,
    "genres": [
      "Crime",
      "Drama",
      "Mystery",
      "Thriller"
    ],
    "directors": "Jafar Panahi",
    "notes": "",
    "url": "https://www.imdb.com/title/tt36491653/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMWJkZmZlNjUtM2Q1OC00MmNjLWFkOWEtNjRhN2FkM2ZlMjI3XkEyXkFqcGc@._V1_QL75_UY562_CR0,0,380,562_.jpg"
  },
  {
    "position": 48,
    "id": "tt14883538",
    "title": "Arco",
    "originalTitle": "Arco",
    "year": 2025,
    "runtime": 88,
    "imdbRating": 7.2,
    "yourRating": 4,
    "genres": [
      "Animation",
      "Adventure",
      "Fantasy",
      "Sci-Fi"
    ],
    "directors": "Ugo Bienvenu",
    "notes": "",
    "url": "https://www.imdb.com/title/tt14883538/",
    "poster": "https://m.media-amazon.com/images/M/MV5BM2IzNjdiNzUtNTJjMy00Mjk5LTg3MzItNzA2ZjYzOWE2MGIyXkEyXkFqcGc@._V1_QL75_UY562_CR21,0,380,562_.jpg"
  },
  {
    "position": 49,
    "id": "tt36943034",
    "title": "The Voice of Hind Rajab",
    "originalTitle": "Sawt Hind Rajab",
    "year": 2025,
    "runtime": 89,
    "imdbRating": 8.2,
    "yourRating": 10,
    "genres": [
      "Biography",
      "Drama",
      "War"
    ],
    "directors": "Kaouther Ben Hania",
    "notes": "",
    "url": "https://www.imdb.com/title/tt36943034/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZWVlM2RjYTctODU4Mi00NTQzLWEzMDktZGVmYTQ2NTEwOWFiXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 50,
    "id": "tt27543632",
    "title": "The Housemaid",
    "originalTitle": "The Housemaid",
    "year": 2025,
    "runtime": 131,
    "imdbRating": 6.7,
    "yourRating": 6,
    "genres": [
      "Drama",
      "Mystery",
      "Thriller"
    ],
    "directors": "Paul Feig",
    "notes": "",
    "url": "https://www.imdb.com/title/tt27543632/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNjZiYjg3YzEtZTkwOS00MWYzLTgxODctNmNhMWU2MTI2YmVjXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"
  },
  {
    "position": 51,
    "id": "tt33244668",
    "title": "Anaconda",
    "originalTitle": "Anaconda",
    "year": 2025,
    "runtime": 99,
    "imdbRating": 5.5,
    "yourRating": 7,
    "genres": [
      "Action",
      "Adventure",
      "Comedy"
    ],
    "directors": "Tom Gormican",
    "notes": "",
    "url": "https://www.imdb.com/title/tt33244668/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMTNlMTk1YTItOWYxNi00ZWIzLTkyOWEtNTJmMzk4NmIyN2NmXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"
  },
  {
    "position": 52,
    "id": "tt35231039",
    "title": "Kokuho",
    "originalTitle": "Kokuhô",
    "year": 2025,
    "runtime": 175,
    "imdbRating": 7.5,
    "yourRating": 9,
    "genres": [
      "Drama"
    ],
    "directors": "Sang-il Lee",
    "notes": "",
    "url": "https://www.imdb.com/title/tt35231039/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMzIzNzZlMGItMzg3OC00MmI0LWE4NGEtNzQwZDczOGI0NGIwXkEyXkFqcGc@._V1_QL75_UY562_CR9,0,380,562_.jpg"
  },
  {
    "position": 53,
    "id": "tt32298285",
    "title": "Sirat",
    "originalTitle": "Sirât",
    "year": 2025,
    "runtime": 114,
    "imdbRating": 7,
    "yourRating": null,
    "genres": [
      "Action",
      "Adventure",
      "Drama",
      "Music",
      "Mystery",
      "Thriller"
    ],
    "directors": "Oliver Laxe",
    "notes": "",
    "url": "https://www.imdb.com/title/tt32298285/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNzA1OTkyN2MtMGZjYy00NTcxLTg4Y2ItZjc4NjM2NmQzMzdjXkEyXkFqcGc@._V1_QL75_UY562_CR0,0,380,562_.jpg"
  },
  {
    "position": 54,
    "id": "tt0109440",
    "title": "Fear City: A Family-Style Comedy",
    "originalTitle": "La cité de la peur",
    "year": 1994,
    "runtime": 100,
    "imdbRating": 7.5,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Horror"
    ],
    "directors": "Alain Berbérian",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0109440/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMGU1NDhjYzMtZDhhYS00YTJlLTllNDEtY2U2NmJhMTVlMzViXkEyXkFqcGc@._V1_QL75_UY562_CR18,0,380,562_.jpg"
  },
  {
    "position": 55,
    "id": "tt35526093",
    "title": "You Found Me",
    "originalTitle": "L'âme idéale",
    "year": 2025,
    "runtime": 96,
    "imdbRating": 6.8,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama",
      "Romance"
    ],
    "directors": "Alice Vial",
    "notes": "",
    "url": "https://www.imdb.com/title/tt35526093/"
  },
  {
    "position": 56,
    "id": "tt32141377",
    "title": "28 Years Later: The Bone Temple",
    "originalTitle": "28 Years Later: The Bone Temple",
    "year": 2026,
    "runtime": 109,
    "imdbRating": 7.2,
    "yourRating": null,
    "genres": [
      "Horror",
      "Sci-Fi",
      "Thriller"
    ],
    "directors": "Nia DaCosta",
    "notes": "",
    "url": "https://www.imdb.com/title/tt32141377/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZGU2M2Y1YTItMWYxNS00NDYxLThhOTYtNjNhOWUzNjA3MTYwXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 57,
    "id": "tt29927144",
    "title": "Once Upon My Mother",
    "originalTitle": "Ma mère, Dieu et Sylvie Vartan",
    "year": 2025,
    "runtime": 102,
    "imdbRating": 7,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama"
    ],
    "directors": "Ken Scott",
    "notes": "",
    "url": "https://www.imdb.com/title/tt29927144/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMDYwMjUyZWUtYjY2YS00NTk5LTkwYjMtNmYwM2VkYzI2NzBkXkEyXkFqcGc@._V1_QL75_UY562_CR26,0,380,562_.jpg"
  },
  {
    "position": 58,
    "id": "tt33984333",
    "title": "How to Make a Killing",
    "originalTitle": "Un ours dans le Jura",
    "year": 2024,
    "runtime": 113,
    "imdbRating": 6.5,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Crime",
      "Thriller"
    ],
    "directors": "Franck Dubosc",
    "notes": "",
    "url": "https://www.imdb.com/title/tt33984333/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYmE1Y2E0NDMtMDI5MS00ZjY5LWE4YmEtMTA1YzY0NTY0ZjZiXkEyXkFqcGc@._V1_QL75_UY562_CR16,0,380,562_.jpg"
  },
  {
    "position": 59,
    "id": "tt14142060",
    "title": "Rental Family",
    "originalTitle": "Rental Family",
    "year": 2025,
    "runtime": 109,
    "imdbRating": 7.5,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama"
    ],
    "directors": "Hikari",
    "notes": "",
    "url": "https://www.imdb.com/title/tt14142060/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMzFiNTViOTQtOTUxNi00ODczLWI0MTgtNDE1ZWU5YmIzMjY2XkEyXkFqcGc@._V1_QL75_UX380_CR0,3,380,562_.jpg"
  },
  {
    "position": 60,
    "id": "tt0117509",
    "title": "Romeo + Juliet",
    "originalTitle": "Romeo + Juliet",
    "year": 1996,
    "runtime": 120,
    "imdbRating": 6.7,
    "yourRating": null,
    "genres": [
      "Drama",
      "Romance"
    ],
    "directors": "Baz Luhrmann",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0117509/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZjBhYjkxN2EtNDc1Yy00NTViLTkxMjQtMDYxMzM0MzA3NGQ4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 61,
    "id": "tt32916440",
    "title": "Marty Supreme",
    "originalTitle": "Marty Supreme",
    "year": 2025,
    "runtime": 149,
    "imdbRating": 7.5,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama",
      "Sport"
    ],
    "directors": "Josh Safdie",
    "notes": "",
    "url": "https://www.imdb.com/title/tt32916440/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZTRhYjI1MTItMWYwMi00MjY5LWI1OTktMzQwNzA3MWJlN2QyXkEyXkFqcGc@._V1_QL75_UY562_CR35,0,380,562_.jpg"
  },
  {
    "position": 62,
    "id": "tt12042730",
    "title": "Project Hail Mary",
    "originalTitle": "Project Hail Mary",
    "year": 2026,
    "runtime": 156,
    "imdbRating": 8.2,
    "yourRating": null,
    "genres": [
      "Adventure",
      "Comedy",
      "Sci-Fi"
    ],
    "directors": "Phil Lord, Christopher Miller",
    "notes": "",
    "url": "https://www.imdb.com/title/tt12042730/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNTkwNzJiYTctNzI3NC00NjE1LTlhYjktY2Q5MTdmMWFmNzcxXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 63,
    "id": "tt31777964",
    "title": "Guru",
    "originalTitle": "Gourou",
    "year": 2025,
    "runtime": 126,
    "imdbRating": 6.1,
    "yourRating": null,
    "genres": [
      "Drama",
      "Thriller"
    ],
    "directors": "Yann Gozlan",
    "notes": "",
    "url": "https://www.imdb.com/title/tt31777964/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMDM5YjI1MzUtMzI0NC00ZGFmLThhNzktMjk2ZjExNTFkOWEwXkEyXkFqcGc@._V1_QL75_UY562_CR21,0,380,562_.jpg"
  },
  {
    "position": 64,
    "id": "tt0054215",
    "title": "Psycho",
    "originalTitle": "Psycho",
    "year": 1960,
    "runtime": 109,
    "imdbRating": 8.5,
    "yourRating": null,
    "genres": [
      "Drama",
      "Horror",
      "Mystery",
      "Thriller"
    ],
    "directors": "Alfred Hitchcock",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0054215/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYjZhMzFiZjItODA3ZC00MmRhLWIzMGYtMmVjOWUwYTA3MTRjXkEyXkFqcGc@._V1_QL75_UX380_CR0,1,380,562_.jpg"
  },
  {
    "position": 65,
    "id": "tt33071426",
    "title": "The Drama",
    "originalTitle": "The Drama",
    "year": 2026,
    "runtime": 105,
    "imdbRating": 7.1,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama",
      "Romance"
    ],
    "directors": "Kristoffer Borgli",
    "notes": "",
    "url": "https://www.imdb.com/title/tt33071426/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMTcwOGZhYmItYTg3ZS00NjUwLWJiMmQtMjU5YjEwYWY0NmNkXkEyXkFqcGc@._V1_QL75_UX380_CR0,16,380,562_.jpg"
  },
  {
    "position": 66,
    "id": "tt14905854",
    "title": "Hamnet",
    "originalTitle": "Hamnet",
    "year": 2025,
    "runtime": 125,
    "imdbRating": 7.8,
    "yourRating": null,
    "genres": [
      "Biography",
      "Drama",
      "History",
      "Romance"
    ],
    "directors": "Chloé Zhao",
    "notes": "",
    "url": "https://www.imdb.com/title/tt14905854/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMDQ5ZmY0OWYtOTYzZi00Mzg5LWE3N2EtMjYwZTAzZmJhYjkyXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 67,
    "id": "tt30851137",
    "title": "The Bride!",
    "originalTitle": "The Bride!",
    "year": 2026,
    "runtime": 126,
    "imdbRating": 5.6,
    "yourRating": null,
    "genres": [
      "Drama",
      "Horror",
      "Romance",
      "Sci-Fi"
    ],
    "directors": "Maggie Gyllenhaal",
    "notes": "",
    "url": "https://www.imdb.com/title/tt30851137/",
    "poster": "https://m.media-amazon.com/images/M/MV5BM2VmMDVlNzgtNThhZC00ZGMwLTg4MmEtZTUzNmRiYTkxYzUyXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 68,
    "id": "tt9362736",
    "title": "Die My Love",
    "originalTitle": "Die My Love",
    "year": 2025,
    "runtime": 118,
    "imdbRating": 6,
    "yourRating": null,
    "genres": [
      "Drama",
      "Thriller"
    ],
    "directors": "Lynne Ramsay",
    "notes": "",
    "url": "https://www.imdb.com/title/tt9362736/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYjc5OWZlZmYtMTg3Yy00YzFmLTg0YTgtNjVjN2M2ZWJjOWM1XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 69,
    "id": "tt11378946",
    "title": "Michael",
    "originalTitle": "Michael",
    "year": 2026,
    "runtime": 127,
    "imdbRating": 7.3,
    "yourRating": null,
    "genres": [
      "Biography",
      "Drama",
      "History",
      "Music"
    ],
    "directors": "Antoine Fuqua",
    "notes": "",
    "url": "https://www.imdb.com/title/tt11378946/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNzllNmRlN2EtMDQyOC00ODJjLTg4OWQtZDNmNGU3YzlkNjc1XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 70,
    "id": "tt36842933",
    "title": "Just an Illusion",
    "originalTitle": "Juste une illusion",
    "year": 2026,
    "runtime": 119,
    "imdbRating": 7.2,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama"
    ],
    "directors": "Olivier Nakache, Éric Toledano",
    "notes": "",
    "url": "https://www.imdb.com/title/tt36842933/",
    "poster": "https://m.media-amazon.com/images/M/MV5BODY3ZGIyNDktZDdjMy00MGU2LWI5YWYtZWExOTg0N2YzNTM5XkEyXkFqcGc@._V1_SX300.jpg"
  },
  {
    "position": 71,
    "id": "tt37287335",
    "title": "Obsession",
    "originalTitle": "Obsession",
    "year": 2025,
    "runtime": 109,
    "imdbRating": 7.8,
    "yourRating": null,
    "genres": [
      "Fantasy",
      "Horror",
      "Thriller"
    ],
    "directors": "Curry Barker",
    "notes": "",
    "url": "https://www.imdb.com/title/tt37287335/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYzc1NWUwMDgtNGZlMS00ZmYzLWIzMzktNmMxMmY1MTUzNWExXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 72,
    "id": "tt33451014",
    "title": "The Beloved",
    "originalTitle": "El ser querido",
    "year": 2026,
    "runtime": 136,
    "imdbRating": 7.2,
    "yourRating": null,
    "genres": [
      "Drama"
    ],
    "directors": "Rodrigo Sorogoyen",
    "notes": "",
    "url": "https://www.imdb.com/title/tt33451014/"
  },
  {
    "position": 73,
    "id": "tt34385135",
    "title": "Colony",
    "originalTitle": "Gunche",
    "year": 2026,
    "runtime": 123,
    "imdbRating": 6.5,
    "yourRating": null,
    "genres": [
      "Action",
      "Adventure",
      "Crime",
      "Fantasy",
      "Horror",
      "Mystery",
      "Sci-Fi",
      "Thriller"
    ],
    "directors": "Yeon Sang-ho",
    "notes": "",
    "url": "https://www.imdb.com/title/tt34385135/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNzI5YWViNGUtNGRiMy00OThhLWIwOGUtZjkyZDk2NjliODY2XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 74,
    "id": "tt26657236",
    "title": "Backrooms",
    "originalTitle": "Backrooms",
    "year": 2026,
    "runtime": 110,
    "imdbRating": 6.7,
    "yourRating": null,
    "genres": [
      "Horror",
      "Sci-Fi",
      "Thriller"
    ],
    "directors": "Kane Parsons",
    "notes": "",
    "url": "https://www.imdb.com/title/tt26657236/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYzQyYjZmMjctMzIyZi00MDI0LWJhNGQtMzQ3MTFlNDgwNGM5XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 75,
    "id": "tt35410859",
    "title": "Fjord",
    "originalTitle": "Fjord",
    "year": 2026,
    "runtime": 146,
    "imdbRating": 7.4,
    "yourRating": null,
    "genres": [
      "Drama",
      "Thriller"
    ],
    "directors": "Cristian Mungiu",
    "notes": "",
    "url": "https://www.imdb.com/title/tt35410859/",
    "poster": "https://m.media-amazon.com/images/M/MV5BOGQwZTQ0YzgtZjk5Mi00NTg1LTg0MmMtZmNjNGUwYjhjNWJhXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 76,
    "id": "tt33764258",
    "title": "The Odyssey",
    "originalTitle": "The Odyssey",
    "year": 2026,
    "runtime": 173,
    "imdbRating": 8.3,
    "yourRating": null,
    "genres": [
      "Action",
      "Adventure",
      "Drama",
      "Fantasy"
    ],
    "directors": "Christopher Nolan",
    "notes": "",
    "url": "https://www.imdb.com/title/tt33764258/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNTcyNmJlZmQtNDUwYy00NDBjLTg1NGQtYTY2Y2UxMWM3NmI1XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 77,
    "id": "tt27672817",
    "title": "In Waves",
    "originalTitle": "In Waves",
    "year": 2026,
    "runtime": 90,
    "imdbRating": 7.1,
    "yourRating": null,
    "genres": [
      "Animation",
      "Biography",
      "Drama",
      "Romance"
    ],
    "directors": "Phuong Mai Nguyen",
    "notes": "",
    "url": "https://www.imdb.com/title/tt27672817/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNTVhZGVlMGMtYmVhZi00ZWM4LTg3M2UtMjQ4NmIyYjQ0NjI3XkEyXkFqcGc@._V1_QL75_UX380_CR0,6,380,562_.jpg"
  },
  {
    "position": 78,
    "id": "tt0245429",
    "title": "Spirited Away",
    "originalTitle": "Sen to Chihiro no kamikakushi",
    "year": 2001,
    "runtime": 124,
    "imdbRating": 8.6,
    "yourRating": null,
    "genres": [
      "Animation",
      "Adventure",
      "Family",
      "Fantasy"
    ],
    "directors": "Hayao Miyazaki",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0245429/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNTEyNmEwOWUtYzkyOC00ZTQ4LTllZmUtMjk0Y2YwOGUzYjRiXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 79,
    "id": "tt32547691",
    "title": "Pressure",
    "originalTitle": "Pressure",
    "year": 2026,
    "runtime": 100,
    "imdbRating": 7.3,
    "yourRating": null,
    "genres": [
      "Drama",
      "History",
      "Thriller",
      "War"
    ],
    "directors": "Anthony Maras",
    "notes": "",
    "url": "https://www.imdb.com/title/tt32547691/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMjE2YjdkNDctMDg1MS00MjBjLWIyZjEtZWM1ZjczNTAzZGEyXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 80,
    "id": "tt35298123",
    "title": "Teenage Sex and Death at Camp Miasma",
    "originalTitle": "Teenage Sex and Death at Camp Miasma",
    "year": 2026,
    "runtime": 112,
    "imdbRating": 6.4,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama",
      "Horror",
      "Romance",
      "Thriller"
    ],
    "directors": "Jane Schoenbrun",
    "notes": "",
    "url": "https://www.imdb.com/title/tt35298123/",
    "poster": "https://m.media-amazon.com/images/M/MV5BOTRlMWM2ZmQtNTljZC00MTg0LTlhNzQtZDg2N2FiMmU1NWY1XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 81,
    "id": "tt35538033",
    "title": "Resident Evil",
    "originalTitle": "Resident Evil",
    "year": 2026,
    "runtime": 94,
    "imdbRating": 7.4,
    "yourRating": null,
    "genres": [
      "Horror"
    ],
    "directors": "Zach Cregger",
    "notes": "",
    "url": "https://www.imdb.com/title/tt35538033/",
    "poster": "https://m.media-amazon.com/images/M/MV5BODIwYTk4MWYtMGUxYS00OWUzLTg5MDYtNzg5MmYyNzcyNThkXkEyXkFqcGc@._V1_QL75_UY562_CR35,0,380,562_.jpg"
  },
  {
    "position": 82,
    "id": "tt34206385",
    "title": "Primetime",
    "originalTitle": "Primetime",
    "year": 2026,
    "runtime": 109,
    "imdbRating": 6.8,
    "yourRating": null,
    "genres": [
      "Biography",
      "Comedy",
      "Crime",
      "Drama",
      "Thriller"
    ],
    "directors": "Lance Oppenheim",
    "notes": "",
    "url": "https://www.imdb.com/title/tt34206385/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMTcyZGI2NWQtOTU3NS00NTEyLTliNDItNTQyNmFkMGZmZGQzXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 83,
    "id": "tt0073629",
    "title": "The Rocky Horror Picture Show",
    "originalTitle": "The Rocky Horror Picture Show",
    "year": 1975,
    "runtime": 100,
    "imdbRating": 7.4,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Horror",
      "Musical"
    ],
    "directors": "Jim Sharman",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0073629/",
    "poster": "https://m.media-amazon.com/images/M/MV5BOTg2YzY5ZGYtNDk1My00N2Q2LWFhN2YtZWU5YTkzODIyZGRmXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 84,
    "id": "tt31450459",
    "title": "Digger",
    "originalTitle": "Digger",
    "year": 2026,
    "runtime": 128,
    "imdbRating": 7.5,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama"
    ],
    "directors": "Alejandro G. Iñárritu",
    "notes": "",
    "url": "https://www.imdb.com/title/tt31450459/",
    "poster": "https://m.media-amazon.com/images/M/MV5BOWNiMjI1MzItMDkwNy00YzNjLWIwYjUtZTM5ZGIyYTVkZDhiXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 85,
    "id": "tt38584405",
    "title": "Another Day",
    "originalTitle": "Garance",
    "year": 2026,
    "runtime": 115,
    "imdbRating": 7,
    "yourRating": null,
    "genres": [
      "Drama"
    ],
    "directors": "Jeanne Herry",
    "notes": "",
    "url": "https://www.imdb.com/title/tt38584405/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZjM1OGIxOGQtYjg5NS00MmFlLTkwOGMtOTJkY2ExODA3YjVhXkEyXkFqcGc@._V1_QL75_UY562_CR162,0,380,562_.jpg"
  },
  {
    "position": 86,
    "id": "tt36583977",
    "title": "Forgotten Island",
    "originalTitle": "Forgotten Island",
    "year": 2026,
    "runtime": 109,
    "imdbRating": 7.4,
    "yourRating": null,
    "genres": [
      "Animation",
      "Action",
      "Adventure",
      "Comedy",
      "Family",
      "Fantasy",
      "Music",
      "Mystery"
    ],
    "directors": "Joel Crawford, Januel P. Mercado",
    "notes": "",
    "url": "https://www.imdb.com/title/tt36583977/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMWJlY2JiNTMtYTAwYy00NGFiLTkwYTEtM2VmNDc4MzM5YmJiXkEyXkFqcGc@._V1_QL75_UX380_CR0,20,380,562_.jpg"
  },
  {
    "position": 87,
    "id": "tt27369017",
    "title": "Hope",
    "originalTitle": "Hopeu",
    "year": 2026,
    "runtime": 157,
    "imdbRating": 6.5,
    "yourRating": null,
    "genres": [
      "Action",
      "Horror",
      "Mystery",
      "Sci-Fi",
      "Thriller"
    ],
    "directors": "Na Hong-jin",
    "notes": "",
    "url": "https://www.imdb.com/title/tt27369017/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZjE3ZDI0MmItMDIyMC00NzU2LTk2OTQtZTUxYTlkMjlkNmY3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 88,
    "id": "tt36639956",
    "title": "Iron Boy",
    "originalTitle": "Le Corset",
    "year": 2026,
    "runtime": 90,
    "imdbRating": 8,
    "yourRating": null,
    "genres": [
      "Animation",
      "Drama",
      "Family"
    ],
    "directors": "Louis Clichy",
    "notes": "",
    "url": "https://www.imdb.com/title/tt36639956/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNWMwMWFjNmEtMWEzMC00NDEzLWI2MmUtZTEyNGY3MmE4Y2IxXkEyXkFqcGc@._V1_QL75_UY562_CR17,0,380,562_.jpg"
  },
  {
    "position": 89,
    "id": "tt15799564",
    "title": "Wild Horse Nine",
    "originalTitle": "Wild Horse Nine",
    "year": 2026,
    "runtime": 116,
    "imdbRating": 8.1,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Crime",
      "Drama",
      "Thriller"
    ],
    "directors": "Martin McDonagh",
    "notes": "",
    "url": "https://www.imdb.com/title/tt15799564/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNDc5ZDAzNmEtNTI2OS00YWI0LWE5MTYtZTJiN2RkNzRmMjA0XkEyXkFqcGc@._V1_QL75_UY562_CR35,0,380,562_.jpg"
  },
  {
    "position": 90,
    "id": "tt34384661",
    "title": "Godzilla Minus Zero",
    "originalTitle": "Godzilla Minus Zero",
    "year": 2026,
    "runtime": 135,
    "imdbRating": 7.8,
    "yourRating": null,
    "genres": [
      "Action",
      "Drama",
      "Horror",
      "Sci-Fi",
      "Thriller"
    ],
    "directors": "Takashi Yamazaki",
    "notes": "",
    "url": "https://www.imdb.com/title/tt34384661/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNWUyMDY0NWQtMjI2Zi00YjMwLTkwYmItZDk1MGI5MjEzODQxXkEyXkFqcGc@._V1_QL75_UY562_CR10,0,380,562_.jpg"
  },
  {
    "position": 91,
    "id": "tt38058097",
    "title": "Club Kid",
    "originalTitle": "Club Kid",
    "year": 2026,
    "runtime": 121,
    "imdbRating": 8.1,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama"
    ],
    "directors": "Jordan Firstman",
    "notes": "",
    "url": "https://www.imdb.com/title/tt38058097/",
    "poster": "https://m.media-amazon.com/images/M/MV5BYWUxYjgzMjgtMzgzMC00ZTdlLWJkMjktYmY4YWFiNDg1MWJmXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 92,
    "id": "tt36107185",
    "title": "La Gradiva",
    "originalTitle": "La gradiva",
    "year": 2026,
    "runtime": 145,
    "imdbRating": 7.4,
    "yourRating": null,
    "genres": [
      "Drama"
    ],
    "directors": "Marine Atlan",
    "notes": "",
    "url": "https://www.imdb.com/title/tt36107185/",
    "poster": "https://m.media-amazon.com/images/M/MV5BMmEzYWMxNTgtMDQxYy00ZTk2LTk0MzYtMjEyNmQ4ZDdkYmNjXkEyXkFqcGc@._V1_QL75_UY562_CR234,0,380,562_.jpg"
  },
  {
    "position": 93,
    "id": "tt29611136",
    "title": "Wicker",
    "originalTitle": "Wicker",
    "year": 2026,
    "runtime": 105,
    "imdbRating": 7.2,
    "yourRating": null,
    "genres": [
      "Comedy",
      "Drama",
      "Fantasy",
      "Romance"
    ],
    "directors": "Alex Huston Fischer, Eleanor Wilson",
    "notes": "",
    "url": "https://www.imdb.com/title/tt29611136/",
    "poster": "https://m.media-amazon.com/images/M/MV5BODliMTEzMTUtOGFlZS00NTgxLThjODEtMzcwNTE1OWE5Mzg2XkEyXkFqcGc@._V1_QL75_UX380_CR0,15,380,562_.jpg"
  },
  {
    "position": 94,
    "id": "tt40721682",
    "title": "Tin Castle",
    "originalTitle": "Tin Castle",
    "year": 2026,
    "runtime": 95,
    "imdbRating": 7.1,
    "yourRating": null,
    "genres": [
      "Documentary"
    ],
    "directors": "Alexander Murphy",
    "notes": "",
    "url": "https://www.imdb.com/title/tt40721682/"
  },
  {
    "position": 95,
    "id": "tt0075148",
    "title": "Rocky",
    "originalTitle": "Rocky",
    "year": 1976,
    "runtime": 120,
    "imdbRating": 8.1,
    "yourRating": null,
    "genres": [
      "Drama",
      "Sport"
    ],
    "directors": "John G. Avildsen",
    "notes": "",
    "url": "https://www.imdb.com/title/tt0075148/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZDEyY2M2MGMtYjg5OC00ZWFjLWFkZDQtNmQzZTdiYmYzZTBkXkEyXkFqcGc@._V1_QL75_UX380_CR0,8,380,562_.jpg"
  },
  {
    "position": 96,
    "id": "tt34385689",
    "title": "Paper Tiger",
    "originalTitle": "Paper Tiger",
    "year": 2026,
    "runtime": 114,
    "imdbRating": 6.8,
    "yourRating": null,
    "genres": [
      "Crime",
      "Drama",
      "Thriller"
    ],
    "directors": "James Gray",
    "notes": "",
    "url": "https://www.imdb.com/title/tt34385689/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZWU2MTI0M2MtZjc3My00MzhlLWJkMDMtN2E4ODNlYTg3ODJlXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 97,
    "id": "tt2056785",
    "title": "Wildwood",
    "originalTitle": "Wildwood",
    "year": 2026,
    "runtime": 130,
    "imdbRating": 8.4,
    "yourRating": null,
    "genres": [
      "Animation",
      "Adventure",
      "Fantasy"
    ],
    "directors": "Travis Knight",
    "notes": "",
    "url": "https://www.imdb.com/title/tt2056785/",
    "poster": "https://m.media-amazon.com/images/M/MV5BN2JjOGQ1OGMtZmUwYS00YmQ2LTllNzQtZjU2YjY1NzM2NzJjXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
  },
  {
    "position": 98,
    "id": "tt31378509",
    "title": "Dune: Part Three",
    "originalTitle": "Dune: Part Three",
    "year": 2026,
    "runtime": 150,
    "imdbRating": 7.8,
    "yourRating": null,
    "genres": [
      "Action",
      "Adventure",
      "Drama",
      "Sci-Fi",
      "Thriller"
    ],
    "directors": "Denis Villeneuve",
    "notes": "",
    "url": "https://www.imdb.com/title/tt31378509/",
    "poster": "https://m.media-amazon.com/images/M/MV5BNDhiOTAwMjktZDc0ZS00MzVmLWFkNzktOGEzZTdlNzcyNDAxXkEyXkFqcGc@._V1_QL75_UY562_CR35,0,380,562_.jpg"
  },
  {
    "position": 99,
    "id": "tt38991615",
    "title": "I See Buildings Fall Like Lightning",
    "originalTitle": "I See Buildings Fall Like Lightning",
    "year": 2026,
    "runtime": 109,
    "imdbRating": 7.4,
    "yourRating": null,
    "genres": [
      "Drama"
    ],
    "directors": "Clio Barnard",
    "notes": "",
    "url": "https://www.imdb.com/title/tt38991615/",
    "poster": "https://m.media-amazon.com/images/M/MV5BZmQ4MzAzNjItNmE0OC00ZjAxLWJhNzEtNDhiOWFhMDRhOWI4XkEyXkFqcGc@._V1_QL75_UY562_CR162,0,380,562_.jpg"
  },
  {
    "position": 100,
    "listOwner": "phil",
    "status": "Seen on MUBI",
    "id": "tt0115964",
    "title": "Crash",
    "originalTitle": "Crash",
    "year": 1996,
    "runtime": 100,
    "imdbRating": 6.4,
    "yourRating": null,
    "genres": [
      "Drama"
    ],
    "directors": "David Cronenberg",
    "notes": "",
    "poster": "https://m.media-amazon.com/images/M/MV5BMWQyNTUwNGMtOWUwZi00ODdjLWE3MDQtYzc0NjYzNjk2YWY4XkEyXkFqcGc@._V1_QL75_UX380_CR0,8,380,562_.jpg",
    "url": "https://www.imdb.com/title/tt0115964/"
  },
  {
    "position": 101,
    "listOwner": "phil",
    "status": "Seen on MUBI",
    "id": "tt0065695",
    "title": "Naked Childhood",
    "originalTitle": "L'enfance nue",
    "year": 1968,
    "runtime": 83,
    "imdbRating": 7.4,
    "yourRating": null,
    "genres": [
      "Drama"
    ],
    "directors": "Maurice Pialat",
    "notes": "",
    "poster": "https://m.media-amazon.com/images/M/MV5BOGQ0NDk3OTUtYTA4ZC00NjY2LWEwYjYtNDYwMzJjOTQ4M2FlXkEyXkFqcGdeQXVyMjQzMzQzODY@._V1_SX300.jpg",
    "url": "https://www.imdb.com/title/tt0065695/"
  }
];
