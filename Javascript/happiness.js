// Mood Tracker With Javascript

let happiness = undefined;

let mood = {
  sad: undefined,
  happy: undefined,
};

mood.sad = false;
if (mood.sad) {
  mood.sad;
} else {
  mood.happy = true;
}

let toDo = {
  refresh() {
    console.log("Take a break and refresh your Mind");
  },
  takeCoffe() {
    console.log("Walkout some path and take a coffee.");
  },

  beCalm() {
    console.log("Forgot all stress and be calm");
  },

  keepFocus() {
    console.log("You are happy now.");
    console.log("Keep consistency and your focus ");
  },
};

function lifeBeing() {
  if (mood.sad) {
    happiness = "No Happiness";
    console.log(`Happiness Status: ${happiness}`);
    toDo.refresh();
    toDo.takeCoffe();
    toDo.beCalm();
  } else if (mood.happy) {
    happiness = "Yes you are happy";
    console.log(`Happiness Status: ${happiness}`);
    toDo.keepFocus();
  } else {
    console.log("I can't track your mood");
  }
}

lifeBeing();
