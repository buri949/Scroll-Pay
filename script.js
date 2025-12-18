// Video Filename List (Local Files)
const videoFiles = [
    "01_라면땅_꿀팁_급구‼️.mp4",
    "02_爆速1食170円カレーうどん弁当！レシピは概要欄.mp4",
    "03_인스타_자동_과일_껍질까기기계!_어디까지_가능할까❓.mp4",
    "04_게장에_진심인_유튜버가_만든_게장_맛있을까_[내돈내산].mp4",
    "05_鰤鍋を作りながらご報告があります。我が家に家族が増えました！名前は花音（かのん）ちゃんです🐻‍❄️これからよろしくお願いいたします✨.mp4",
    "06_화장이_잘_돼도_망해도_억울하단_사람들.mp4",
    "07_도시의_불꽃놀이🎆.mp4",
    "08_이해할_수_없었던_요즘_유행(일단_따라해_봄).mp4",
    "09_잠봉뵈르_사먹다가_열받아서.._결국_햄부터_직접_만듦.mp4",
    "10_굽네시카고피자_vs_홈메이드시카고피자 .mp4",
    "11_お題「彼氏がいる人」で意外な人が反応して騒ぐライバー達【フレン・E・ルスタリオ:花畑チャイカ:にじさんじ切り抜き】.mp4",
    "12_요즘_유명하다는_일본_편의점_음식들_리뷰.mp4",
    "13_바쁜_사람은_못_기다리는_서울중앙시장_할머니_호떡.mp4",
    "14_이_중_한국인_멤버는❓.mp4",
    "15_仙鶴神針.mp4",
    "16_스파게티_안사먹는_이유.mp4",
    "17_떡기계에_말차_넣고_돌리면_생기는_일_ㅎㄷㄷ.mp4",
    "18_결속밴드_내한공연_가는_코디(´ε｀ )♫🎸🥁🎤.mp4",
    "19_내가_또_화장을_망치고_있었구나....mp4",
    "20_지독한_T가_운명을_믿게_된_사연_[최종편].mp4",
    "21_이거_무슨_라면인지_아무도_못맞춤.mp4",
    "22_葛葉のフェイントに綺麗に引っかかる不破湊ｗ_【にじさんじ:にじさんじ切り抜き:葛葉:不破湊:イブラヒム】.mp4",
    "23_세계관_최강자가_육아에_진심인_건에_대하여.mp4",
    "24_쿠팡에서_요즘_무조건_쟁여놓습니다.mp4",
    "25_계란초밥의_진실❓.mp4",
    "26_사온걸로_오해받을만큼_맛있음.mp4",
    "27_MR_REMOVED_|_NOT_CUTE_ANYMORE_-_ILLIT_251205_Music_Bank.mp4",
    "28_집에서_야마짱_테바사키_만들기.mp4",
    "29_개똥손이_빵집_매니저가_돼서_멸망한_썰.mp4",
    "30_유명_액괴유튜버와_반모했던_방법.mp4",
    "31_국제_노숙자_될_뻔하다_천운으로_한국_돌아온_썰_[최종편].mp4",
    "32_周央サンゴのモノマネをして一人茶番を繰り広げるルンルン【漫画】.mp4",
    "33_붕어_2명이_만든_조금_특별한_붕어빵_@제로비_ZeroB.mp4",
    "34_🫵�「IRIS OUT」.mp4",
    "35_노량진수산시장_유일_공짜_초장집_오픈.mp4",
    "36_발레천재_밤비르!.mp4",
    "37_皆さんの好きなアニソンは何ですか❓.mp4",
    "38_초간단_스파게티_Pasta_hack.mp4",
    "39_만두_5개로_2가지_요리하는_현실_자취생🔥.mp4",
    "40_혼자_가발쓰고_놀다가_벌어진_대참사.mp4",
    "41_사진_찍고_난리남.mp4",
    "42_성공에_미친자들이_저지른_흑역사.mp4",
    "43_思わず方言が出ちゃうにじさんじ7選【赤城ウェン／星導ショウ／小柳ロウ／セラフ・ダズルガーデン／酒寄颯馬／叶／葛葉／にじさんじ／切り抜き】.mp4",
    "44_12월_편의점_신상_...❓_괜찮은게_..._너무_많은데요)❓❓.mp4",
    "45_귀_뚫는_아이들👂.mp4",
    "46_나도_코든캔디_옆에서_저거_쳐보고_싶다.mp4",
    "47_알고보면_충격적인_로리신_레퀴엠_댄스_싱크로율_100%.mp4",
    "48_最も恋人にしたい男に選ばれた三枝明那の反応【漫画】.mp4",
    "49_성별에_따른_니즈를)정확히_파악한_이사배.mp4",
    "50_당신의_괴로움에_선_하나를_그을_수_있다면._KK_-_それがあなたの幸せとしても(그것이_당신의_행복이라_할지라도)_cover.mp4",
    "51_불닭볶음면_세입_먹방_다이어트.mp4",
    "52_크로와상보다_맛있는_빵!.mp4",
    "53_Blender_5.0_업데이트_5가지_소식.mp4",
    "54_김밥이_뚝딱하면_나오는줄_아는남편_3탄.mp4",
    "55_【高身長あるある】身長が大きいせいで風呂に思うように入れないセラフ・ダズルガーデン【VOLTACTION公式切り抜き】.mp4",
    "56_결국_패티_레시피)털려버린_맘스터치.mp4",
    "57_초초초초_미니_생크림_단팥빵.mp4",
    "58_월드_이즈_마인:ryo.mp4",
    "59_【UNDEAD】踊ってみたまとめ【VΔLZ:セラフ・ダズルガーデン:小柳ロウ】.mp4",
    "60_100만_유튜버가_만든게장_후기.mp4",
    "61_새로_산_거셔_사워_꾸덕젤리.mp4",
    "62_【足ツボ縄跳び】セラフ・ダズルガーデンの挑戦【VOLTACTION公式切り抜き】.mp4",
    "63_サムライハート(Some Like It Hot!!)（cover）フル尺は関連動画から！.mp4",
    "64_anyone_but_you.mp4",
    "65_2026_디자인_트렌드!_몽환적인_그레인_블러_만드는_방법✨.mp4",
    "66_감사와_응원을_한번에.mp4",
    "67_\"魔性の女A_(femme_fatale_A_:_마성의_여자_A)” .mp4",
    "68_신_젤리_시럽에_또_신_가루를_묻혀..❓.mp4",
    "69_이_고급간식이_요즘_엄마들_사이에서_유행이라면서요⁉️.mp4"
];

