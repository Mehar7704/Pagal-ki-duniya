/* =========================================================
   MUHTRMA GOOD MORNING
   FINAL FIXED JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => [...document.querySelectorAll(selector)];


    /* =====================================================
       PRELOADER
    ===================================================== */

    const preloader = $("#preloader");
    const loaderProgress = $("#loaderProgress");

    let progress = 0;

    const loader = setInterval(() => {

        progress += Math.floor(Math.random() * 15) + 8;

        if (progress > 100) {
            progress = 100;
        }

        if (loaderProgress) {
            loaderProgress.style.width = progress + "%";
        }

        if (progress >= 100) {

            clearInterval(loader);

            setTimeout(() => {
                preloader?.classList.add("hide");
            }, 400);
        }

    }, 120);


    /* =====================================================
       PASSWORD LOCK
    ===================================================== */

    const loveLock = $("#loveLock");
    const mainWebsite = $("#mainWebsite");
    const lovePassword = $("#lovePassword");
    const unlockBtn = $("#unlockBtn");
    const passwordMessage = $("#passwordMessage");

    const passwords = [
        "muhtrma",
        "sadqayjaon",
        "sadqayjao",
        "pagal"
    ];

    function unlockWebsite() {

        const value =
            (lovePassword?.value || "")
            .trim()
            .toLowerCase();

        if (passwords.includes(value)) {

            loveLock?.classList.add("hidden");
            mainWebsite?.classList.remove("hidden");

            document.body.classList.add("unlocked");

            if (passwordMessage) {
                passwordMessage.textContent =
                    "Welcome Meri Muhtrma Ji ❤️";
            }

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            createHearts(20);

        } else {

            if (passwordMessage) {
                passwordMessage.textContent =
                    "Password sahi likhein Muhtrma Ji 🥹❤️";
            }

            const card =
                loveLock?.querySelector(".lock-card");

            card?.classList.remove("shake");

            void card?.offsetWidth;

            card?.classList.add("shake");

            lovePassword?.focus();
        }
    }

    unlockBtn?.addEventListener(
        "click",
        unlockWebsite
    );

    lovePassword?.addEventListener(
        "keydown",
        (event) => {

            if (event.key === "Enter") {
                unlockWebsite();
            }

        }
    );


    /* =====================================================
       NAVIGATION
    ===================================================== */

    $$('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const id =
                link.getAttribute("href");

            const target =
                document.querySelector(id);

            if (!target) return;

            event.preventDefault();

            const nav =
                document.querySelector(".top-nav");

            const offset =
                (nav?.offsetHeight || 80) + 25;

            const top =
                target.getBoundingClientRect().top +
                window.scrollY -
                offset;

            window.scrollTo({
                top,
                behavior: "smooth"
            });

        });

    });


    /* =====================================================
       CLOCK
    ===================================================== */

    function updateClock() {

        const now = new Date();

        const date = $("#todayDate");
        const time = $("#currentTime");

        if (date) {

            date.textContent =
                now.toLocaleDateString(
                    "en-PK",
                    {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                    }
                );
        }

        if (time) {

            time.textContent =
                now.toLocaleTimeString(
                    "en-PK",
                    {
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit"
                    }
                );
        }

    }

    updateClock();

    setInterval(updateClock, 1000);


    /* =====================================================
       OPEN MY HEART MODAL
    ===================================================== */

    const messageModal = $("#messageModal");
    const openHeartBtn = $("#openHeartBtn");
    const modalClose = $("#modalClose");
    const modalMessage = $("#modalMessage");

    function openModal(modal) {

        if (!modal) return;

        modal.classList.add("active");
        document.body.classList.add("modal-open");

    }

    function closeModal(modal) {

        if (!modal) return;

        modal.classList.remove("active");
        document.body.classList.remove("modal-open");

    }

    openHeartBtn?.addEventListener(
        "click",
        () => {

            if (modalMessage) {

                modalMessage.innerHTML =
                    `
                    <strong>
                    Muhtrma Ji ❤️
                    </strong>
                    <br><br>
                    صبح کی پہلی مسکراہٹ آپ کے نام... 🌸
                    <br><br>
                    آپ میری صبح کا صرف ایک خوبصورت خیال نہیں،
                    بلکہ میری ہر خوبصورت صبح کی وجہ ہیں۔ 🥹❤️
                    <br><br>
                    Sadqay Jaon Meri Jaan 💍
                    `;

            }

            openModal(messageModal);
            createHearts(15);
        }
    );

    modalClose?.addEventListener(
        "click",
        () => closeModal(messageModal)
    );


    /* =====================================================
       SPECIAL CARDS
    ===================================================== */

    $$(".special-card").forEach(card => {

        card.addEventListener("click", () => {

            if (modalMessage) {
                modalMessage.textContent =
                    card.dataset.message ||
                    "Muhtrma Ji, you are special ❤️";
            }

            openModal(messageModal);

            createHearts(10);
        });

    });


    /* =====================================================
       SURPRISE MODAL
    ===================================================== */

    const surpriseModal = $("#surpriseModal");
    const surpriseModalClose =
        $("#surpriseModalClose");

    const surpriseModalMessage =
        $("#surpriseModalMessage");

    $$(".surprise-box").forEach(box => {

        box.addEventListener("click", () => {

            const message =
                box.dataset.surprise ||
                "A little surprise for you ❤️";

            if (surpriseModalMessage) {

                surpriseModalMessage.textContent =
                    message;

            }

            openModal(surpriseModal);

            createHearts(18);

        });

    });

    surpriseModalClose?.addEventListener(
        "click",
        () => closeModal(surpriseModal)
    );


    /* =====================================================
       CLICK OUTSIDE MODAL
    ===================================================== */

    [messageModal, surpriseModal].forEach(modal => {

        modal?.addEventListener(
            "click",
            event => {

                if (event.target === modal) {
                    closeModal(modal);
                }

            }
        );

    });


    /* =====================================================
       ESCAPE KEY
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (event.key !== "Escape") return;

            closeModal(messageModal);
            closeModal(surpriseModal);

        }
    );


    /* =====================================================
       LETTER / ENVELOPE
    ===================================================== */

    const envelope =
        $("#envelope");

    const openEnvelopeBtn =
        $("#openEnvelopeBtn");

    const typedLetter =
        $("#typedLetter");

    const letterText =
