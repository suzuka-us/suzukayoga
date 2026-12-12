(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
 
<header class="flex items-center justify-between px-8 py-5">

  <!-- ロゴ -->
  <h1 class="text-2xl font-light tracking-wide">
    Suzuka Yoga
  </h1>

  <!-- PC用メニュー -->
  <nav class="hidden md:block">
    <ul class="flex gap-8 text-sm">
      <li><a href="/index.html">HOME</a></li>
      <li><a href="/instructor.html">INSTRUCTOR</a></li>
      <li><a href="/lesson.html">LESSON</a></li>
      <li><a href="/schedule.html">SCHEDULE</a></li>
      <li><a href="/contact.html">CONTACT</a></li>
    </ul>
  </nav>

  <!-- スマホ用ハンバーガー -->
  <button
    id="menu-button"
    class="text-2xl md:hidden"
    aria-label="メニューを開く"
  >
    ☰
  </button>

  </header>

<div
  id="mobile-menu"
  class="hidden border-t border-gray-100 px-8 py-6 md:hidden"
>
  <ul class="space-y-5 text-sm">
    <li><a href="/index.html">HOME</a></li>
    <li><a href="/instructor.html">INSTRUCTOR</a></li>
    <li><a href="/lesson.html">LESSON</a></li>
    <li><a href="/schedule.html">SCHEDULE</a></li>
    <li><a href="/contact.html">CONTACT</a></li>
  </ul>
</div>



  <main>
  <section
  id="home"
  class="relative min-h-[600px] md:min-h-[700px] overflow-hidden"
>

    <!-- 背景画像 -->
    <img
      src="/src/assets/yoga-hero.jpg"
      alt="ヨガをしている女性"
      class="absolute inset-0 h-full w-full object-cover"
    />

    <!-- 画像の上に重ねる薄い白 -->
    <div class="absolute inset-0 bg-white/30"></div>


    <!-- 東京の天気 -->
    <p
      id="weather"
      class="absolute left-8 top-8 z-20 text-lg tracking-wide text-gray-900"
    >
      天気を読み込み中...
    </p>


    <!-- 中央のメインコンテンツ -->
    <div
      class="relative z-10 flex min-h-[600px] md:min-h-[700px] items-center justify-center px-6 text-center"
    >
     <div>

  <p class="mb-4 text-sm tracking-[0.3em] text-gray-700">
    SUZUKA YOGA
  </p>

  <h2 class="text-3xl md:text-5xl font-light tracking-wide text-gray-800">
    心と体を整えるヨガ
  </h2>

  <p class="mt-18 leading-8 text-gray-700">
    初心者の方でも安心して始められる<br />
    オンラインヨガレッスン
  </p>

  <a
    href="/lesson.html"
    class="mt-8 inline-block rounded-full bg-sky-400 px-8 py-3 text-white transition hover:bg-sky-500"
  >
    レッスンを見る
  </a>

  <p class="mt-15 text-lg text-gray-600">
    プライベートレッスン ¥4,000
  </p>

</div>

  </section>
</main>
`,fetch(`https://api.open-meteo.com/v1/forecast?latitude=35.68&longitude=139.76&current=temperature_2m,weather_code&timezone=Asia%2FTokyo`).then(e=>e.json()).then(e=>{let t=e.current.temperature_2m,n=e.current.weather_code,r=``,i=``;n===0?(r=`☀️`,i=`意識的に呼吸をする`):n>=1&&n<=3?(r=`☁️`,i=`ゆっくり深呼吸`):n>=51&&n<=67?(r=`☔️`,i=`ヨガをして気分転換を♪`):n>=71&&n<=77?(r=`❄️`,i=`温かくして過ごしましょう。`):n>=80&&n<=82?(r=`🌧️`,i=`雨の日の静けさに寄り添いながら`):n>=95&&(r=`⛈️`,i=`ゆっくり過ごしましょう。`),document.querySelector(`#weather`).textContent=`${r} 東京 ${t}℃ ${i}`}).catch(()=>{document.querySelector(`#weather`).textContent=`天気を取得できませんでした。`});var e=document.querySelector(`#menu-button`),t=document.querySelector(`#mobile-menu`);e?.addEventListener(`click`,()=>{t?.classList.toggle(`hidden`)});