// --- Video Playing Logic (Dual Player Transition) ---
// activePlayerId tracks which video tag is currently visible.

let activePlayerId = 'video-1';
let isTransitioning = false;
let currentVideoIndex = 0;

// Preload print sound effect
const printSound = new Audio('image/print.mp3');
printSound.preload = 'auto';
printSound.volume = 0.5;

// Audio segment control: play 4-7s, then 20-22s
let currentSegment = 1; // Track which segment we're playing
printSound.addEventListener('timeupdate', () => {
    if (currentSegment === 1 && printSound.currentTime >= 7) {
        // Jump to second segment
        printSound.currentTime = 20;
        currentSegment = 2;
    } else if (currentSegment === 2 && printSound.currentTime >= 22) {
        // Stop after second segment
        printSound.pause();
        printSound.currentTime = 0;
        currentSegment = 1; // Reset for next play
    }
});

// Handle start overlay click to enable audio
// Handle start overlay swipe/scroll to enable audio and start
const startOverlay = document.getElementById('start-overlay');
let isStarted = false;

if (startOverlay) {
    // --- Swipe & Scroll Logic for Start Screen ---
    let startY_start = 0;
    const START_SWIPE_THRESHOLD = 50;

    // Prevent default touch moving behavior (bounce) if possible
    startOverlay.addEventListener('touchmove', (e) => {
        e.preventDefault();
    }, { passive: false });

    startOverlay.addEventListener('touchstart', (e) => {
        startY_start = e.touches[0].clientY;
    }, { passive: false });

    startOverlay.addEventListener('touchend', (e) => {
        const endY = e.changedTouches[0].clientY;
        const diff = startY_start - endY;

        // Swipe UP (Finger moves up, content pushes up) -> diff > 0
        if (diff > START_SWIPE_THRESHOLD && !isStarted) {
            triggerStart();
        }
    }, { passive: false });

    // Wheel / Trackpad logic
    let lastWheelTimeStart = 0;
    startOverlay.addEventListener('wheel', (e) => {
        // e.preventDefault(); // Optional: prevent bounce
        const now = Date.now();
        if (now - lastWheelTimeStart < 500) return;

        // DeltaY > 0 means scrolling down (pushing content up)
        if (e.deltaY > 20 && !isStarted) {
            triggerStart();
            lastWheelTimeStart = now;
        }
    }, { passive: false });

    function triggerStart() {
        if (isStarted) return;
        isStarted = true;

        // Add class to animate out
        startOverlay.classList.add('start-overlay-hidden');

        // Load first video logic
        // We delay slightly or start immediately. 
        // Note: Audio might be blocked on Chrome without Click interaction.
        // We will attempt to play.
        loadVideo(0, 'video-1');

        // Optional: Remove from DOM after transition
        setTimeout(() => {
            // startOverlay.style.display = 'none'; 
            // Better to keep it for transition finish, but display:none ensures no clicks
        }, 800);
    }
}

