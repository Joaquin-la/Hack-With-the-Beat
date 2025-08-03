

const songs = [
  {
    clip: "audio/song1.mp3",
    correct: "Blinding Lights",
    options: ["Stay", "Levitating", "Blinding Lights", "Save Your Tears"]
  },
  {
    clip: "audio/song2.mp3",
    correct: "Shape of You",
    options: ["Shape of You", "Photograph", "Shivers", "Perfect"]
  },
  {
    clip: "audio/song3.mp3",
    correct: "Uptown Funk",
    options: ["Can't Stop the Feeling!", "Uptown Funk", "Happy", "24K Magic"]
  },
  {
    clip: "audio/song4.mp3",
    correct: "Bad Guy",
    options: ["Therefore I Am", "Lovely", "Bad Guy", "Happier Than Ever"]
  },
  {
    clip: "audio/song5.mp3",
    correct: "Stay",
    options: ["Peaches", "Intentions", "Stay", "Ghost"]
  },
  {
    clip: "audio/song6.mp3",
    correct: "Levitating",
    options: ["New Rules", "Don't Start Now", "Break My Heart", "Levitating"]
  },
  {
    clip: "audio/song7.mp3",
    correct: "Drivers License",
    options: ["Drivers License", "Good 4 U", "Deja Vu", "Traitor"]
  },
  {
    clip: "audio/song8.mp3",
    correct: "Old Town Road",
    options: ["Montero", "Panini", "Old Town Road", "Industry Baby"]
  },
  {
    clip: "audio/song9.mp3",
    correct: "Sunflower",
    options: ["Sunflower", "Wow.", "Rockstar", "Circles"]
  },
  {
    clip: "audio/song10.mp3",
    correct: "Happier",
    options: ["Silence", "Alone", "Friends", "Happier"]
  }
];

let currentSong = 0;

function loadSong(index) {
  const song = songs[index];
  const audio = document.getElementById('songClip');
  const choicesDiv = document.getElementById('choices');
  const feedback = document.getElementById('feedback');

  audio.src = song.clip;
  audio.play();

  feedback.textContent = "";
  choicesDiv.innerHTML = "";

  song.options.forEach(option => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.onclick = () => {
      if (option === song.correct) {
        feedback.textContent = "✅ Correct!";
      } else {
        feedback.textContent = `❌ Wrong! It was "${song.correct}".`;
      }

      // Disable buttons after one guess
      document.querySelectorAll("#choices button").forEach(b => b.disabled = true);
    };
    choicesDiv.appendChild(btn);
  });
}

function nextSong() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * songs.length);
  } while (randomIndex === currentSong); // Avoid repeat

  currentSong = randomIndex;
  loadSong(currentSong);
}


// Initial load
window.onload = () => {
  loadSong(currentSong);
  document.getElementById("nextBtn").onclick = nextSong;
};