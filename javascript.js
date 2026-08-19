  // ---------- Mobile nav ----------
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // ---------- Package selection + calculator ----------
  const pkgCards = document.querySelectorAll('.pkg-card');
  const hoursRange = document.getElementById('hoursRange');
  const hoursVal = document.getElementById('hoursVal');
  const calcPkgName = document.getElementById('calcPkgName');
  const calcMembers = document.getElementById('calcMembers');
  const calcTotal = document.getElementById('calcTotal');
  const fpkgSelect = document.getElementById('fpkg');

  let currentPkg = { name: 'Full Brass Band', rate: 3200, members: 30 };

  function fmtPeso(n){
    return '₱' + n.toLocaleString('en-PH');
  }

  function recalc(){
    const hours = parseInt(hoursRange.value, 10);
    hoursVal.textContent = hours;
    calcPkgName.textContent = currentPkg.name;
    calcMembers.textContent = currentPkg.members;
    calcTotal.textContent = fmtPeso(currentPkg.rate * hours);
  }

  pkgCards.forEach(card => {
    card.addEventListener('click', () => {
      pkgCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      currentPkg = {
        name: card.dataset.name,
        rate: parseInt(card.dataset.rate, 10),
        members: parseInt(card.dataset.members, 10)
      };
      recalc();
    });
  });
  hoursRange.addEventListener('input', recalc);
  recalc();

  document.getElementById('useEstimateBtn').addEventListener('click', () => {
    // sync select box with chosen package if it matches an option
    const options = Array.from(fpkgSelect.options).map(o => o.value);
    if(options.includes(currentPkg.name)){
      fpkgSelect.value = currentPkg.name;
    }
    document.getElementById('fmsg').value =
      `Interesado ako sa ${currentPkg.name} package (${hoursVal.textContent} oras, tantiyang halaga: ${calcTotal.textContent}).`;
    document.getElementById('book').scrollIntoView({behavior:'smooth'});
    document.getElementById('fname').focus({preventScroll:true});
  });

  // ---------- Gallery lightbox ----------
  const lightbox = document.getElementById('lightbox');
  const lbEmoji = document.getElementById('lbEmoji');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');

  document.querySelectorAll('.g-card').forEach(card => {
    card.addEventListener('click', () => {
      lbEmoji.textContent = card.dataset.emoji;
      lbTitle.textContent = card.dataset.title;
      lbDesc.textContent = card.dataset.desc;
      lightbox.classList.add('show');
    });
  });
  document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('show'));
  lightbox.addEventListener('click', e => { if(e.target === lightbox) lightbox.classList.remove('show'); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') lightbox.classList.remove('show'); });

  // ---------- Countdown ----------
  const eventDateInput = document.getElementById('eventDate');
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMin = document.getElementById('cdMin');
  const cdSec = document.getElementById('cdSec');
  const cdMsg = document.getElementById('cdMsg');
  let countdownTimer = null;

  function startCountdown(dateStr){
    if(countdownTimer) clearInterval(countdownTimer);
    const target = new Date(dateStr + 'T00:00:00');
    if(isNaN(target.getTime())){
      cdMsg.textContent = 'Pumili muna ng wastong petsa 🙏';
      return;
    }
    function tick(){
      const now = new Date();
      const diff = target - now;
      if(diff <= 0){
        cdDays.textContent = '0'; cdHours.textContent = '0'; cdMin.textContent = '0'; cdSec.textContent = '0';
        cdMsg.textContent = 'Fiesta time na! 🎉🥁 Sisimulan na ang parada!';
        clearInterval(countdownTimer);
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      cdDays.textContent = d; cdHours.textContent = h; cdMin.textContent = m; cdSec.textContent = s;
      cdMsg.textContent = `Ihanda na ang kompas at trumpeta — palapit na ang saya! 🎺`;
    }
    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  document.getElementById('setDateBtn').addEventListener('click', () => {
    if(!eventDateInput.value){
      cdMsg.textContent = 'Pumili muna ng petsa para magsimula 📅';
      return;
    }
    startCountdown(eventDateInput.value);
  });

  // ---------- Testimonials carousel ----------
  const testiCards = document.querySelectorAll('.testi-card');
  const dotsWrap = document.getElementById('testiDots');
  let testiIndex = 0;
  let testiTimer = null;

  testiCards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => showTesti(i));
    dotsWrap.appendChild(d);
  });
  const dots = dotsWrap.querySelectorAll('.dot');

  function showTesti(i){
    testiCards[testiIndex].classList.remove('active');
    dots[testiIndex].classList.remove('active');
    testiIndex = (i + testiCards.length) % testiCards.length;
    testiCards[testiIndex].classList.add('active');
    dots[testiIndex].classList.add('active');
  }
  document.getElementById('testiPrev').addEventListener('click', () => { showTesti(testiIndex - 1); resetAuto(); });
  document.getElementById('testiNext').addEventListener('click', () => { showTesti(testiIndex + 1); resetAuto(); });

  function resetAuto(){
    clearInterval(testiTimer);
    testiTimer = setInterval(() => showTesti(testiIndex + 1), 6000);
  }
  resetAuto();

  // ---------- FAQ accordion ----------
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });

  // ---------- Booking form (sends straight to email via Web3Forms) ----------
  const bookForm = document.getElementById('bookForm');
  const formSuccess = document.getElementById('formSuccess');
  const formError = document.getElementById('formError');
  const submitBtn = document.getElementById('submitBtn');

  bookForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formSuccess.classList.remove('show');
    formError.classList.remove('show');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Pinapadala...';

    const formData = new FormData(bookForm);
    const payload = Object.fromEntries(formData);

    try{
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if(response.status === 200 && result.success){
        formSuccess.classList.add('show');
        launchConfetti();
        bookForm.reset();
      } else {
        console.error('Web3Forms error:', result);
        formError.classList.add('show');
      }
    } catch(err){
      console.error('Network error:', err);
      formError.classList.add('show');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = '🎉 Ipadala ang Inquiry';
      setTimeout(() => { formSuccess.classList.remove('show'); formError.classList.remove('show'); }, 7000);
    }
  });

  function launchConfetti(){
    const colors = ['#E8442B', '#FFC72C', '#1D3E9C', '#1F9D55', '#7A2E8C'];
    for(let i = 0; i < 60; i++){
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
      piece.style.opacity = 0.85;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 4200);
    }
  }
