/*************************************************
 * MP3 PLAYER – JAVASCRIPT (WORKING VERSION)
 *************************************************/

/* ================= MUSIC DATA ================= */
const musics = [
    {
        id: 1,
        name: "Summa Surrunu",
        artist: "Suriya",
        section: "Love",
        audioSrc: "audio/Summa_Surrunu_-_Lyric_Video__Etharkkum_Thunindhavan__Suriya__Sun_Pictures__D.Imman__Pandiraj(256k).mp3",
        imageSrc: "images/summa-surrunu.jpg"
    },
    {
        id: 2,
        name: "Jai Sulthan",
        artist: "Karthi",
        section: "TamilTop10",
        audioSrc: "audio/Jai_Sulthan_Video_(Tamil)_-_Sulthan__Karthi,_Rashmika__Vivek-Mervin__Anirudh__Bakkiyaraj_Kannan(256k).mp3",
        imageSrc: "images/jaisulthan.jpg"
    },
    {
        id: 3,
        name: "Iragai Pole",
        artist: "Karthi",
        section: "Love",
        audioSrc: "audio/Iragai_Poley_Official_Video_Song__Naan_Mahaan_Alla__Karthi__Kajal_Aggarwal__Yuvan_Shankar_Raja(256k).mp3",
        imageSrc: "images/iragai-pole.jpg"
    },
    {
        id: 4,
        name: "Madura Veeran",
        artist: "Karthi",
        section: "TamilTop10",
        audioSrc: "audio/Viruman_-_Madura_Veeran_Lyric_Video__Karthi,_Aditi_Shankar__Yuvan_Shankar_Raja__Muthaiya(256k).mp3",
        imageSrc: "images/madura-veeran.jpg"
    },
    {
        id: 5,
        name: "Hasilli Fisilliye",
        artist: "Suriya",
        section: "Trending",
        audioSrc: "audio/Aadhavan_-_Hasili_Fisiliye_Lyric_Video__Suriya(256k).mp3",
        imageSrc: "images/hasili-fisiliye.jpg"
    },
    {
        id: 6,
        name: "Kattu Payale",
        artist: "Suriya",
        section: "Love",
        audioSrc: "audio/Soorarai_Pottru_-_Kaattu_Payale_Lyric__Suriya,_Aparna__G.V._Prakash_Kumar__Sudha_Kongara(256k).mp3",
        imageSrc: "images/kaattu-payale.jpg"
    },
    {
        id: 7,
        name: "Manasellam Mazhai",
        artist: "Karthi",
        section: "Love",
        audioSrc: "audio/Manasellam_Mazhaiye_Full_Audio_Song__Saguni__Sonu_Nigam,_Saindhavi(256k).mp3",
        imageSrc: "images/manasellam-mazhaiye.jpg"
    },
    {
        id: 8,
        name: "Thuli Thuli Mazhaiyaai",
        artist: "Karthi",
        section: "Love",
        audioSrc: "audio/Paiya_-_Thuli_Thuli_Video__Karthi,_Tamannah__Yuvan_Shankar_Raja(256k).mp3",
        imageSrc: "images/thulithuli-mazhaiyaai.jpg"
    },
    {
        id: 9,
        name: "Munbe Vaa En Anbe Vaa",
        artist: "Suriya",
        section: "Love",
        audioSrc: "audio/Munbe_Vaa_Song__Sillunu_Oru_Kadhal_Movie_Songs__Suriya__Bhumika__AR_Rahman_Hits(256k).mp3",
        imageSrc: "images/munbe-vaa-en-anbe-va.jpg"
    },
    {
        id: 10,
        name: "Vizhi Moodi Yosithal",
        artist: "Suriya",
        section: "TamilTop10",
        audioSrc: "audio/Vizhi_Moodi__Ayan__Video_Song_HD__Harris_Jayaraj(256k).mp3",
        imageSrc: "images/vizhi-moodi-yosithal.jpg"
    }
];

/* ================= DOM ELEMENTS ================= */
const categoryList = document.querySelector(".category-list");
const musicList = document.querySelector(".music-list");
const queueList = document.querySelector(".queue-list");
const player = document.getElementById("player");
const audio = document.querySelector(".audio");
const title = document.getElementById("pageTitle");
const backBtn = document.getElementById("backBtn");

let filteredSongs = [];
let currentIndex = 0;

/* ================= CATEGORIES ================= */
const categories = [
    { name: "Love", image: "images/love.jpg" },
    { name: "TamilTop10", image: "images/tamil.jpg" },
    { name: "Trending", image: "images/trending.jpg" }
];

/* ================= RENDER CATEGORIES ================= */
function renderCategories() {
    title.innerText = "Categories";
    categoryList.style.display = "flex";
    musicList.innerHTML = "";
    queueList.innerHTML = "";
    backBtn.style.display = "none";

    categoryList.innerHTML = "";

    categories.forEach(cat => {
        const div = document.createElement("div");
        div.className = "category-tile";
        div.innerHTML = `
            <img src="${cat.image}">
            <div>${cat.name.replace(/([A-Z])/g, " $1")}</div>
        `;
        div.onclick = () => renderSongs(cat.name);
        categoryList.appendChild(div);
    });
}

/* ================= RENDER SONGS ================= */
function renderSongs(section) {
    title.innerText = section.replace(/([A-Z])/g, " $1");
    categoryList.style.display = "none";
    musicList.innerHTML = "";
    queueList.innerHTML = "";
    backBtn.style.display = "block";

    filteredSongs = musics.filter(m => m.section === section);

    filteredSongs.forEach((song, index) => {
        const tile = document.createElement("div");
        tile.className = "tile";
        tile.innerHTML = `
            <img src="${song.imageSrc}">
            <h3>${song.name}</h3>
            <p>${song.artist}</p>
        `;
        tile.onclick = () => playSong(index);
        musicList.appendChild(tile);

        const li = document.createElement("li");
        li.innerHTML = `
            <img src="${song.imageSrc}">
            <span>${song.name}</span>
        `;
        li.onclick = () => playSong(index);
        queueList.appendChild(li);
    });
}

/* ================= PLAY SONG ================= */
function playSong(index) {
    currentIndex = index;
    const song = filteredSongs[index];

    player.style.transform = "translateX(0)";
    document.querySelector(".main-thumbnail-img").src = song.imageSrc;
    document.querySelector(".song-name").innerText = song.name;
    document.querySelector(".song-artist").innerText = song.artist;

    audio.src = song.audioSrc;
    audio.play().catch(() => alert("Audio load error"));
    highlightQueue();
}

/* ================= QUEUE ================= */
function highlightQueue() {
    document.querySelectorAll(".queue-list li").forEach((li, i) => {
        li.classList.toggle("active", i === currentIndex);
    });
}

document.getElementById("nextBtn").onclick = () => playSong((currentIndex + 1) % filteredSongs.length);
document.getElementById("prevBtn").onclick = () => playSong((currentIndex - 1 + filteredSongs.length) % filteredSongs.length);

audio.addEventListener("ended", () => playSong((currentIndex + 1) % filteredSongs.length));

backBtn.onclick = renderCategories;
document.getElementById("homeBtn").onclick = e => { e.preventDefault(); renderCategories(); };

renderCategories();