// Initial Load
window.addEventListener('load', () => {
    // Force Initial State
    const v1 = document.getElementById('video-1');
    const v2 = document.getElementById('video-2');

    if (v1 && v2) {
        v1.className = 'video-player active';
        v2.className = 'video-player next';
        activePlayerId = 'video-1';
        currentVideoIndex = 0;

        // Don't load video yet - wait for start button click
        // loadVideo(0, 'video-1');
    }

    try {
        initPhysics();
    } catch (e) {
        console.error("initPhysics failed", e);
    }
});

function loadVideo(index, targetId = null) {
    const videoEl = document.getElementById(targetId || activePlayerId);
    if (!videoEl) return;

    // Use normalized filename to match Mac NFD file system if needed
    let filename = videoFiles[index];
    // However, JS strings are usually NFC. 
    // Let's rely on standard encoding which handles most things.
    // Explicitly handling ? and # as requested.

    // Safety check for filename
    if (!filename) return;

    // Simple path to video folder
    const src = `video/${filename}`;

    videoEl.onerror = (e) => {
        console.error("Video failed to load:", src, e);
    };

    videoEl.src = src;
    videoEl.load();

    const promise = videoEl.play();
    if (promise !== undefined) {
        promise.catch(e => {
            console.log('Autoplay prevented or interrupted', e);
        });
    }

    // Generate Receipt Info
    try {
        const info = parseFilenameToInfo(filename, index);
        queueReceipt(info);
    } catch (e) {
        console.error("Receipt generation failed", e);
    }
}

function parseFilenameToInfo(filename, index) {
    // Remove extension
    let name = filename.replace(/\.mp4$/i, '');

    // Remove numeric prefix (e.g., "01_", "02_")
    name = name.replace(/^\d{2}_/, '');

    // Replace underscores with spaces
    name = name.replace(/_/g, ' ');

    // Clean up NFD normalization if Mac
    name = name.normalize("NFC");

    return {
        title: name
    };
}

// --- Text Animation Logic ---
const textSelectors = ['.title', '.extext1', '.extext2', '.extext3', '.extext4', '.extext5'];
let currentVisibleTextCount = 0; // Track how many texts are currently visible

