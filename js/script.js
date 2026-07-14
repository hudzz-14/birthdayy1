const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");

const cover = document.getElementById("cover");
const storyBtn = document.getElementById("storyBtn");

const journey = document.getElementById("journey");

// ============================
// Background Music
// ============================

const music = document.getElementById("bgMusic");

if(music){

    // kalau sebelumnya lagu sudah pernah diputar
    if(sessionStorage.getItem("musicStarted") === "true"){

        const savedTime = sessionStorage.getItem("musicTime");

        if(savedTime){
            music.currentTime = parseFloat(savedTime);
        }

        music.volume = 1;

        music.play().catch(()=>{});
    }

    // simpan posisi lagu
    music.addEventListener("timeupdate",()=>{

        sessionStorage.setItem("musicTime",music.currentTime);

    });

}

function playMusicFadeIn(){

    if(!music) return;

    sessionStorage.setItem("musicStarted","true");

    music.pause();

    music.currentTime = 0;

    music.volume = 0;

    music.play().catch(()=>{});

    let volume = 0;

    const fade = setInterval(()=>{

        volume += 0.02;

        if(volume >= 1){

            volume = 1;
            clearInterval(fade);

        }

        music.volume = volume;

    },100);

}

// ============================
// Opening -> Cover
// ============================

if (openBtn) {
    openBtn.addEventListener("click", () => {

        playMusicFadeIn();

        openBtn.innerHTML = "Opening... ❤️";

        setTimeout(() => {

            opening.style.display = "none";
            cover.classList.remove("hidden");

        }, 1500);

    });
}

// ============================
// Cover -> Journey
// ============================

if (storyBtn) {
    storyBtn.addEventListener("click", () => {

        cover.style.display = "none";

        journey.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

// ============================
// Journey -> Letter
// ============================

const letterBtn = document.getElementById("letterBtn");
const letter = document.getElementById("letter");
const typingText = document.getElementById("typingText");

const message = `

Selamat ulang tahun sayangku ❤️
Terima kasih sudah hadir di hidup aku.

Terima kasih juga sudah menjadi tempat pulang, tempat cerita, tempat tertawa, dan tempat paling nyaman.

Semoga di umur kamu yang baru ini, semua impian kamu satu per satu tercapai ya sayang, aamiinn.

Aku akan selalu mendoakan yang terbaik buat kamu SAYANGG.

Happy Birthday Sayang,
I Love You ❤️

`;

let index = 0;

function typeWriter() {

    if (index < message.length) {

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter, 40);

    }

}

function restartJourney(){

    if(music){

        music.pause();

        music.currentTime = 0;

        music.volume = 0;

    }

    sessionStorage.removeItem("musicTime");
    sessionStorage.removeItem("musicStarted");

    window.location.href="index.html";

}

if (letterBtn) {

    letterBtn.addEventListener("click", () => {

        journey.classList.add("hidden");

        letter.classList.remove("hidden");

        // supaya kalau dibuka lagi tidak dobel tulisan
        typingText.innerHTML = "";
        index = 0;

        typeWriter();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ============================
// Letter -> Gallery
// ============================

const galleryBtn = document.getElementById("galleryBtn");

if (galleryBtn) {

    galleryBtn.addEventListener("click", () => {

        window.location.href = "gallery.html";

    });

}

// ============================
// Gallery -> Ending
// ============================

const endingBtn = document.getElementById("endingBtn");

if (endingBtn) {

    endingBtn.addEventListener("click", () => {

        window.location.href = "ending.html";

    });

}

// ========================
// Gallery -> Surprise
// ========================

const surpriseBtn = document.getElementById("surpriseBtn");

if (surpriseBtn) {

    surpriseBtn.addEventListener("click", () => {

        window.location.href = "surprise.html";

    });

}

// ========================
// Surprise -> Ending
// ========================

const giftBtn = document.getElementById("giftBtn");

if(giftBtn){

    giftBtn.addEventListener("click",()=>{

        window.location.href="ending.html";

    });

}

function openImage(src){

    const box=document.getElementById("lightbox");

    const img=document.getElementById("lightbox-img");

    img.src=src;

    box.style.display="flex";

}

const box=document.getElementById("lightbox");

if(box){

    box.onclick=()=>{

        box.style.display="none";

    }

}

window.addEventListener("DOMContentLoaded", () => {

    if (opening) opening.style.display = "flex";

    if (cover) cover.classList.add("hidden");

    if (journey) journey.classList.add("hidden");

    if (letter) letter.classList.add("hidden");

});