const block1 = document.getElementById("block1");
const blockNo = document.getElementById("blockNo");
const blockHeart = document.getElementById("blockHeart");
const blockFinal = document.getElementById("blockFinal");
const blockEnd = document.getElementById("blockEnd");

const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const finalBtn = document.getElementById("finalBtn");

const wave = document.getElementById("wave");
const loveAudio = document.getElementById("loveAudio");
const finalAudio = document.getElementById("finalAudio");
const confettiCanvas = document.getElementById("confettiCanvas");

const parts = [
    document.querySelector(".part1"),
    document.querySelector(".part2"),
    document.querySelector(".part3")
];
const messageContainer = document.getElementById("message-container");

let finalClickCount = 0;

// функция для показа блоков
function showBlock(block){
    [block1,blockNo,blockHeart,blockFinal,blockEnd].forEach(b => b.style.display = "none");
    if(block) block.style.display = "flex";

    // если финальный блок — запускаем финальное аудио
    if(block === blockEnd){
        finalAudio.currentTime = 17; // старт с 0:17
        finalAudio.play().catch(()=>{ console.log("не удалось воспроизвести аудио"); });
        setTimeout(()=>{ finalAudio.pause(); }, 13000); // остановка в 0:30
    }
}

// стартовый блок
showBlock(block1);

/* кнопка "нет" */
noBtn.addEventListener("click", ()=>{
    showBlock(blockNo);
    setTimeout(()=>showBlock(block1),6000);
});

/* кнопка "да" — сердце с волной */
yesBtn.addEventListener("click", ()=>{
    showBlock(blockHeart);
    loveAudio.currentTime = 70;
    loveAudio.play().catch(()=>{});

    let progress=0;
    const duration=17;
    const fps=60;
    const step=100/(duration*fps);

    function fillWave(){
        progress += step;
        if(progress > 100) progress = 100;
        wave.setAttribute("y", 100-progress);
        wave.setAttribute("height", 100);
        if(progress < 100) requestAnimationFrame(fillWave);
        else { loveAudio.pause(); showBlock(blockFinal); }
    }
    fillWave();
});

/* кнопка "точно!" */
finalBtn.addEventListener("click", ()=>{
    finalClickCount++;
    finalBtn.style.display = "none";

    if(finalClickCount === 1) parts[0].style.opacity = 1;
    else if(finalClickCount === 2){
        parts[1].style.opacity = 1;
        setTimeout(()=>{ parts[2].style.opacity = 1; },1000);
    }

    // предупреждение сверху
    let messageText = finalClickCount === 1 ? "а фиг тебе 🤣😘 дубль 1" :
        finalClickCount === 2 ? "давай давай, старайся малыш! ахах дубль 2" :
            "умничка моя омежка! можешь идти дальше";

    let msg = document.createElement("p");
    msg.textContent = messageText;
    messageContainer.appendChild(msg);
    setTimeout(()=>{ msg.style.opacity=1; },50);

    setTimeout(()=>{
        msg.style.opacity=0;
        setTimeout(()=>{ msg.remove(); },500);

        if(finalClickCount < 3){
            finalBtn.style.display="inline-block";
        } else {
            showBlock(blockEnd); // финальный блок + музыка стартует
            startConfetti();
        }
    },1500);
});

/* конфети на весь экран */
function startConfetti(){
    const ctx = confettiCanvas.getContext("2d");
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    confettiCanvas.style.display = "block";

    const pieces = [];
    const colors = ["#ff4d6d","#d8b3ff","#8e2de2","#4a0072","#f0e6ff"];
    for(let i=0;i<100;i++){
        pieces.push({
            x: Math.random()*confettiCanvas.width,
            y: Math.random()*-confettiCanvas.height,
            r: Math.random()*6+4,
            color: colors[Math.floor(Math.random()*colors.length)],
            speed: Math.random()*3+2,
            angle: Math.random()*2*Math.PI
        });
    }

    function draw(){
        ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
        for(let p of pieces){
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x,p.y,p.r,0,2*Math.PI);
            ctx.fill();
            p.y += p.speed;
            p.x += Math.sin(p.angle);
            p.angle += 0.01;
            if(p.y > confettiCanvas.height) p.y = -10;
            if(p.x > confettiCanvas.width) p.x = 0;
            if(p.x < 0) p.x = confettiCanvas.width;
        }
        requestAnimationFrame(draw);
    }
    draw();
    setTimeout(()=>{ confettiCanvas.style.display="none"; },5000);
}
