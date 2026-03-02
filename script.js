let current = 1;
const music = document.getElementById("bgMusic");

function nextScene() {
    document.getElementById("scene" + current).classList.remove("active");
    current++;
    document.getElementById("scene" + current).classList.add("active");
}

function startScene() {
    const music = document.getElementById('bgMusic');

    // Play music on user click
    music.play().catch(e => console.log("Audio play blocked", e));

    // Move to next scene
    nextScene();
}
function nextScene() {
    document.getElementById("scene"+current).classList.remove("active");
    current++;
    document.getElementById("scene"+current).classList.add("active");
}

function openGift() {
    document.getElementById("giftWrapper").classList.add("opened");
    setTimeout(()=>{
        document.getElementById("scene4").classList.remove("active");
        document.getElementById("scene5").classList.add("active");
        document.getElementById("scrollPaper").classList.add("unrolled");
        document.getElementById("scene5").classList.add("zoomIn");
        music.play();
        startConfetti();
    },1000);
}
function releaseBow() {
    const bow = document.getElementById('bow');
    const scroll = document.getElementById('scrollPaper');
    const content = document.getElementById('letterContent');

    // Hide bow
    bow.style.transition = "all 0.5s ease";
    bow.style.transform = "translateX(-50%) scale(0)";
    bow.style.opacity = "0";

    // Expand paper
    scroll.classList.add('unrolled');

    // Show text with slight delay
    setTimeout(() => {
        content.classList.add('show');
    }, 500);
}

function startConfetti() {
    const container=document.getElementById("confettiContainer");
    for(let i=0;i<150;i++){
        const conf=document.createElement("div");
        conf.classList.add("confetti");
        conf.style.left=Math.random()*100+"vw";
        conf.style.background=`hsl(${Math.random()*360},80%,60%)`;
        conf.style.animationDuration=3+Math.random()*2+"s";
        container.appendChild(conf);
    }
}
