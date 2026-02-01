
const azusa = document.getElementById("azusa");
const yumi = document.getElementById("yumi");

let azusaCount = 0;
let yumiCount = 0;

const onaraSounds = [
  "onara1.mp3", "onara2.mp3", "onara3.mp3", "onara4.mp3",
  "onara5.mp3", "onara6.mp3", "onara7.mp3", "onara8.mp3"
];

function playRandomOnara() {
  const audio = new Audio(onaraSounds[Math.floor(Math.random() * onaraSounds.length)]);
  audio.play();
}

function playBoom() {
  const audio = new Audio("onara9.mp3");
  audio.volume = 1.0;
  audio.play();
}

function launchCharacter(id, onaraImg, normalImg) {
  const img = document.getElementById(id);
  img.src = onaraImg;

  playRandomOnara();

  setTimeout(() => {
    img.src = normalImg;
  }, 1000);

  if (id === "azusa") {
    azusaCount++;
    if (azusaCount >= 5) {
      triggerFlyAway(id, onaraImg, normalImg);
      azusaCount = 0;
    }
  } else {
    yumiCount++;
    if (yumiCount >= 5) {
      triggerFlyAway(id, onaraImg, normalImg);
      yumiCount = 0;
    }
  }
}

function triggerFlyAway(id, onaraImg, normalImg) {
  const img = document.getElementById(id);
  img.src = onaraImg;
  img.style.transition = "transform 3s linear";
  img.style.transform = "translateY(-600px)";
  playBoom();
  setTimeout(() => {
    img.style.transform = "translateY(0)";
    img.src = normalImg;
  }, 3000);
}

azusa.onclick = () => launchCharacter("azusa", "Azusa_onara.png", "Azusa.png");
yumi.onclick = () => launchCharacter("yumi", "Yumi_onara.png", "Yumi.png");
