// ======================================================
// BIRTHDAY WEBSITE - FULL JAVASCRIPT
// ======================================================


// ======================================================
// 1. PAGE NAVIGATION
// ======================================================

function changePage(currentPage, nextPage) {

    const current = document.getElementById(currentPage);
    const next = document.getElementById(nextPage);

    if (!current) {
        console.error("Page tidak dijumpai: " + currentPage);
        return;
    }

    if (!next) {
        console.error("Page tidak dijumpai: " + nextPage);
        return;
    }

    current.classList.remove("active");

    next.classList.add("active");

    console.log(
        "Tukar page:",
        currentPage,
        "→",
        nextPage
    );
}


// ======================================================
// 2. MUSIC
// ======================================================

let musicPlaying = false;

function startMusic() {

    const music =
        document.getElementById("birthdayMusic");

    if (!music) {

        console.error(
            "Audio #birthdayMusic tidak dijumpai!"
        );

        return;
    }

    // Volume 100%
    music.volume = 1.0;

    const playPromise = music.play();

    if (playPromise !== undefined) {

        playPromise
            .then(function () {

                musicPlaying = true;

                updateMusicButton();

                console.log(
                    "🎵 Music sedang dimainkan"
                );

            })
            .catch(function (error) {

                musicPlaying = false;

                console.error(
                    "❌ Music tidak dapat dimainkan:",
                    error
                );

                updateMusicButton();
            });
    }
}


function toggleMusic() {

    const music =
        document.getElementById("birthdayMusic");

    if (!music) {
        console.error("Audio tidak dijumpai.");
        return;
    }

    if (music.paused) {

        music.volume = 1.0;

        music.play()
            .then(function () {

                musicPlaying = true;

                updateMusicButton();

            })
            .catch(function (error) {

                console.error(
                    "Music gagal dimainkan:",
                    error
                );

            });

    } else {

        music.pause();

        musicPlaying = false;

        updateMusicButton();
    }
}


function updateMusicButton() {

    const button =
        document.getElementById("musicButton");

    if (!button) return;

    if (musicPlaying) {

        button.innerHTML = "🔊";

        button.title = "Pause music";

    } else {

        button.innerHTML = "🎵";

        button.title = "Play music";
    }
}


// ======================================================
// 3. OPEN BIRTHDAY
// ======================================================

function openBirthday() {

    console.log(
        "🎁 Open Your Surprise ditekan"
    );

    // Cuba mainkan music
    startMusic();

    // Tukar page
    changePage(
        "opening",
        "birthday"
    );

    // Confetti
    createConfetti();
}


// ======================================================
// 4. BIRTHDAY → MEMORIES
// ======================================================

function showMemories() {

    console.log(
        "📸 Show Memories"
    );

    changePage(
        "birthday",
        "memories"
    );
}


// ======================================================
// 5. MEMORIES → LETTER
// ======================================================

function showLetter() {

    console.log(
        "💌 Show Letter"
    );

    changePage(
        "memories",
        "letter"
    );
}


// ======================================================
// 6. OPEN LETTER
// ======================================================

function openLetterAnimation() {

    const envelope =
        document.getElementById("envelope");

    const letter =
        document.getElementById("letterPaper");

    if (!envelope) {

        console.error(
            "Envelope tidak dijumpai."
        );

        return;
    }

    if (!letter) {

        console.error(
            "Letter tidak dijumpai."
        );

        return;
    }

    // Buka envelope
    envelope.classList.add("open");

    // Paparkan surat
    setTimeout(function () {

        letter.classList.add("show");

    }, 700);
}


// ======================================================
// 7. LETTER → CAKE
// ======================================================

function showCake() {

    console.log(
        "🎂 Show Cake"
    );

    changePage(
        "letter",
        "cake"
    );
}


// ======================================================
// 8. CANDLE
// ======================================================

let candlesBlown = 0;


function blowCandle(candle) {

    if (!candle) return;

    // Kalau candle dah ditiup
    if (
        candle.classList.contains("blown")
    ) {

        return;
    }

    // Tambah class blown
    candle.classList.add("blown");

    candlesBlown++;

    console.log(
        "🕯️ Candle:",
        candlesBlown
    );

    // Confetti
    createSmallConfetti();

    // Kalau semua 3 candle dah ditiup
    if (candlesBlown >= 3) {

        const message =
            document.getElementById(
                "wishMessage"
            );

        if (message) {

           message.innerHTML =
    "✨ Semoga semua doa dan hajat Mama dimakbulkan. ❤️ ✨";

        }

        // Confetti lebih banyak
        setTimeout(function () {

            createBigConfetti();

        }, 500);
    }
}


// ======================================================
// 9. CAKE → FINAL
// ======================================================

function finalSurprise() {

    console.log(
        "💖 Final Surprise"
    );

    changePage(
        "cake",
        "final"
    );

    createFinalHearts();

    createBigConfetti();
}


// ======================================================
// 10. CONFETTI
// ======================================================