`Muhtrma Ji ❤️

Welcome Sadqay Jaon Meri Jaan...

آپ میری صبح کا وہ خوبصورت خیال ہیں
جس کے بغیر صبح تھوڑی سی ادھوری لگتی ہے۔ 🌸

آج بھی میری دعا یہی ہے
کہ آپ کے چہرے پر ہمیشہ مسکراہٹ رہے،
آپ کا دل ہمیشہ خوش رہے،
اور آپ کی ہر صبح محبت، سکون
اور خوشیوں سے بھری ہو۔ 🥹❤️

آپ کو چاند دیکھوں تو آپ یاد آتی ہیں،
پھول دیکھوں تو آپ یاد آتی ہیں،
اور کبھی کبھی بلاوجہ مسکرا دوں
تو بھی وجہ آپ ہی ہوتی ہیں۔ 🌙🌸

تیری مسکراہٹ میری جان بن جاتی ہے،
تیری خوشبو میری پہچان بن جاتی ہے،
بس یوں ہی ساتھ تیرا ملتا رہے،
تو میری دعا کی قبولیت بن جاتی ہے۔ ❤️

I Love You So Much Meri Jaan 💍

Sadqay Jaon ᥫ᭡
— Muhtrma Ka Pagal ❤️`;

    let letterOpened = false;
    let typingTimer = null;

    function typeLetter() {

        if (!typedLetter) return;

        clearInterval(typingTimer);

        typedLetter.textContent = "";

        let index = 0;

        typingTimer = setInterval(() => {

            typedLetter.textContent =
                letterText.slice(0, index);

            index++;

            if (index > letterText.length) {
                clearInterval(typingTimer);
            }

        }, 22);

    }

    openEnvelopeBtn?.addEventListener(
        "click",
        () => {

            if (!envelope) return;

            letterOpened =
                !letterOpened;

            envelope
                .querySelector(".envelope")
                ?.classList.toggle(
                    "open",
                    letterOpened
                );

            if (letterOpened) {

                openEnvelopeBtn.textContent =
                    "Close The Letter 💌";

                setTimeout(
                    typeLetter,
                    650
                );

                createHearts(18);

            } else {

                openEnvelopeBtn.textContent =
                    "Open The Letter 💌";

                clearInterval(typingTimer);

            }

        }
    );


    /* =====================================================
       LOVE METER
    ===================================================== */

    const loveMeterBtn =
        $("#loveMeterBtn");

    const lovePercent =
        $("#lovePercent");

    const loveProgress =
        $("#loveProgress");

    const loveMeterMessage =
        $("#loveMeterMessage");

    loveMeterBtn?.addEventListener(
        "click",
        () => {

            if (loveMeterMessage) {
                loveMeterMessage.textContent =
                    "Calculating Muhtrma level of love... 🥹❤️";
            }

            let value = 0;

            const meterTimer =
                setInterval(() => {

                    value +=
                        Math.floor(
                            Math.random() * 7
                        ) + 3;

                    if (value >= 100) {

                        value = 100;

                        clearInterval(
                            meterTimer
                        );

                    }

                    if (lovePercent) {
                        lovePercent.textContent =
                            value;
                    }

                    if (loveProgress) {
                        loveProgress.style.width =
                            value + "%";
                    }

                }, 55);


            setTimeout(() => {

                if (lovePercent) {
                    lovePercent.textContent =
                        "∞";
                }

                if (loveProgress) {
                    loveProgress.style.width =
                        "100%";
                }

                if (loveMeterMessage) {
                    loveMeterMessage.textContent =
                        "Result: Muhtrma ke liye pyaar unlimited hai ♾️❤️";
                }

                createHearts(25);

            }, 2100);

        }
    );


    /* =====================================================
       ROSE
    ===================================================== */

    const roseBtn =
        $("#roseBtn");

    const roseFlower =
        $("#roseFlower");

    roseBtn?.addEventListener(
        "click",
        () => {

            roseFlower?.classList.add(
                "bloom"
            );

            roseBtn.textContent =
                "Ye Rose Sirf Aap Ke Liye 🌹❤️";

            createHearts(20);

        }
    );


    /* =====================================================
       PROMISE
    ===================================================== */

    const promiseBtn =
        $("#promiseBtn");

    const promiseText =
        $("#promiseText");

    promiseBtn?.addEventListener(
        "click",
        () => {

            promiseText?.classList.toggle(
                "show"
            );

            const open =
                promiseText?.classList.contains(
                    "show"
                );

            promiseBtn.textContent =
                open
                    ? "Promise Dil Mein Rakhna 💍❤️"
                    : "Make My Promise 💍";

            if (open) {
                createHearts(15);
            }

        }
    );


    /* =====================================================
       MEMORY LIGHTBOX
    ===================================================== */

    const memories =
        $$(".memory-card");

    const lightbox =
        $("#lightbox");

    const lightboxImage =
        $("#lightboxImage");

    const lightboxCaption =
        $("#lightboxCaption");

    const lightboxClose =
        $("#lightboxClose");

    const lightboxPrev =
        $("#lightboxPrev");

    const lightboxNext =
        $("#lightboxNext");

    let memoryIndex = 0;


    function showMemory(index) {

        if (!memories.length) return;

        memoryIndex =
            (
                index +
                memories.length
            ) %
            memories.length;

        const item =
            memories[memoryIndex];

        const image =
            item.dataset.image;

        const caption =
            item.dataset.caption;

        if (lightboxImage) {
            lightboxImage.src =
                image;
        }

        if (lightboxCaption) {
            lightboxCaption.textContent =
                caption || "";
        }

        lightbox?.classList.add(
            "active"
        );

        document.body.classList.add(
            "modal-open"
        );

    }


    memories.forEach(
        (memory, index) => {

            memory.addEventListener(
                "click",
                () => showMemory(index)
            );

        }
    );


    function closeLightbox() {

        lightbox?.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "modal-open"
        );

    }

    lightboxClose?.addEventListener(
        "click",
        closeLightbox
    );

    lightboxPrev?.addEventListener(
        "click",
        () => showMemory(
            memoryIndex - 1
        )
    );

    lightboxNext?.addEventListener(
        "click",
        () => showMemory(
            memoryIndex + 1
        )
    );

    lightbox?.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                lightbox
            ) {
                closeLightbox();
            }

        }
    );


    /* =====================================================
       MUSIC PLAYER
    ===================================================== */

    const music =
        $("#backgroundMusic");

    const playMusic =
        $("#playMusic");

    const pauseMusic =
        $("#pauseMusic");

    const musicVolume =
        $("#musicVolume");

    const musicToggle =
        $("#musicToggle");

    const musicDisc =
        $(".music-disc");


    if (music) {
        music.volume =
            Number(
                musicVolume?.value || .7
            );
    }


    playMusic?.addEventListener(
        "click",
        async () => {

            try {

                await music?.play();

                musicDisc?.classList.add(
                    "playing"
                );

                musicToggle &&
                    (musicToggle.textContent =
                        "🔊");

            } catch (error) {

                alert(
                    "Music file romantic-song.mp3 ko website folder mein rakhein ❤️"
                );

            }

        }
    );


    pauseMusic?.addEventListener(
        "click",
        () => {

            music?.pause();

            musicDisc?.classList.remove(
                "playing"
            );

            if (musicToggle) {
                musicToggle.textContent =
                    "🎵";
            }

        }
    );


    musicToggle?.addEventListener(
        "click",
        async () => {

            if (!music) return;

            if (music.paused) {

                try {
                    await music.play();

                    musicDisc?.classList.add(
                        "playing"
                    );

                    musicToggle.textContent =
                        "🔊";

                } catch {
                    alert(
                        "romantic-song.mp3 file folder mein add karein ❤️"
                    );
                }

            } else {

                music.pause();

                musicDisc?.classList.remove(
                    "playing"
                );

                musicToggle.textContent =
                    "🎵";
            }

        }
    );


    musicVolume?.addEventListener(
        "input",
        () => {

            if (music) {
                music.volume =
                    Number(
                        musicVolume.value
                    );
            }

        }
    );


    /* =====================================================
       RANDOM LOVE MESSAGE
    ===================================================== */

    const randomLoveBtn =
        $("#randomLoveBtn");

    const randomLoveText =
        $("#randomLoveText");

    const randomMessages = [

        "آپ میری صبح کی پہلی خوبصورت سوچ ہیں۔ 🌸❤️",

        "چاند خوبصورت ہے، مگر میری Muhtrma کا کوئی مقابلہ نہیں۔ 🌙💗",

        "آپ مسکرا دیں تو میرا پورا دن خوبصورت ہو جاتا ہے۔ 🥹❤️",

        "میری ہر دعا میں کہیں نہ کہیں آپ ضرور ہوتی ہیں۔ 🤍",

        "آپ کا ساتھ میرے لیے دنیا کی سب سے خوبصورت نعمت ہے۔ 💍",

        "Sadqay Jaon... آپ واقعی بہت خاص ہیں۔ 🌷❤️",

        "Forever Mine • Forever Yours • Forever Us ♾️"

    ];


    randomLoveBtn?.addEventListener(
        "click",
        () => {

            const random =
                randomMessages[
                    Math.floor(
                        Math.random() *
                        randomMessages.length
                    )
                ];

            if (randomLoveText) {

                randomLoveText.style.opacity =
                    "0";

                setTimeout(() => {

                    randomLoveText.textContent =
                        random;

                    randomLoveText.style.transition =
                        "opacity .5s";

                    randomLoveText.style.opacity =
                        "1";

                }, 150);

            }

            createHearts(12);

        }
    );


    /* =====================================================
       FINAL HEART
    ===================================================== */

    const finalHeartBtn =
        $("#finalHeartBtn");

    finalHeartBtn?.addEventListener(
        "click",
        () => {

            createHearts(45);

            finalHeartBtn.animate(
                [
                    {
                        transform:
                            "scale(1)"
                    },
                    {
                        transform:
                            "scale(1.4)"
                    },
                    {
                        transform:
                            "scale(1)"
                    }
                ],
                {
                    duration: 600
                }
            );

        }
    );


    /* =====================================================
       FLOATING HEARTS
    ===================================================== */

    function createHeart() {

        const heart =
            document.createElement("div");

        heart.className =
            "floating-heart";

        heart.textContent =
            [
                "❤️",
                "💗",
                "💖",
                "💕",
                "💓"
            ][
                Math.floor(
                    Math.random() * 5
                )
            ];

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom =
            "-40px";

        heart.style.fontSize =
            (
                Math.random() * 18 +
                14
            ) + "px";

        heart.style.opacity =
            Math.random() * .6 + .3;

        const duration =
            Math.random() * 5 + 5;

        heart.animate(
            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",
                    opacity: 0
                },
                {
                    transform:
                        `translateY(-45vh) rotate(25deg)`,
                    opacity: 1
                },
                {
                    transform:
                        `translateY(-110vh) rotate(-25deg)`,
                    opacity: 0
                }
            ],
            {
                duration:
                    duration * 1000,
                easing:
                    "ease-out"
            }
        );

        document.body.appendChild(
            heart
        );

        setTimeout(
            () => heart.remove(),
            duration * 1000
        );

    }


    function createHearts(amount = 10) {

        for (
            let i = 0;
            i < amount;
            i++
        ) {

            setTimeout(
                createHeart,
                i * 80
            );

        }

    }


    /* =====================================================
       INITIAL FLOATING HEARTS
    ===================================================== */

    setInterval(
        () => {

            if (
                !document.hidden &&
                !mainWebsite?.classList.contains(
                    "hidden"
                )
            ) {
                createHeart();
            }

        },
        1200
    );


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealItems =
        $$(
            ".section, .info-card, .memory-card, .special-card"
        );

    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "revealed"
                            );

                        }

                    }
                );

            },
            {
                threshold: .08
            }
        );


    revealItems.forEach(
        item =>
            revealObserver.observe(item)
    );


    /* =====================================================
       FINAL MESSAGE
    ===================================================== */

    window.addEventListener(
        "load",
        () => {

            setTimeout(
                () => createHearts(8),
                1000
            );

        }
    );

});