function showNextText() {
    if (currentVisibleTextCount >= textSelectors.length) return; // All already visible

    const elements = textSelectors.map(s => document.querySelector(`.left-panel ${s}`));
    const nextElement = elements[currentVisibleTextCount];

    if (nextElement) {
        // Ensure it starts collapsed
        nextElement.style.transition = 'none';
        nextElement.classList.add('text-collapsed');
        void nextElement.offsetWidth; // Force reflow

        // Animate in
        nextElement.style.transition = '';
        setTimeout(() => {
            nextElement.classList.remove('text-collapsed');
        }, 50);

        currentVisibleTextCount++;
    }
}

function hidePreviousText() {
    if (currentVisibleTextCount <= 0) return; // All already hidden

    const elements = textSelectors.map(s => document.querySelector(`.left-panel ${s}`));

    // Hide all visible elements at once
    for (let i = 0; i < currentVisibleTextCount; i++) {
        if (elements[i]) {
            elements[i].classList.add('text-collapsed');
        }
    }

    currentVisibleTextCount = 0; // Reset to 0
}

// Legacy functions for compatibility (if needed elsewhere)
function animateTextsIn() {
    showNextText();
}

function animateTextsOut() {
    hidePreviousText();
}

// --- Swipe Logic & Transitions ---

// Slide NEXT: Current moves Up-Out, Next moves Up-In (from Bottom)
function nextVideo() {
    if (isTransitioning) return;
    isTransitioning = true;

    const nextIndex = (currentVideoIndex + 1) % videoFiles.length;
    const nextPlayerId = activePlayerId === 'video-1' ? 'video-2' : 'video-1';

    const currentEl = document.getElementById(activePlayerId);
    const nextEl = document.getElementById(nextPlayerId);

    // 1. Prepare Next Video (Positioned at Bottom)
    nextEl.className = 'video-player next';
    loadVideo(nextIndex, nextPlayerId);

    // Force Reflow
    void nextEl.offsetWidth;

    // 2. Animate
    // Current: Center -> Top
    currentEl.className = 'video-player slide-up-out';
    // Next: Bottom -> Center
    nextEl.className = 'video-player active';

    setTimeout(() => {
        isTransitioning = false;
        activePlayerId = nextPlayerId;
        currentVideoIndex = nextIndex;
        // Clean up old player position
        currentEl.className = 'video-player next'; // Reset to bottom/inactive
    }, 500); // Match CSS transition time
}

// Slide PREV: Current moves Down-Out, Prev moves Down-In (from Top)
function prevVideo() {
    if (isTransitioning) return;
    isTransitioning = true;

    const prevIndex = (currentVideoIndex - 1 + videoFiles.length) % videoFiles.length;
    const prevPlayerId = activePlayerId === 'video-1' ? 'video-2' : 'video-1';

    const currentEl = document.getElementById(activePlayerId);
    const prevEl = document.getElementById(prevPlayerId);

    // 1. Prepare Prev Video (Positioned at Top)
    prevEl.className = 'video-player prev';
    loadVideo(prevIndex, prevPlayerId);

    void prevEl.offsetWidth;

    // 2. Animate
    // Current: Center -> Bottom
    currentEl.className = 'video-player slide-down-out';
    // Prev: Top -> Center
    prevEl.className = 'video-player active';

    setTimeout(() => {
        isTransitioning = false;
        activePlayerId = prevPlayerId;
        currentVideoIndex = prevIndex;
        currentEl.className = 'video-player next'; // Reset
    }, 500);
}

// Right Panel Swipe (Video Control Only)
const swipeLayer = document.getElementById('swipe-layer');
let startY = 0;
const SWIPE_THRESHOLD = 50;

