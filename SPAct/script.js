const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const loveMessage = document.getElementById("loveMessage");
const container = document.querySelector(".buttons");
const finalImage = document.getElementById("finalImage");
const flashImage = document.getElementById("flashImage");


let noClicks = 0;
let yesSize = 1;

const funnyResponses = [
    "Are you sure? 🥺",
    "Really really sure? 💔",
    "Think again 😭",
    "I'll give you 5 Million 🍫",
    "Pretty please? 🥹",
    "Please I need this!😭😭😭",
    "PLEAAAAAAAASEEEEEEEE!",
    "We'll go on a date ! 😭😭😭😭",
    "Speed I need this!💔😭💔😭💔",
    "Last chance!! 💕"
];


yesBtn.style.position = "absolute";
noBtn.style.position = "absolute";

yesBtn.style.left = "45%";
yesBtn.style.top = "50%";

noBtn.style.left = "60%";
noBtn.style.top = "50%";

function moveNoButton() {
    const containerRect = container.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();


    let radius = 60 + (noClicks * 15);

    const angle = Math.random() * Math.PI * 2;

    let newLeft = (yesRect.left - containerRect.left) + Math.cos(angle) * radius;
    let newTop = (yesRect.top - containerRect.top) + Math.sin(angle) * radius;

    const maxX = container.offsetWidth - noBtn.offsetWidth;
    const maxY = container.offsetHeight - noBtn.offsetHeight;

    newLeft = Math.max(0, Math.min(maxX, newLeft));
    newTop = Math.max(0, Math.min(maxY, newTop));

    noBtn.style.left = newLeft + "px";
    noBtn.style.top = newTop + "px";
}

noBtn.addEventListener("click", () => {
    noClicks++;

    if (noClicks <= funnyResponses.length) {
        question.textContent = funnyResponses[noClicks - 1];
    }
// Flash image
flashImage.classList.remove("flashActive"); 
void flashImage.offsetWidth; // restart animation trick
flashImage.classList.add("flashActive");

  
    yesSize += 0.2;
    yesBtn.style.transform = `scale(${yesSize})`;

    moveNoButton();


    if (noClicks > 7) {
        noBtn.style.zIndex = 0;
    }
});

yesBtn.addEventListener("click", () => {
    question.style.display = "none";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    loveMessage.style.display = "block";
});
yesBtn.addEventListener("click", () => {
    question.style.display = "none";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    loveMessage.style.display = "block";
    finalImage.style.display = "block";
});
