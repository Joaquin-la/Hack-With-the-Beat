

const instruments = [
  {
    clip: "audio/violin.mp3",
    correct: "Violin",
    options: ["Cello", "Violin", "Flute", "Guitar"]
  },
  {
    clip: "audio/piano.mp3",
    correct: "Piano",
    options: ["Piano", "Harp", "Organ", "Synth"]
  },
  {
    clip: "audio/drums.mp3",
    correct: "Drums",
    options: ["Drums", "Timpani", "Bongo", "Tambourine"]
  },
  {
    clip: "audio/flute.mp3",
    correct: "Flute",
    options: ["Clarinet", "Flute", "Oboe", "Recorder"]
  },
  {
    clip: "audio/trumpet.mp3",
    correct: "Trumpet",
    options: ["French Horn", "Trombone", "Trumpet", "Tuba"]
  },
  {
    clip: "audio/saxophone.mp3",
    correct: "Saxophone",
    options: ["Clarinet", "Saxophone", "Trumpet", "Harmonica"]
  },
  {
    clip: "audio/guitar.mp3",
    correct: "Guitar",
    options: ["Banjo", "Guitar", "Ukulele", "Mandolin"]
  },
  {
    clip: "audio/harp.mp3",
    correct: "Harp",
    options: ["Harp", "Piano", "Violin", "Cello"]
  },
  {
    clip: "audio/xylophone.mp3",
    correct: "Xylophone",
    options: ["Marimba", "Xylophone", "Drums", "Bells"]
  },
  {
    clip: "audio/accordion.mp3",
    correct: "Accordion",
    options: ["Accordion", "Organ", "Synth", "Bagpipes"]
  }
];

let currentInstrument = 0;

function shuffle(array) {
  return array
    .map(val => ({ val, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ val }) => val);
}

function loadInstrument(index) {
  const instrument = instruments[index];
  const audio = document.getElementById('instrumentClip');
  const choicesDiv = document.getElementById('choices');
  const feedback = document.getElementById('feedback');

  audio.src = instrument.clip;
  audio.play();

  feedback.textContent = "";
  choicesDiv.innerHTML = "";

  const shuffledOptions = shuffle(instrument.options);

  shuffledOptions.forEach(option => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.onclick = () => {
      if (option === instrument.correct) {
        feedback.textContent = "✅ Correct!";
      } else {
        feedback.textContent = `❌ Wrong! It was "${instrument.correct}".`;
      }

      document.querySelectorAll("#choices button").forEach(b => b.disabled = true);
    };
    choicesDiv.appendChild(btn);
  });
}

function nextInstrument() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * instruments.length);
  } while (randomIndex === currentInstrument);

  currentInstrument = randomIndex;
  loadInstrument(currentInstrument);
}

window.onload = () => {
  loadInstrument(currentInstrument);
  document.getElementById("nextBtn").onclick = nextInstrument;
};