if (swipeLayer) {
    swipeLayer.addEventListener('touchstart', (e) => {
        startY = e.touches[0].clientY;
    }, { passive: false });

    swipeLayer.addEventListener('touchend', (e) => {
        handleVideoSwipeEnd(e.changedTouches[0].clientY);
    }, { passive: false });

    let lastWheelTime = 0;
    swipeLayer.addEventListener('wheel', (e) => {
        e.preventDefault();
        const now = Date.now();
        if (now - lastWheelTime < 1000) return;

        if (Math.abs(e.deltaY) > 30) {
            if (e.deltaY > 0) {
                nextVideo();
            } else {
                prevVideo();
            }
            lastWheelTime = now;
        }
    }, { passive: false });
}

function handleVideoSwipeEnd(endY) {
    const diff = startY - endY;
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
        if (diff > 0) {
            nextVideo();
        } else {
            prevVideo();
        }
    }
}

// Left Panel Swipe (Text Animation Control)
const leftPanel = document.querySelector('.left-panel');
if (leftPanel) {
    let leftStartY = 0;

    leftPanel.addEventListener('touchstart', (e) => {
        leftStartY = e.touches[0].clientY;
    }, { passive: false });

    leftPanel.addEventListener('touchend', (e) => {
        const endY = e.changedTouches[0].clientY;
        const diff = leftStartY - endY;

        if (Math.abs(diff) > SWIPE_THRESHOLD) {
            if (diff > 0) {
                // Swipe Up -> Show Texts
                animateTextsIn();
            } else {
                // Swipe Down -> Hide Texts
                animateTextsOut();
            }
        }
    }, { passive: false });

    // Optional: Mouse Wheel for Left Panel
    let lastLeftWheelTime = 0;
    leftPanel.addEventListener('wheel', (e) => {
        const now = Date.now();
        if (now - lastLeftWheelTime < 500) return;

        if (Math.abs(e.deltaY) > 30) {
            if (e.deltaY > 0) {
                animateTextsIn();
            } else {
                animateTextsOut();
            }
            lastLeftWheelTime = now;
        }
    }, { passive: false });
}


// --- Physics Receipt Animation ---

const receiptContainer = document.getElementById('receipt-container');
const svg = document.getElementById('receipt-svg');
// Remove old legacy elements if present
const oldPath = document.getElementById('tape-path');
if (oldPath) oldPath.remove();
const textGroup = document.getElementById('text-group');
// Clear SVG content from previous modes
svg.innerHTML = '';
// Add text group back
svg.appendChild(textGroup);


// Matter.js Aliases
const Engine = Matter.Engine;
const Render = Matter.Render;
const Runner = Matter.Runner;
const Bodies = Matter.Bodies;
const Composite = Matter.Composite;
const Constraint = Matter.Constraint;
const Events = Matter.Events;
const Body = Matter.Body;
const Vector = Matter.Vector;


// Engine Setup
// Stabilized with High Iterations
const engine = Engine.create({
    positionIterations: 10,
    velocityIterations: 10,
    constraintIterations: 10,
    enableSleeping: true
});
const world = engine.world;

const runner = Runner.create({
    isFixed: true,
    delta: 1000 / 60
});

// Config
const SEGMENT_WIDTH = 30;
const SEGMENT_HEIGHT = 15;
// Increased delay for slower "printing" feel (Start)
const PRINT_SPEED_START = 8;
const PRINT_SPEED_FAST = 3; // Smooth flow speed
const WALL_THICKNESS = 100;

// High Air Friction for "Underwater" Slow Feel
const AIR_FRICTION = 0.1;

// Maximum number of receipts to keep (for performance)
const MAX_RECEIPTS = 10;

let walls = [];
let ropes = [];
let anchorBody;
let currentTopBody = null;
let currentAnchorConstraint;

let printQueue = [];
let currentJob = null;
let printTimer = 0;
let nextPrintThreshold = PRINT_SPEED_START;

