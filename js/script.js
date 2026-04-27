const app = {
    typingIndex: 0,
    typingTimer: null,
    audioCtx: null,
    particles: [],
    bursts: [],
    litCandles: 0,
    progress: 0,
    actions: new Set(),
    typingText: `Grechy:\n\nHoy quiero regalarte algo sencillo, pero hecho con mucha intención.\n\nQuiero que sepas que eres una persona muy especial. No por algo que tengas que demostrar, sino por esa forma tan bonita que tienes de estar, de transmitir calma, ternura y luz.\n\nA veces las personas no imaginan cuánto pueden alegrar la vida de alguien con solo existir, y tú eres de esas personas que hacen que todo se sienta un poquito más bonito.\n\nQue tus 20 años lleguen con tranquilidad, alegría, cariño sincero y muchas razones para sonreír.\n\nMereces un día hermoso, un corazón en paz y un nuevo año lleno de cosas buenas. 💖`
  };
  
  const compliments = [
    "Grechy, tienes una esencia muy bonita y especial. 🌷",
    "Tu forma de ser transmite calma, dulzura y mucha luz. ✨",
    "Hoy mereces sentirte querida, valorada y muy feliz. 💖",
    "Que nunca te falten motivos para sonreír de verdad. 🌙",
    "Eres de esas personas que hacen bonito cualquier momento. 💫"
  ];
  
  const wishes20 = [
    "Que nunca te falte paz.",
    "Que sonrías sin fingir.",
    "Que te quieran bonito.",
    "Que cumplas tus sueños.",
    "Que abraces tu proceso.",
    "Que te sientas valiosa.",
    "Que recibas cariño sincero.",
    "Que encuentres calma.",
    "Que brilles sin miedo.",
    "Que la vida te sorprenda.",
    "Que tengas días suaves.",
    "Que tu corazón sane.",
    "Que nunca pierdas tu luz.",
    "Que te elijas siempre.",
    "Que seas muy feliz.",
    "Que tengas amor bonito.",
    "Que tus metas florezcan.",
    "Que te cuiden mucho.",
    "Que rías más seguido.",
    "Que tus 20 sean mágicos."
  ];
  
  function openExperience(){
    document.getElementById("intro").style.display = "none";
    document.getElementById("page").classList.remove("hidden");
    addProgress("intro",10);
    playMelody();
    fireworks(false);
  }
  
  function addProgress(key, value){
    if(app.actions.has(key)) return;
    app.actions.add(key);
    app.progress = Math.min(100, app.progress + value);
    document.getElementById("progressText").textContent = app.progress + "%";
    document.getElementById("progressFill").style.width = app.progress + "%";
  
    if(app.progress >= 100){
      setTimeout(()=>showCinematic(),600);
    }
  }
  
  function showCinematic(){
    document.getElementById("cinematicFinal").classList.add("show");
    fireworks(true);
  }
  
  function closeCinematic(){
    document.getElementById("cinematicFinal").classList.remove("show");
  }
  
  function scrollToSection(id){
    const section = document.getElementById(id);
    if(section) section.scrollIntoView({behavior:"smooth"});
  }
  
  function getTarget(){
    const now = new Date();
    let target = new Date(now.getFullYear(),3,27,0,0,0);
    if(now > target) target = new Date(now.getFullYear()+1,3,27,0,0,0);
    return target;
  }
  
  function updateCountdown(){
    const now = new Date();
    const start = new Date(now.getFullYear(),3,27,0,0,0);
    const end = new Date(now.getFullYear(),3,27,23,59,59);
    let diff = getTarget() - now;
  
    if(now >= start && now <= end){
      diff = 0;
      document.getElementById("status").textContent = "🎉 ¡Hoy es 27 de abril! Feliz cumpleaños, Grechy 💖";
    }
  
    const d = Math.floor(diff / 86400000);
    const h = Math.floor(diff / 3600000) % 24;
    const m = Math.floor(diff / 60000) % 60;
    const s = Math.floor(diff / 1000) % 60;
  
    setText("days", d);
    setText("hours", h);
    setText("minutes", m);
    setText("seconds", s);
    setText("miniDays", d);
    setText("miniHours", h);
    setText("miniMinutes", m);
    setText("miniSeconds", s);
  }
  
  function setText(id,value){
    const el = document.getElementById(id);
    if(el) el.textContent = String(Math.max(0,value)).padStart(2,"0");
  }
  
  function openLetter(){
    document.getElementById("letterModal").classList.add("show");
    addProgress("letter",15);
  }
  
  function closeLetter(){
    document.getElementById("letterModal").classList.remove("show");
  }
  
  function showSecret(){
    document.getElementById("secretModal").classList.add("show");
    addProgress("secret",20);
  }
  
  function hideSecret(){
    document.getElementById("secretModal").classList.remove("show");
  }
  
  function restartTyping(){
    clearTimeout(app.typingTimer);
    app.typingIndex = 0;
    const box = document.getElementById("typewriter");
    if(box) box.textContent = "";
    typeWriter();
  }
  
  function typeWriter(){
    const box = document.getElementById("typewriter");
    if(!box) return;
  
    if(app.typingIndex < app.typingText.length){
      box.textContent += app.typingText.charAt(app.typingIndex);
      app.typingIndex++;
      app.typingTimer = setTimeout(typeWriter,22);
    }
  }
  
  function randomCompliment(){
    const result = document.getElementById("wishResult");
    result.textContent = compliments[Math.floor(Math.random()*compliments.length)];
    addProgress("compliment",10);
  }
  
  function flipCard(card){
    card.classList.toggle("flipped");
    addProgress("memory",10);
  }
  
  function toggleEnvelope(){
    const envelope = document.getElementById("envelope");
    envelope.classList.toggle("opened");
  
    if(envelope.classList.contains("opened")){
      fireworks(false);
      addProgress("envelope",15);
    }
  }
  
  function createCandlesGame(){
    const game = document.getElementById("candlesGame");
    if(!game) return;
  
    game.innerHTML = "";
    app.litCandles = 0;
    updateCandleCounter();
  
    for(let i=1; i<=20; i++){
      const candle = document.createElement("div");
      candle.className = "candle";
      candle.dataset.number = i;
      candle.innerHTML = "<span>🕯️</span>";
      candle.onclick = () => lightCandle(candle);
      game.appendChild(candle);
    }
  }
  
  function lightCandle(candle){
    if(candle.classList.contains("lit")) return;
  
    candle.classList.add("lit");
    candle.innerHTML = "<span>🔥</span>";
    app.litCandles++;
    updateCandleCounter();
  
    if(app.litCandles === 20){
      document.getElementById("wishResult").textContent =
        "🎉 ¡Las 20 velitas están encendidas! Grechy, que tus 20 lleguen llenos de amor bonito, paz, alegría y sueños cumplidos. 💖";
      fireworks(true);
      playMelody();
      addProgress("candles",20);
    }
  }
  
  function updateCandleCounter(){
    const counter = document.getElementById("candleCounter");
    if(counter) counter.textContent = app.litCandles;
  }
  
  function resetCandles(){
    createCandlesGame();
    const result = document.getElementById("wishResult");
    if(result){
      result.textContent = "Cuando enciendas las 20 velitas aparecerá una sorpresa para Grechy. 💖";
    }
  }
  
  function lightRandomCandle(){
    const candles = [...document.querySelectorAll(".candle:not(.lit)")];
    if(candles.length === 0) return;
    const random = candles[Math.floor(Math.random() * candles.length)];
    lightCandle(random);
  }
  
  function create20Wishes(){
    const box = document.getElementById("wishes20");
    if(!box) return;
  
    wishes20.forEach((wish,index)=>{
      const card = document.createElement("div");
      card.className = "wish20";
      card.innerHTML = `<b>${index + 1}</b><span>${wish}</span>`;
      card.onclick = () => {
        card.style.background = "linear-gradient(180deg,rgba(255,226,138,.22),rgba(255,98,182,.14))";
        addProgress("wishes20",10);
        fireworks(false);
      };
      box.appendChild(card);
    });
  }
  
  function downloadMemory(){
    const text = `Para Grechy 💖
  
  Feliz cumpleaños.
  
  Que tus 20 años lleguen con paz, alegría, amor bonito y sueños cumplidos.
  Nunca olvides que eres una persona muy especial, con una esencia que ilumina sin esfuerzo.
  
  Hecho con cariño para ti. ✨`;
  
    const blob = new Blob([text], {type:"text/plain"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Para-Grechy.txt";
    a.click();
    URL.revokeObjectURL(url);
    addProgress("download",10);
  }
  
  function ensureAudio(){
    if(!app.audioCtx){
      app.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return app.audioCtx;
  }
  
  function playTone(freq,start,duration,volume=0.18){
    const ctx = ensureAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
  
    osc.type = "sine";
    osc.frequency.value = freq;
  
    gain.gain.setValueAtTime(0.0001,start);
    gain.gain.exponentialRampToValueAtTime(volume,start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001,start + duration);
  
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
  }
  
  async function playMelody(){
    const ctx = ensureAudio();
    if(ctx.state === "suspended") await ctx.resume();
  
    const melody = [
      [392,.35],[392,.35],[440,.65],[392,.65],[523,.65],[494,.9],
      [392,.35],[392,.35],[440,.65],[392,.65],[587,.65],[523,.9],
      [392,.35],[392,.35],[784,.65],[659,.65],[523,.65],[494,.65],[440,.9],
      [698,.35],[698,.35],[659,.65],[523,.65],[587,.65],[523,1.1]
    ];
  
    let t = ctx.currentTime + 0.05;
    melody.forEach(([note,dur])=>{
      playTone(note,t,dur,0.18);
      t += dur;
    });
  
    addProgress("music",10);
  }
  
  const canvas = document.getElementById("fxCanvas");
  const ctx = canvas.getContext("2d");
  
  function resizeCanvas(){
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(ratio,0,0,ratio,0,0);
  }
  
  function initParticles(){
    app.particles = Array.from({length:120},()=>({
      x:Math.random()*window.innerWidth,
      y:Math.random()*window.innerHeight,
      r:Math.random()*2.1 + .7,
      dx:(Math.random()-.5)*.32,
      dy:(Math.random()-.5)*.32,
      a:Math.random()*.75 + .22
    }));
  }
  
  function createBurst(x,y,epic=false){
    const colors = ["#ff6fb7","#ffe28a","#ffffff","#cba4ff","#9cf7ff","#ffb7d8"];
    const total = epic ? 180 : 90;
  
    for(let i=0;i<total;i++){
      const angle = Math.random()*Math.PI*2;
      const speed = Math.random()*(epic ? 5.4 : 3.4) + 1.2;
  
      app.bursts.push({
        x,y,
        dx:Math.cos(angle)*speed,
        dy:Math.sin(angle)*speed,
        life:Math.random()*60 + 50,
        size:Math.random()*3.2 + 1.2,
        color:colors[Math.floor(Math.random()*colors.length)]
      });
    }
  }
  
  function fireworks(epic=false){
    const amount = epic ? 8 : 3;
  
    for(let i=0;i<amount;i++){
      setTimeout(()=>{
        createBurst(
          120 + Math.random()*(window.innerWidth - 240),
          100 + Math.random()*(window.innerHeight*.45),
          epic
        );
      },i*240);
    }
  }
  
  function grandFinal(){
    playMelody();
    fireworks(true);
    showCinematic();
    addProgress("final",20);
  }
  
  function animate(){
    ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
  
    app.particles.forEach(p=>{
      p.x += p.dx;
      p.y += p.dy;
  
      if(p.x < 0 || p.x > window.innerWidth) p.dx *= -1;
      if(p.y < 0 || p.y > window.innerHeight) p.dy *= -1;
  
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${p.a})`;
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    });
  
    for(let i=app.bursts.length-1;i>=0;i--){
      const b = app.bursts[i];
      b.life--;
      b.x += b.dx;
      b.y += b.dy;
      b.dy += .035;
  
      ctx.globalAlpha = Math.max(b.life/100,0);
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x,b.y,b.size,0,Math.PI*2);
      ctx.fill();
      ctx.globalAlpha = 1;
  
      if(b.life <= 0) app.bursts.splice(i,1);
    }
  
    requestAnimationFrame(animate);
  }
  
  function createFloatingHearts(){
    const container = document.getElementById("floatingHearts");
    const icons = ["💖","🌷","✨","💫","🌙","💗"];
  
    for(let i=0;i<36;i++){
      const heart = document.createElement("div");
      heart.className = "float-heart";
      heart.textContent = icons[Math.floor(Math.random()*icons.length)];
      heart.style.left = Math.random()*100 + "vw";
      heart.style.animationDuration = (9 + Math.random()*12) + "s";
      heart.style.animationDelay = Math.random()*8 + "s";
      heart.style.fontSize = (16 + Math.random()*20) + "px";
      container.appendChild(heart);
    }
  }
  
  document.addEventListener("click",(e)=>{
    const heart = document.createElement("div");
    heart.className = "click-heart";
    heart.textContent = ["💖","✨","🌷","💫"][Math.floor(Math.random()*4)];
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),900);
  
    if(e.target.classList.contains("modal")){
      closeLetter();
      hideSecret();
    }
  });
  
  window.addEventListener("keydown",(e)=>{
    if(e.key === "Escape"){
      closeLetter();
      hideSecret();
      closeCinematic();
    }
  });
  
  window.addEventListener("resize",()=>{
    resizeCanvas();
    initParticles();
  });
  
  resizeCanvas();
  initParticles();
  animate();
  createFloatingHearts();
  createCandlesGame();
  create20Wishes();
  updateCountdown();
  setInterval(updateCountdown,1000);
  restartTyping();
  
  if(new Date().getMonth() === 3 && new Date().getDate() === 27){
    setTimeout(()=>fireworks(true),1000);
  }