function createConfetti() {

    const container =
        document.querySelector(
            ".confetti-container"
        );

    if (!container) {

        console.error(
            "Confetti container tidak dijumpai."
        );

        return;
    }

    container.innerHTML = "";

    const symbols = [

        "❤️",
        "💕",
        "💗",
        "💖",
        "✨",
        "🎉",
        "🎊",
        "🌸",
        "⭐"

    ];


    for (
        let i = 0;
        i < 100;
        i++
    ) {

        const confetti =
            document.createElement(
                "div"
            );

        confetti.className =
            "confetti";

        confetti.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.top =
            "-50px";

        confetti.style.fontSize =
            (
                10 +
                Math.random() * 20
            ) + "px";

        confetti.style.animationDuration =
            (
                2 +
                Math.random() * 4
            ) + "s";

        confetti.style.animationDelay =
            Math.random() * 2 + "s";


        container.appendChild(
            confetti
        );


        // Buang selepas animation
        setTimeout(function () {

            if (confetti) {
                confetti.remove();
            }

        }, 7000);
    }
}


// ======================================================
// 11. SMALL CONFETTI
// ======================================================

function createSmallConfetti() {

    const symbols = [
        "✨",
        "💕",
        "🎉",
        "❤️",
        "💗"
    ];


    for (
        let i = 0;
        i < 20;
        i++
    ) {

        const item =
            document.createElement(
                "span"
            );

        item.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        item.style.position =
            "fixed";

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.top =
            Math.random() * 70 + "vh";

        item.style.fontSize =
            (
                20 +
                Math.random() * 20
            ) + "px";

        item.style.zIndex =
            "9999";

        item.style.pointerEvents =
            "none";

        item.style.animation =
            "floating 1.5s ease";


        document.body.appendChild(
            item
        );


        setTimeout(function () {

            item.remove();

        }, 1500);
    }
}


// ======================================================
// 12. BIG CONFETTI
// ======================================================

function createBigConfetti() {

    const symbols = [

        "🎉",
        "🎊",
        "❤️",
        "💕",
        "💖",
        "✨",
        "🎂",
        "🌸",
        "⭐"

    ];


    for (
        let i = 0;
        i < 80;
        i++
    ) {

        const item =
            document.createElement(
                "span"
            );

        item.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        item.style.position =
            "fixed";

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.top =
            "-50px";

        item.style.fontSize =
            (
                15 +
                Math.random() * 30
            ) + "px";

        item.style.zIndex =
            "9999";

        item.style.pointerEvents =
            "none";

        item.style.animation =
            "confettiFall " +
            (
                2 +
                Math.random() * 4
            ) +
            "s linear";


        document.body.appendChild(
            item
        );


        setTimeout(function () {

            item.remove();

        }, 6500);
    }
}


// ======================================================
// 13. FINAL HEARTS
// ======================================================

function createFinalHearts() {

    const container =
        document.querySelector(
            ".final-hearts"
        );

    if (!container) return;

    container.innerHTML = "";


    const hearts = [

        "❤️",
        "💕",
        "💗",
        "💖",
        "💘",
        "✨",
        "🌸"

    ];


    for (
        let i = 0;
        i < 50;
        i++
    ) {

        const heart =
            document.createElement(
                "span"
            );

        heart.innerHTML =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        heart.style.position =
            "absolute";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.top =
            Math.random() * 100 + "%";

        heart.style.fontSize =
            (
                15 +
                Math.random() * 30
            ) + "px";

        heart.style.opacity =
            0.3 +
            Math.random() * 0.7;

        heart.style.animation =
            "floating " +
            (
                2 +
                Math.random() * 3
            ) +
            "s infinite";

        heart.style.animationDelay =
            Math.random() * 2 + "s";


        container.appendChild(
            heart
        );
    }
}


// ======================================================
// 14. RESTART WEBSITE
// ======================================================

function restartWebsite() {

    console.log(
        "🔄 Website restart"
    );


    // Tutup semua page
    document
        .querySelectorAll(".page")
        .forEach(function (page) {

            page.classList.remove(
                "active"
            );

        });


    // Buka opening
    const opening =
        document.getElementById(
            "opening"
        );

    if (opening) {

        opening.classList.add(
            "active"
        );

    }


    // Reset candles
    candlesBlown = 0;


    document
        .querySelectorAll(".candle")
        .forEach(function (candle) {

            candle.classList.remove(
                "blown"
            );

        });


    // Reset message
    const wishMessage =
        document.getElementById(
            "wishMessage"
        );

    if (wishMessage) {

        wishMessage.innerHTML =
            "";

    }


    // Reset letter
    const letter =
        document.getElementById(
            "letterPaper"
        );

    if (letter) {

        letter.classList.remove(
            "show"
        );

    }


    // Reset envelope
    const envelope =
        document.getElementById(
            "envelope"
        );

    if (envelope) {

        envelope.classList.remove(
            "open"
        );

    }


    // Buang final hearts
    const finalHearts =
        document.querySelector(
            ".final-hearts"
        );

    if (finalHearts) {

        finalHearts.innerHTML =
            "";

    }
}


// ======================================================
// 15. CHECK WEBSITE SELEPAS PAGE LOAD
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "🎂 Birthday Website loaded!"
        );


        // Check audio
        const music =
            document.getElementById(
                "birthdayMusic"
            );

        if (music) {

            console.log(
                "✅ Audio dijumpai"
            );

        } else {

            console.error(
                "❌ Audio birthdayMusic tidak dijumpai"
            );

        }


        // Check pages
        const pages = [
            "opening",
            "birthday",
            "memories",
            "letter",
            "cake",
            "final"
        ];


        pages.forEach(
            function (page) {

                if (
                    document.getElementById(
                        page
                    )
                ) {

                    console.log(
                        "✅ Page:",
                        page
                    );

                } else {

                    console.error(
                        "❌ Page tiada:",
                        page
                    );

                }

            }
        );

    }
);