function initPhysics() {
    const width = receiptContainer.clientWidth;
    const height = receiptContainer.clientHeight;

    // Bounds
    const ground = Bodies.rectangle(width / 2, height + 40, width, 100, {
        isStatic: true, label: "Ground", friction: 0.5
    });
    const leftWall = Bodies.rectangle(-50, height / 2, 100, height * 2, {
        isStatic: true, label: "Wall", friction: 0
    });
    const rightWall = Bodies.rectangle(width + 50, height / 2, 100, height * 2, {
        isStatic: true, label: "Wall", friction: 0
    });

    // Printer Anchor (Top, slightly right of center)
    anchorBody = Bodies.circle(width * 0.6, -10, 10, {
        isStatic: true, isSensor: true
    });

    Composite.add(world, [ground, leftWall, rightWall, anchorBody]);

    // Master Path
    const masterPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    masterPath.setAttribute("class", "receipt-path");
    masterPath.setAttribute("id", "master-tape-path");
    svg.prepend(masterPath);

    Runner.run(runner, engine);
}

function queueReceipt(info) {
    const text = info.title;

    // Weighted Length Calculation
    // Segment Height = 15px.
    // ASCII (Courier) ~= 8px width -> 8/15 ~= 0.53 segments
    // Hangul/Wide ~= 14px width -> 14/15 ~= 0.93 segments

    let segmentsNeeded = 0;
    for (let i = 0; i < text.length; i++) {
        const code = text.charCodeAt(i);
        // Check for Hangul or Wide characters (simplistic check > 127)
        if (code > 127) {
            segmentsNeeded += 0.85; // Tightened further
        } else {
            segmentsNeeded += 0.5; // Tightened further
        }
    }

    // Minimal buffer
    const count = Math.max(5, Math.ceil(segmentsNeeded));

    printQueue.push({
        info: info,
        count: count,
        text: text
    });
}

function sleepOldReceipts() {
    // Freeze receipts older than the most recent 20
    // This allows them to spread out more before freezing
    ropes.forEach((rope, index) => {
        // Keep the most recent 20 receipts active
        if (index >= ropes.length - 20) return;

        // Freeze all older receipts immediately
        if (rope.bodies) {
            rope.bodies.forEach(body => {
                if (!body.isStatic) {
                    Body.set(body, 'isStatic', true); // Make it static (frozen)
                }
            });
        }
    });
}

function extruderUpdate() {
    // 1. Pick Job
    if (!currentJob && printQueue.length > 0) {
        currentJob = printQueue.shift();
        // Initialize dynamic property to track progress
        currentJob.printedCount = 0;
        startNewReceipt(currentJob);
        // Reset threshold for new job
        nextPrintThreshold = PRINT_SPEED_START;
    }

    // 2. Print
    if (currentJob) {
        printTimer++;
        if (printTimer >= nextPrintThreshold) {
            printTimer = 0;
            spawnSegment();
            currentJob.printedCount++;

            // Logic: Stutter for first 3 segments, then smooth fast flow
            if (currentJob.printedCount < 3) {
                // "Tuk... Tuk..." (Slow + Random Lag)
                nextPrintThreshold = PRINT_SPEED_START + Math.floor(Math.random() * 15);
            } else {
                // "Tuuuuuuk" (Fast & Smooth)
                nextPrintThreshold = PRINT_SPEED_FAST;
            }
        }
    }
}

function startNewReceipt(job) {
    // Play print sound effect starting at 4 seconds
    try {
        printSound.currentTime = 4; // Start at 4 seconds
        printSound.play().catch(e => {
            console.log('Audio playback prevented:', e);
        });
    } catch (e) {
        console.log('Audio error:', e);
    }

    // Create new Rope entry for text tracking
    const pathId = "rope-" + Date.now() + "-" + Math.random();

    const pathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
    pathEl.setAttribute("fill", "none");
    pathEl.setAttribute("stroke", "none");
    pathEl.setAttribute("id", pathId);

    const textEl = document.createElementNS("http://www.w3.org/2000/svg", "text");
    textEl.setAttribute("class", "receipt-text");

    const textPath = document.createElementNS("http://www.w3.org/2000/svg", "textPath");
    textPath.setAttribute("href", "#" + pathId);
    // Anchor text to the "Bottom" of the print (Start of the path)
    // Path will be drawn Bottom->Top (Oldest->Newest).
    textPath.setAttribute("startOffset", "10");
    textPath.setAttribute("side", "left");
    textPath.textContent = job.text;

    textEl.appendChild(textPath);
    svg.appendChild(pathEl);
    textGroup.appendChild(textEl);

    job.ropeRef = {
        bodies: [],
        pathEl: pathEl,
        textPathEl: textPath
    };

    ropes.push(job.ropeRef);
}

function spawnSegment() {
    if (!currentJob) return;

    // Add horizontal random jitter
    const xBase = anchorBody.position.x;
    // Jitter: +/- 20px
    const jitter = (Math.random() - 0.5) * 40;

    const x = xBase + jitter;
    const y = anchorBody.position.y;

    // Collisions ENABLED
    const segment = Bodies.rectangle(x, y, SEGMENT_WIDTH, SEGMENT_HEIGHT, {
        frictionAir: AIR_FRICTION, // SLOW MOTION
        density: 0.1,
        friction: 0.8,
        restitution: 0.0
    });

    Composite.add(world, segment);
    currentJob.ropeRef.bodies.unshift(segment); // Add to Top of this receipt

    // Link to previous top
    if (currentTopBody) {
        const link = Constraint.create({
            bodyA: segment,
            bodyB: currentTopBody,
            length: SEGMENT_HEIGHT,
            stiffness: 0.9,
            damping: 0.5,
            render: { visible: false }
        });
        Composite.add(world, link);
    }

    // Update Anchor
    if (currentAnchorConstraint) Composite.remove(world, currentAnchorConstraint);

    currentAnchorConstraint = Constraint.create({
        bodyA: anchorBody,
        bodyB: segment,
        length: 1,
        stiffness: 1,
        render: { visible: false }
    });
    Composite.add(world, currentAnchorConstraint);

    currentTopBody = segment;
    currentJob.count--;

    if (currentJob.count <= 0) {
        currentJob = null;
    }
}

// Physics Loop Hooks
let frameCount = 0;
Events.on(engine, 'beforeUpdate', function () {
    extruderUpdate();

    // Check for sleeping receipts every 60 frames (about once per second)
    frameCount++;
    if (frameCount % 60 === 0) {
        sleepOldReceipts();
    }
});

// Render Loop
Events.on(engine, 'afterUpdate', function () {
    const masterPath = document.getElementById('master-tape-path');
    let masterD = "";
    let firstPoint = true;

    // Iterate Newest Receipt -> Oldest Receipt
    for (let i = ropes.length - 1; i >= 0; i--) {
        const rope = ropes[i];
        const bodies = rope.bodies; // [Newest ... Oldest]

        let localD = "";

        // Let's do Individual Paths first (For Text).
        // Draw Oldest -> Newest.
        if (bodies.length > 0) {
            localD = `M ${bodies[bodies.length - 1].position.x} ${bodies[bodies.length - 1].position.y} `;
            for (let b = bodies.length - 2; b >= 0; b--) {
                localD += ` L ${bodies[b].position.x} ${bodies[b].position.y} `;
            }
            rope.pathEl.setAttribute('d', localD);
        }

        // Now update Master Path.
        for (let b = 0; b < bodies.length; b++) {
            const p = bodies[b].position;
            if (firstPoint) {
                masterD += `M ${p.x} ${p.y} `;
                firstPoint = false;
            } else {
                masterD += ` L ${p.x} ${p.y} `;
            }
        }
    }

    if (masterPath) masterPath.setAttribute('d', masterD);
});
