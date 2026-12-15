
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 
// Discord Adresim: discord.gg/zaman -- author: beqeend -- 

(function () {
  'use strict';

  var START_YEAR = 2024;
  var START_MONTH = 11;
  var START_DAY = 21;
  var START_DATE = new Date(START_YEAR, START_MONTH, START_DAY, 0, 0, 0);

  var STORAGE_KEYS = {
    hearts: 'bsz_heart_count_v2',
    notes: 'bsz_couple_notes_v1',
    bucket: 'bsz_bucket_list_v1',
    gateUnlocked: 'bsz_site_unlocked_v1',
    gateAttempts: 'bsz_gate_attempts_v1'
  };

  var MEMORIES = [
    {
      id: 'img-3916',
      type: 'image',
      orientation: 'portrait',
      webp: 'assets/web/photos/IMG_3916.webp',
      orig: 'assets/resim/IMG_3916.JPG',
      width: 480,
      height: 640,
      date: '22 Aralık 2024',
      title: 'İlk Günün Ertesi',
      desc: '21 Aralık’tan hemen bir gün sonra, sıcacık ilk yan yana tebessümümüz.',
      categories: ['winter']
    },
    {
      id: 'img-4038',
      type: 'image',
      orientation: 'landscape',
      webp: 'assets/web/photos/IMG_4038.webp',
      orig: 'assets/resim/IMG_4038.jpg',
      width: 640,
      height: 480,
      date: '2 Ocak 2025',
      title: 'Deniz Kıyısında Kış',
      desc: 'Yeni yılın ilk günlerinde serin deniz havasına karşı yan yana.',
      categories: ['winter', 'sea']
    },
    {
      id: 'img-3928',
      type: 'image',
      orientation: 'portrait',
      webp: 'assets/web/photos/IMG_3928.webp',
      orig: 'assets/resim/IMG_3928.jpeg',
      width: 900,
      height: 1200,
      date: '9 Ocak 2025',
      title: 'Sıcak Bir Ocak Akşamı',
      desc: 'Dışarısı soğukken bile yan yana olunca her yer sıcacık.',
      categories: ['winter']
    },
    {
      id: 'img-4027',
      type: 'image',
      orientation: 'portrait',
      webp: 'assets/web/photos/IMG_4027.webp',
      orig: 'assets/resim/IMG_4027.jpeg',
      width: 900,
      height: 1200,
      date: '6 Şubat 2025',
      title: 'Gece Yürüyüşü',
      desc: 'Sokak lambalarının altında hiç bitmesini istemediğimiz akşam yürüyüşü.',
      categories: ['winter']
    },
    {
      id: 'img-4031',
      type: 'image',
      orientation: 'portrait',
      webp: 'assets/web/photos/IMG_4031.webp',
      orig: 'assets/resim/IMG_4031.jpeg',
      width: 900,
      height: 1200,
      date: '6 Şubat 2025',
      title: 'Yanağa Bir Tebessüm',
      desc: 'Aynı gecenin en tatlı, en samimi karesi.',
      categories: ['winter']
    },
    {
      id: 'img-4107',
      type: 'image',
      orientation: 'portrait',
      webp: 'assets/web/photos/IMG_4107.webp',
      orig: 'assets/resim/IMG_4107.jpeg',
      width: 900,
      height: 1200,
      date: '14 Şubat 2025',
      title: 'İlk 14 Şubatımız',
      desc: 'Mavi saatte deniz manzarası ve şehir ışıklarıyla ilk Sevgililer Günü hatıramız.',
      categories: ['winter', 'sea']
    },
    {
      id: 'img-4153',
      type: 'video',
      orientation: 'portrait',
      mp4: 'assets/web/IMG_4153.mp4',
      orig: 'assets/resim/IMG_4153.MOV',
      poster: 'assets/web/IMG_4153-poster.webp',
      width: 720,
      height: 1280,
      date: 'Kış Hatırası',
      title: 'Kar Altında Gülüşümüz',
      desc: 'Yağan kar tanelerinin altında kapüşonları çekip gülümsediğimiz unutulmaz video anımız.',
      categories: ['winter', 'video']
    },
    {
      id: 'img-852c',
      type: 'image',
      orientation: 'landscape',
      webp: 'assets/web/photos/852cb80c-5518-4845-ba31-496500483856.webp',
      orig: 'assets/resim/852cb80c-5518-4845-ba31-496500483856.JPG',
      width: 1200,
      height: 900,
      date: 'Altın Saat',
      title: 'Boğazda Gün Batımı',
      desc: 'Güneş suyun üzerinde altın rengine dönerken deniz kıyısında en güzel karemiz.',
      categories: ['sea']
    },
    {
      id: 'img-97c5',
      type: 'image',
      orientation: 'landscape',
      webp: 'assets/web/photos/97c54229-075b-409f-9cf5-1934e24d7302.webp',
      orig: 'assets/resim/97c54229-075b-409f-9cf5-1934e24d7302.JPG',
      width: 1200,
      height: 900,
      date: 'Güneşli Bir Gün',
      title: 'Güneşli Sohbet',
      desc: 'Açık havada yan yana, yüzümüzde aynı huzurlu tebessüm.',
      categories: ['recent']
    },
    {
      id: 'img-af67',
      type: 'image',
      orientation: 'landscape',
      webp: 'assets/web/photos/af67c0cc-ecda-465b-affe-b09453bc6c48.webp',
      orig: 'assets/resim/af67c0cc-ecda-465b-affe-b09453bc6c48.JPG',
      width: 1200,
      height: 900,
      date: 'Şehir Gezisi',
      title: 'Taş Sokaklarda',
      desc: 'Birlikte keşfettiğimiz sokaklar ve o günün keyifli yürüyüşü.',
      categories: ['recent']
    },
    {
      id: 'img-6487',
      type: 'image',
      orientation: 'portrait',
      webp: 'assets/web/photos/IMG_6487.webp',
      orig: 'assets/resim/IMG_6487.JPG',
      width: 900,
      height: 1200,
      date: '22 Mart 2026',
      title: 'Fener Işığında Akşam',
      desc: 'Bahar akşamının sıcak ışığında yan yana gülüşümüz.',
      categories: ['recent']
    },
    {
      id: 'img-8718',
      type: 'image',
      orientation: 'portrait',
      webp: 'assets/web/photos/IMG_8718.webp',
      orig: 'assets/resim/IMG_8718.jpeg',
      width: 900,
      height: 1200,
      date: '23 Ağustos 2026',
      title: 'Gün Batımı Kumsalı',
      desc: 'Kumsalda akşamüstü gökyüzü pembeye dönerken huzurlu bir yaz hatırası.',
      categories: ['sea', 'recent']
    },
    {
      id: 'img-9139',
      type: 'image',
      orientation: 'landscape',
      webp: 'assets/web/photos/IMG_9139.webp',
      orig: 'assets/resim/IMG_9139.jpeg',
      width: 1200,
      height: 900,
      date: '4 Ekim 2026',
      title: 'Sonbahar Buluşması',
      desc: 'Birlikte güzel bir akşam yemeği ve eksilmeyen neşemiz.',
      categories: ['recent']
    },
    {
      id: 'img-091e',
      type: 'image',
      orientation: 'landscape',
      webp: 'assets/web/photos/091e3f2f-e947-4a6b-8a2d-99626c961e26.webp',
      orig: 'assets/resim/091e3f2f-e947-4a6b-8a2d-99626c961e26.JPG',
      width: 1200,
      height: 900,
      date: 'Sıcak Bir Akşam',
      title: 'En Tatlı Akşam Karesi',
      desc: 'Akşam ışıkları altında kalbimizi ısıtan sıcacık bir hatıra.',
      categories: ['recent']
    }
  ];

  var TIMELINE_ITEMS = [
    {
      date: '21 Aralık 2024',
      title: 'Hikâyemizin Başlangıcı',
      desc: 'En uzun kış gecesinde iki kalbin aynı hikâyeye "evet" dediği gün.',
      memoryId: null
    },
    {
      date: '22 Aralık 2024',
      title: 'İlk Sabahın Ertesi',
      desc: 'İlişkimizin hemen ertesi günü çekilen o sıcacık ilk kare.',
      memoryId: 'img-3916'
    },
    {
      date: '2 Ocak 2025',
      title: 'Deniz Kenarında Yeni Yıl',
      desc: 'Yeni yıla birbirimizin yanında, serin deniz kıyısında merhaba dedik.',
      memoryId: 'img-4038'
    },
    {
      date: '6 Şubat 2025',
      title: 'Gece Yürüyüşü ve Gülüşler',
      desc: 'Kış soğuğunda sokak lambalarının altında içimizi ısıtan anlar.',
      memoryId: 'img-4031'
    },
    {
      date: '14 Şubat 2025',
      title: 'İlk Sevgililer Günümüz',
      desc: 'Mavi saatte deniz ve ışıklar önünde ilk 14 Şubat hatırası.',
      memoryId: 'img-4107'
    },
    {
      date: 'Kış Hatırası',
      title: 'Kar Yağarken Yan Yana',
      desc: 'Kar tanelerinin altında gülümseyerek çektiğimiz o özel video.',
      memoryId: 'img-4153'
    },
    {
      date: '22 Mart 2026',
      title: 'Bahar Akşamı',
      desc: 'Birlikte büyüyen ikinci yılımızda aynı heyecan ve aynı sıcaklık.',
      memoryId: 'img-6487'
    },
    {
      date: '23 Ağustos 2026',
      title: 'Kumsalda Gün Batımı',
      desc: 'Arka plandaki dalgaların sesiyle aynı sahilde, gökyüzü kızıllığında.',
      memoryId: 'img-8718'
    },
    {
      date: '4 Ekim 2026 & Sonsuza',
      title: 'Her Mevsim Birlikte',
      desc: 'Birlikte geçen her gün yeni bir anı, önümüzde nice 21 Aralıklar var.',
      memoryId: 'img-9139'
    }
  ];

  var LOVE_NOTES = [
    { text: 'Gözlerinin içine baktığımda dünyanın bütün gürültüsü susuyor, geriye sadece huzur kalıyor.', tag: 'Huzur' },
    { text: '21 Aralık 2024 en uzun geceydi ama sen hayatıma girdiğin için benim en aydınlık günüme dönüştü.', tag: '21.12.2024' },
    { text: 'En sıradan akşam yürüyüşünü bile ömürlük bir hatıraya çevirebilmeni seviyorum.', tag: 'Anılar' },
    { text: 'Kar yağarken üşüsek bile elini tuttuğum an içimin sıcacık olmasını seviyorum.', tag: 'Kış & Kar' },
    { text: 'Gülüşün, gün batımında denize düşen o altın ışık kadar güzel ve samimi.', tag: 'Gün Batımı' },
    { text: 'Yanında kendim olabildiğim, hiç rol yapmadan saatlerce susup yine de anlaşabildiğim tek yer sensin.', tag: 'Samimiyet' },
    { text: 'Her ayın 21’inde takvime bakıp "bir ay daha yan yana büyüdük" demeyi seviyorum.', tag: 'Aydönümü' },
    { text: 'Zor günlerde bile sesindeki sakinlikle her şeyi yoluna koyabilmeni seviyorum.', tag: 'Destek' },
    { text: 'Birlikte çekildiğimiz her fotoğrafta gözlerimizdeki o aynı parıltıyı seviyorum.', tag: 'Fotoğraflar' },
    { text: 'Geleceğe dair kurduğum bütün güzel planların içinde senin adının geçmesini seviyorum.', tag: 'Gelecek' },
    { text: 'Kıyıya vuran dalgalar gibi sakin ama bir o kadar da sonsuz bir sevgiyle bağlıyım sana.', tag: 'Sonsuzluk' },
    { text: 'İyi ki benim hikâyemsin, iyi ki 21 Aralık’ta yolumuz sonsuza dek birleşti.', tag: 'İyi Ki Biz' }
  ];

  var DEFAULT_BUCKET = [
    { id: 'b1', text: 'İlk kar yağışında yan yana video çekmek', done: true },
    { id: 'b2', text: 'Gün batımında sahilde yürüyüş yapmak', done: true },
    { id: 'b3', text: 'İlk 14 Şubat’ı deniz kenarında kutlamak', done: true },
    { id: 'b4', text: 'Her 21 Aralık’ta bu sayfaya yeni anılar eklemek', done: false },
    { id: 'b5', text: 'Birlikte uzun bir yaz tatili yoluna çıkmak', done: false },
    { id: 'b6', text: 'Yıllar sonra bile aynı heyecanla el ele yürümek', done: false }
  ];

  var DEFAULT_WALL_NOTES = [
    {
      id: 'n1',
      author: 'Barış',
      text: '21.12.2024 hayatımın en güzel başlangıcı. İyi ki varsın Şevval Zehra.',
      date: '21.12.2024'
    },
    {
      id: 'n2',
      author: 'Şevval Zehra',
      text: 'Seninle geçen her mevsim, yan yana olduğumuz her an çok özel.',
      date: '14.02.2025'
    },
    {
      id: 'n3',
      author: 'İkimiz',
      text: 'Denizin kıyısında batmayan güneş gibi, nice güzel 21 Aralık’lara.',
      date: 'Hatıra'
    }
  ];

  var bgUserPaused = false;
  var activeFilter = 'all';
  var filteredMemories = MEMORIES.slice();
  var lightboxIndex = 0;
  var jarIndex = 0;
  var heartCount = 0;
  var activeHeartParticles = 0;
  var lastCounterCache = {};

  function $(id) {
    return document.getElementById(id);
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatNumberTR(n) {
    return n.toLocaleString('tr-TR');
  }

  function setTextIfChanged(id, val) {
    var s = String(val);
    if (lastCounterCache[id] !== s) {
      var el = $(id);
      if (el) el.textContent = s;
      lastCounterCache[id] = s;
    }
  }

  function getCalendarElapsed(start, now) {
    if (now < start) {
      return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    var years = now.getFullYear() - start.getFullYear();
    var months = now.getMonth() - start.getMonth();
    var days = now.getDate() - start.getDate();
    var hours = now.getHours() - start.getHours();
    var minutes = now.getMinutes() - start.getMinutes();
    var seconds = now.getSeconds() - start.getSeconds();

    if (seconds < 0) {
      seconds += 60;
      minutes -= 1;
    }
    if (minutes < 0) {
      minutes += 60;
      hours -= 1;
    }
    if (hours < 0) {
      hours += 24;
      days -= 1;
    }
    if (days < 0) {
      var prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    return {
      years: Math.max(0, years),
      months: Math.max(0, months),
      days: Math.max(0, days),
      hours: Math.max(0, hours),
      minutes: Math.max(0, minutes),
      seconds: Math.max(0, seconds)
    };
  }

  function updateCounters() {
    var now = new Date();
    var elapsed = getCalendarElapsed(START_DATE, now);

    setTextIfChanged('cnt-years', elapsed.years);
    setTextIfChanged('cnt-months', elapsed.months);
    setTextIfChanged('cnt-days', elapsed.days);
    setTextIfChanged('cnt-hours', pad2(elapsed.hours));
    setTextIfChanged('cnt-minutes', pad2(elapsed.minutes));
    setTextIfChanged('cnt-seconds', pad2(elapsed.seconds));

    var diffMs = Math.max(0, now.getTime() - START_DATE.getTime());
    var totalDays = Math.floor(
      (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(START_YEAR, START_MONTH, START_DAY)) / 86400000
    );
    totalDays = Math.max(0, totalDays);
    var totalHours = Math.floor(diffMs / 3600000);
    var totalMinutes = Math.floor(diffMs / 60000);
    var heartbeats = totalMinutes * 72;

    setTextIfChanged('total-days', formatNumberTR(totalDays));
    setTextIfChanged('total-hours', formatNumberTR(totalHours));
    setTextIfChanged('total-minutes', formatNumberTR(totalMinutes));
    setTextIfChanged('total-heartbeats', formatNumberTR(heartbeats));

    var totalMonthversaries = elapsed.years * 12 + elapsed.months;
    var seasonsCount = Math.max(1, Math.floor(totalDays / 91) + 1);
    setTextIfChanged('stat-monthversaries', totalMonthversaries + ' Ay');
    setTextIfChanged('stat-seasons', seasonsCount + ' Mevsim');
    setTextIfChanged('footer-days-text', '21.12.2024’ten bu yana ' + formatNumberTR(totalDays) + '. günümüz.');

    var isAnniversaryToday = now.getMonth() === START_MONTH && now.getDate() === START_DAY;
    var annivNum = now.getFullYear() - START_YEAR;
    if (isAnniversaryToday) {
      setTextIfChanged('anniversary-title', annivNum + '. Yıldönümü Günü');
      setTextIfChanged('anniversary-countdown', 'Yıldönümümüz Kutlu Olsun!');
      setTextIfChanged('anniversary-note', 'Bugün tam ' + annivNum + ' yılı yan yana geride bıraktık.');
    } else {
      var targetYear = now.getFullYear();
      var nextAnniv = new Date(targetYear, START_MONTH, START_DAY, 0, 0, 0);
      if (now >= nextAnniv) {
        targetYear += 1;
        nextAnniv = new Date(targetYear, START_MONTH, START_DAY, 0, 0, 0);
      }
      var upcomingNum = targetYear - START_YEAR;
      var remMs = nextAnniv.getTime() - now.getTime();
      var rDays = Math.floor(remMs / 86400000);
      var rHours = Math.floor((remMs % 86400000) / 3600000);
      var rMins = Math.floor((remMs % 3600000) / 60000);
      var rSecs = Math.floor((remMs % 60000) / 1000);

      setTextIfChanged('anniversary-title', upcomingNum + '. Yıldönümüne Kalan');
      setTextIfChanged('anniversary-countdown', rDays + ' Gün ' + pad2(rHours) + ':' + pad2(rMins) + ':' + pad2(rSecs));
      setTextIfChanged('anniversary-note', '21 Aralık ' + targetYear + ' için geri sayım devam ediyor.');
    }

    var prev21, next21;
    if (now.getDate() >= START_DAY) {
      prev21 = new Date(now.getFullYear(), now.getMonth(), START_DAY, 0, 0, 0);
      next21 = new Date(now.getFullYear(), now.getMonth() + 1, START_DAY, 0, 0, 0);
    } else {
      prev21 = new Date(now.getFullYear(), now.getMonth() - 1, START_DAY, 0, 0, 0);
      next21 = new Date(now.getFullYear(), now.getMonth(), START_DAY, 0, 0, 0);
    }
    var monthSpan = Math.max(1, next21.getTime() - prev21.getTime());
    var monthElapsed = Math.max(0, now.getTime() - prev21.getTime());
    var pct = Math.min(100, Math.round((monthElapsed / monthSpan) * 100));
    var daysLeftMonth = Math.max(0, Math.ceil((next21.getTime() - now.getTime()) / 86400000));

    setTextIfChanged('month-progress-pct', '%' + pct);
    var fill = $('month-progress-fill');
    var bar = $('month-progress-bar');
    if (fill) fill.style.width = pct + '%';
    if (bar) bar.setAttribute('aria-valuenow', String(pct));

    if (now.getDate() === START_DAY) {
      setTextIfChanged('month-progress-note', 'Bugün ayın 21’i! Yeni aydönümümüz kutlu olsun.');
    } else {
      setTextIfChanged('month-progress-note', 'Bir sonraki 21’e ' + daysLeftMonth + ' gün kaldı.');
    }
  }

  function setupBackgroundVideo() {
    var bgVideo = $('bg-video');
    var toggleBtn = $('bg-toggle-btn');
    var toggleLabel = $('bg-toggle-label');
    if (!bgVideo) return;

    bgVideo.muted = true;
    bgVideo.defaultMuted = true;

    function syncToggleUI(isPlaying) {
      if (!toggleBtn || !toggleLabel) return;
      toggleBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      toggleLabel.textContent = isPlaying ? 'Dalga Açık' : 'Dalga Durdu';
    }

    function tryPlayBg() {
      if (bgUserPaused || document.hidden) return;
      var p = bgVideo.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          syncToggleUI(true);
        }).catch(function () {
          syncToggleUI(false);
        });
      }
    }

    tryPlayBg();
    bgVideo.addEventListener('canplay', tryPlayBg, { once: true });
    bgVideo.addEventListener('loadeddata', tryPlayBg, { once: true });

    var retryOnce = function () {
      if (!bgUserPaused && bgVideo.paused) {
        tryPlayBg();
      }
      window.removeEventListener('touchstart', retryOnce);
      window.removeEventListener('click', retryOnce);
    };
    window.addEventListener('touchstart', retryOnce, { passive: true });
    window.addEventListener('click', retryOnce);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        if (bgVideo.paused) {
          bgUserPaused = false;
          tryPlayBg();
        } else {
          bgUserPaused = true;
          bgVideo.pause();
          syncToggleUI(false);
        }
      });
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        bgVideo.pause();
      } else if (!bgUserPaused && !isForegroundVideoPlaying()) {
        tryPlayBg();
      }
    });
  }

  function isForegroundVideoPlaying() {
    var fv = $('featured-video');
    var lv = $('lightbox-video');
    var fvPlaying = fv && !fv.paused && !fv.ended;
    var lvPlaying = lv && !lv.hidden && !lv.paused && !lv.ended;
    return Boolean(fvPlaying || lvPlaying);
  }

  function pauseBgForForeground() {
    var bg = $('bg-video');
    if (bg && !bg.paused) bg.pause();
  }

  function resumeBgAfterForeground() {
    var bg = $('bg-video');
    if (bg && !bgUserPaused && !document.hidden && !isForegroundVideoPlaying()) {
      var p = bg.play();
      if (p && typeof p.catch === 'function') p.catch(function () { });
    }
  }

  function setupFeaturedVideo() {
    var video = $('featured-video');
    var playOverlay = $('featured-play-btn');
    var toggleBtn = $('featured-toggle-btn');
    var muteBtn = $('featured-mute-btn');
    var lightboxBtn = $('featured-lightbox-btn');
    if (!video) return;

    function updateFeaturedUI() {
      var playing = !video.paused && !video.ended;
      if (playOverlay) playOverlay.classList.toggle('is-hidden', playing);
      if (toggleBtn) toggleBtn.textContent = playing ? 'Videoyu Duraklat' : 'Videoyu Oynat';
      if (muteBtn) muteBtn.textContent = video.muted ? 'Sesi Aç' : 'Sesi Kapat';
    }

    function togglePlay() {
      if (video.paused || video.ended) {
        pauseBgForForeground();
        var p = video.play();
        if (p && typeof p.catch === 'function') p.catch(function () { });
      } else {
        video.pause();
      }
    }

    if (playOverlay) playOverlay.addEventListener('click', togglePlay);
    if (toggleBtn) toggleBtn.addEventListener('click', togglePlay);
    video.addEventListener('click', togglePlay);

    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        video.muted = !video.muted;
        updateFeaturedUI();
      });
    }

    if (lightboxBtn) {
      lightboxBtn.addEventListener('click', function () {
        video.pause();
        openLightboxById('img-4153');
      });
    }

    video.addEventListener('play', function () {
      pauseBgForForeground();
      updateFeaturedUI();
    });
    video.addEventListener('pause', function () {
      updateFeaturedUI();
      resumeBgAfterForeground();
    });
    video.addEventListener('ended', function () {
      updateFeaturedUI();
      resumeBgAfterForeground();
    });

    updateFeaturedUI();
  }

  function findMemoryById(id) {
    for (var i = 0; i < MEMORIES.length; i++) {
      if (MEMORIES[i].id === id) return MEMORIES[i];
    }
    return null;
  }

  function renderTimeline() {
    var container = $('timeline-list');
    if (!container) return;
    var frag = document.createDocumentFragment();

    TIMELINE_ITEMS.forEach(function (item) {
      var mem = item.memoryId ? findMemoryById(item.memoryId) : null;
      var card = document.createElement('article');
      card.className = 'timeline-item reveal' + (mem ? ' timeline-item--has-media' : '');

      if (mem) {
        var thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = 'timeline-thumb';
        thumbBtn.setAttribute('aria-label', item.title + ' anısını aç');
        thumbBtn.addEventListener('click', function () {
          openLightboxById(mem.id);
        });

        var img = document.createElement('img');
        img.src = mem.type === 'video' ? mem.poster : mem.webp;
        img.alt = mem.title;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.onerror = function () {
          if (mem.type === 'image' && img.src.indexOf(mem.orig) === -1) {
            img.src = mem.orig;
          }
        };
        thumbBtn.appendChild(img);
        card.appendChild(thumbBtn);
      }

      var body = document.createElement('div');
      body.className = 'timeline-body';

      var dateSpan = document.createElement('span');
      dateSpan.className = 'timeline-date';
      dateSpan.textContent = item.date;

      var h3 = document.createElement('h3');
      h3.textContent = item.title;

      var p = document.createElement('p');
      p.textContent = item.desc;

      body.appendChild(dateSpan);
      body.appendChild(h3);
      body.appendChild(p);
      card.appendChild(body);
      frag.appendChild(card);
    });

    container.appendChild(frag);
  }

  function renderGallery(filter) {
    var grid = $('gallery-grid');
    if (!grid) return;
    activeFilter = filter;
    filteredMemories = MEMORIES.filter(function (m) {
      return filter === 'all' || m.categories.indexOf(filter) !== -1;
    });

    grid.innerHTML = '';
    var frag = document.createDocumentFragment();

    filteredMemories.forEach(function (item, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-card' + (item.orientation === 'landscape' ? ' gallery-card--landscape' : '');
      btn.setAttribute('aria-label', item.title + ' (' + item.date + ')');
      btn.addEventListener('click', function () {
        openLightbox(idx);
      });

      if (item.type === 'video') {
        var img = document.createElement('img');
        img.src = item.poster;
        img.alt = item.title;
        img.width = item.width;
        img.height = item.height;
        img.loading = 'lazy';
        img.decoding = 'async';
        btn.appendChild(img);

        var vBadge = document.createElement('span');
        vBadge.className = 'gallery-video-badge';
        vBadge.textContent = '\u25B6 Video Anı';
        btn.appendChild(vBadge);
      } else {
        var pic = document.createElement('picture');
        var srcWebp = document.createElement('source');
        srcWebp.srcset = item.webp;
        srcWebp.type = 'image/webp';
        var picImg = document.createElement('img');
        picImg.src = item.orig;
        picImg.alt = item.title + ' - ' + item.date;
        picImg.width = item.width;
        picImg.height = item.height;
        picImg.loading = 'lazy';
        picImg.decoding = 'async';
        pic.appendChild(srcWebp);
        pic.appendChild(picImg);
        btn.appendChild(pic);
      }

      var overlay = document.createElement('div');
      overlay.className = 'gallery-card-overlay';
      var dateEl = document.createElement('span');
      dateEl.className = 'gallery-card-date';
      dateEl.textContent = item.date;
      var titleEl = document.createElement('span');
      titleEl.className = 'gallery-card-title';
      titleEl.textContent = item.title;
      overlay.appendChild(dateEl);
      overlay.appendChild(titleEl);
      btn.appendChild(overlay);

      frag.appendChild(btn);
    });

    grid.appendChild(frag);
  }

  function setupGalleryFilters() {
    var buttons = document.querySelectorAll('.filter-chip');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        renderGallery(btn.getAttribute('data-filter') || 'all');
      });
    });
  }

  function openLightboxById(memoryId) {
    var idx = -1;
    for (var i = 0; i < filteredMemories.length; i++) {
      if (filteredMemories[i].id === memoryId) {
        idx = i;
        break;
      }
    }
    if (idx === -1) {
      filteredMemories = MEMORIES.slice();
      for (var j = 0; j < filteredMemories.length; j++) {
        if (filteredMemories[j].id === memoryId) {
          idx = j;
          break;
        }
      }
    }
    if (idx >= 0) openLightbox(idx);
  }

  function openLightbox(index) {
    var lb = $('lightbox');
    if (!lb || filteredMemories.length === 0) return;
    lightboxIndex = (index + filteredMemories.length) % filteredMemories.length;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    renderLightboxItem();
  }

  function closeLightbox() {
    var lb = $('lightbox');
    var img = $('lightbox-img');
    var lv = $('lightbox-video');
    if (!lb) return;
    if (lv) {
      lv.pause();
      lv.removeAttribute('src');
      lv.innerHTML = '';
      lv.load();
      lv.hidden = true;
      lv.style.display = 'none';
    }
    if (img) {
      img.removeAttribute('src');
      img.hidden = true;
      img.style.display = 'none';
    }
    lb.hidden = true;
    document.body.style.overflow = '';
    resumeBgAfterForeground();
  }

  function renderLightboxItem() {
    var item = filteredMemories[lightboxIndex];
    if (!item) return;

    var img = $('lightbox-img');
    var vid = $('lightbox-video');
    var idxEl = $('lightbox-index');
    var dateEl = $('lightbox-date');
    var titleEl = $('lightbox-title');
    var descEl = $('lightbox-desc');

    if (idxEl) idxEl.textContent = (lightboxIndex + 1) + ' / ' + filteredMemories.length;
    if (dateEl) dateEl.textContent = item.date;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;

    if (item.type === 'video') {
      if (img) {
        img.hidden = true;
        img.style.display = 'none';
        img.removeAttribute('src');
      }
      if (vid) {
        vid.hidden = false;
        vid.style.display = 'block';
        vid.poster = item.poster;
        vid.innerHTML = '';
        var s1 = document.createElement('source');
        s1.src = item.mp4;
        s1.type = 'video/mp4';
        var s2 = document.createElement('source');
        s2.src = item.orig;
        vid.appendChild(s1);
        vid.appendChild(s2);
        vid.load();
        pauseBgForForeground();
        var p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(function () { });
      }
    } else {
      if (vid) {
        vid.pause();
        vid.hidden = true;
        vid.style.display = 'none';
        vid.removeAttribute('src');
        vid.removeAttribute('poster');
        vid.innerHTML = '';
        vid.load();
      }
      if (img) {
        img.hidden = false;
        img.style.display = 'block';
        img.src = item.webp;
        img.alt = item.title;
        img.onerror = function () {
          if (img.src.indexOf(item.orig) === -1) img.src = item.orig;
        };
      }
      resumeBgAfterForeground();
    }
  }

  function setupLightbox() {
    var closeBtn = $('lightbox-close');
    var backdrop = $('lightbox-backdrop');
    var prevBtn = $('lightbox-prev');
    var nextBtn = $('lightbox-next');
    var stage = $('lightbox-stage');
    var lv = $('lightbox-video');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { openLightbox(lightboxIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { openLightbox(lightboxIndex + 1); });

    if (lv) {
      lv.addEventListener('play', pauseBgForForeground);
      lv.addEventListener('pause', resumeBgAfterForeground);
      lv.addEventListener('ended', resumeBgAfterForeground);
    }

    document.addEventListener('keydown', function (e) {
      var lb = $('lightbox');
      if (!lb || lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
      else if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
    });

    if (stage) {
      var startX = 0;
      var startY = 0;
      stage.addEventListener('touchstart', function (e) {
        if (e.touches && e.touches.length === 1) {
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }
      }, { passive: true });
      stage.addEventListener('touchend', function (e) {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        var dx = e.changedTouches[0].clientX - startX;
        var dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          if (dx > 0) openLightbox(lightboxIndex - 1);
          else openLightbox(lightboxIndex + 1);
        }
      }, { passive: true });
    }
  }

  function setupLoveJar() {
    var box = $('jar-note-box');
    var textEl = $('jar-note-text');
    var tagEl = $('jar-note-tag');
    var cntEl = $('jar-counter');
    var btn = $('next-jar-btn');

    function showNote(idx, animate) {
      jarIndex = (idx + LOVE_NOTES.length) % LOVE_NOTES.length;
      var note = LOVE_NOTES[jarIndex];
      if (animate && box) {
        box.classList.add('is-switching');
        setTimeout(function () {
          if (textEl) textEl.textContent = '“' + note.text + '”';
          if (tagEl) tagEl.textContent = note.tag;
          if (cntEl) cntEl.textContent = (jarIndex + 1) + ' / ' + LOVE_NOTES.length;
          box.classList.remove('is-switching');
        }, 180);
      } else {
        if (textEl) textEl.textContent = '“' + note.text + '”';
        if (tagEl) tagEl.textContent = note.tag;
        if (cntEl) cntEl.textContent = (jarIndex + 1) + ' / ' + LOVE_NOTES.length;
      }
    }

    showNote(0, false);
    if (btn) {
      btn.addEventListener('click', function () {
        showNote(jarIndex + 1, true);
      });
    }
  }

  function loadStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function saveStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
    }
  }

  function setupBucketList() {
    var listEl = $('bucket-list');
    var form = $('bucket-form');
    var input = $('bucket-input');
    var progressLabel = $('bucket-progress-label');
    if (!listEl) return;

    var items = loadStorage(STORAGE_KEYS.bucket, DEFAULT_BUCKET.slice());

    function render() {
      listEl.innerHTML = '';
      var doneCount = 0;
      var frag = document.createDocumentFragment();

      items.forEach(function (item) {
        if (item.done) doneCount += 1;
        var li = document.createElement('li');
        li.className = 'bucket-item' + (item.done ? ' is-done' : '');

        var label = document.createElement('label');
        label.className = 'bucket-label';

        var cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = Boolean(item.done);
        cb.addEventListener('change', function () {
          item.done = cb.checked;
          saveStorage(STORAGE_KEYS.bucket, items);
          render();
        });

        var span = document.createElement('span');
        span.textContent = item.text;

        label.appendChild(cb);
        label.appendChild(span);
        li.appendChild(label);
        frag.appendChild(li);
      });

      listEl.appendChild(frag);
      if (progressLabel) progressLabel.textContent = doneCount + ' / ' + items.length + ' Tamamlandı';
    }

    render();

    if (form && input) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var text = input.value.trim();
        if (!text) return;
        items.push({ id: 'b-' + Date.now(), text: text, done: false });
        saveStorage(STORAGE_KEYS.bucket, items);
        input.value = '';
        render();
      });
    }
  }

  function setupNotesWall() {
    var wall = $('notes-wall');
    var form = $('note-form');
    var authorSel = $('note-author');
    var input = $('note-input');
    if (!wall) return;

    var notes = loadStorage(STORAGE_KEYS.notes, DEFAULT_WALL_NOTES.slice());

    function formatTodayTR() {
      var d = new Date();
      return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + '.' + d.getFullYear();
    }

    function render() {
      wall.innerHTML = '';
      var frag = document.createDocumentFragment();

      notes.forEach(function (n) {
        var card = document.createElement('article');
        card.className = 'note-card';

        var p = document.createElement('p');
        p.textContent = n.text;

        var foot = document.createElement('div');
        foot.className = 'note-card-foot';

        var meta = document.createElement('span');
        meta.textContent = n.author + ' • ' + n.date;

        var del = document.createElement('button');
        del.type = 'button';
        del.className = 'note-delete-btn';
        del.setAttribute('aria-label', 'Notu sil');
        del.textContent = 'Sil';
        del.addEventListener('click', function () {
          notes = notes.filter(function (x) { return x.id !== n.id; });
          saveStorage(STORAGE_KEYS.notes, notes);
          render();
        });

        foot.appendChild(meta);
        foot.appendChild(del);
        card.appendChild(p);
        card.appendChild(foot);
        frag.appendChild(card);
      });

      wall.appendChild(frag);
    }

    render();

    if (form && input && authorSel) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var txt = input.value.trim();
        if (!txt) return;
        notes.unshift({
          id: 'n-' + Date.now(),
          author: authorSel.value,
          text: txt,
          date: formatTodayTR()
        });
        saveStorage(STORAGE_KEYS.notes, notes);
        input.value = '';
        render();
      });
    }
  }

  var SEALED_LETTER_ENC = 'SRNWQFdVRl1cVhMIEhJxVVz1gF8SY1dCVVhdW18cEBgSE0FTQFFVRlNBWUEQChJvEAMAEnNCU1j2gFoSAAAAANCxqEZXEFpVS1BF9oNdUxRVWENWW/StXVwRVvGOXlZRXBFTV0BZEk5TXFBc9oESVUBF9YNZEFBV965aUxJE8YhAXfKOEkNTTfaASF1ARV8aEmJe9q1FWRRZ9YD3rRBTX/euUF9eUUDwg1/1gxL0g0f2gEVTXBBV945d8o73r/GIXB0RVldeW04SWlRcU0L2hVxVUBJA845OVfKTQFMQWVVA9YD3rVFcFEFUQltcEERRElRfEkH0g0ZTVVBcElfxiFxdVEBbEFBdXlQRR1xFRkFeXFBIElJbRhJQX/aDSVMUVvKHXPGM96tG8o1AV14SQlNDXfaD9K3wg18RW/GXW1oSWVRAElfxiFwRUEtA9IMUUFhDEvev8YhZ8o1AEkNXVldTWBJQRV5BS15DR18eEBgSE2hTXBBLVVxQEVVX85VdQFVY9q1ZX11IEVlXQBBTTfaAXxIAAdC0q1hfVlcQXVhWRPWtRxBVXVBYHRLxhlz3jlzyjkhUV19bEVPxjkTxiFwRXFdEQ1tZXlRDVlcQVlESUEhc9oESXFdIVFFTXl5VElRdW1xZEkBHRVxTWRwSTVdfWBJUX0Zb9q5DU1RcU0YSU1hAW1tGXUBcVFkSRlcUUEQRQVNJVFVWUFpbEkNTTVNS9YNcEFpd8ZYRVkdCX1VWUF8SS/SDWF5QQ1MSW1NCR/SuX1ND9oVc9YASW0peUV9UWhJbQ0ZdS15DR18eEBgSE/WCS1kSX1sRAwMcAQAaAAEDBhwQ9oRLWBFZWxBQXUgfE28eEBBHW1ZfflNSV1gQCxEQYV9cR0dLEWFXRlVdS11UHhAcEhZBWFZcfFFfUUETCxIQclNG9oD0rRIWEvGsVEdEU1wSbldZQ1MQTQ==';

  function decodeSealedLetter(pass) {
    var bin = atob(SEALED_LETTER_ENC);
    var enc = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) enc[i] = bin.charCodeAt(i);
    var keyBytes = new TextEncoder().encode(pass);
    var out = new Uint8Array(enc.length);
    for (var j = 0; j < enc.length; j++) {
      out[j] = enc[j] ^ keyBytes[j % keyBytes.length];
    }
    return JSON.parse(new TextDecoder().decode(out));
  }

  function setupEnvelope() {
    var btn = $('envelope-toggle-btn');
    var paper = $('letter-paper');
    var hint = $('seal-hint');
    var content = $('letter-content');
    var lockOverlay = $('letter-lock-overlay');
    var lockCard = $('letter-lock-card');
    var unlockForm = $('letter-unlock-form');
    var passInput = $('letter-password-input');
    var eyeBtn = $('letter-eye-btn');
    var errEl = $('letter-lock-error');
    var unlockedActions = $('letter-unlocked-actions');
    var relockBtn = $('letter-relock-btn');
    if (!btn || !paper) return;

    var lockedMarkup = content ? content.innerHTML : '';
    var isUnlocked = false;

    function lockLetter() {
      isUnlocked = false;
      if (content) {
        content.innerHTML = lockedMarkup;
        content.classList.add('is-locked');
        content.setAttribute('aria-hidden', 'true');
      }
      if (lockOverlay) lockOverlay.hidden = false;
      if (unlockedActions) unlockedActions.hidden = true;
      if (errEl) errEl.hidden = true;
      if (passInput) passInput.value = '';
    }

    function renderUnlockedLetter(data) {
      if (!content) return;
      content.innerHTML = '';
      var frag = document.createDocumentFragment();

      var greet = document.createElement('p');
      greet.className = 'letter-greeting';
      greet.textContent = data.greeting;
      frag.appendChild(greet);

      data.paragraphs.forEach(function (txt) {
        var p = document.createElement('p');
        p.textContent = txt;
        frag.appendChild(p);
      });

      var sign = document.createElement('div');
      sign.className = 'letter-sign';
      var s1 = document.createElement('span');
      s1.textContent = data.signLabel;
      var s2 = document.createElement('strong');
      s2.textContent = data.signNames;
      sign.appendChild(s1);
      sign.appendChild(s2);
      frag.appendChild(sign);

      content.appendChild(frag);
      content.classList.remove('is-locked');
      content.setAttribute('aria-hidden', 'false');
    }

    btn.addEventListener('click', function () {
      var isOpen = !paper.hidden;
      paper.hidden = isOpen;
      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      if (hint) hint.textContent = isOpen ? 'Mektubu açmak için dokunun' : 'Mektubu kapatmak için dokunun';
      if (!isOpen && !isUnlocked && passInput) {
        setTimeout(function () { passInput.focus(); }, 60);
      }
    });

    if (eyeBtn && passInput) {
      eyeBtn.addEventListener('click', function () {
        var show = passInput.type === 'password';
        passInput.type = show ? 'text' : 'password';
        eyeBtn.textContent = show ? 'Gizle' : 'Göster';
      });
    }

    if (unlockForm && passInput) {
      unlockForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var entered = passInput.value.trim().toLocaleLowerCase('tr-TR');
        if (entered === '21122024') {
          try {
            var data = decodeSealedLetter(entered);
            renderUnlockedLetter(data);
            isUnlocked = true;
            if (lockOverlay) lockOverlay.hidden = true;
            if (unlockedActions) unlockedActions.hidden = false;
            if (errEl) errEl.hidden = true;
            return;
          } catch (err) {
          }
        }
        if (errEl) errEl.hidden = false;
        if (lockCard) {
          lockCard.classList.remove('is-shake');
          void lockCard.offsetWidth;
          lockCard.classList.add('is-shake');
        }
      });
    }

    if (relockBtn) {
      relockBtn.addEventListener('click', lockLetter);
    }
  }

  function setupHeartsAndFX() {
    var btn = $('send-heart-btn');
    var countEl = $('heart-count');
    var fxLayer = $('heart-fx-layer');

    try { localStorage.removeItem('bsz_heart_count_v1'); } catch (e) {}
    var stored = loadStorage(STORAGE_KEYS.hearts, 0);
    if (typeof stored === 'number' && !isNaN(stored)) {
      heartCount = stored;
    }
    if (countEl) countEl.textContent = formatNumberTR(heartCount);

    function spawnHeart(originX) {
      var maxParticles = window.innerWidth <= 768 ? 6 : 12;
      if (!fxLayer || activeHeartParticles >= maxParticles) return;
      activeHeartParticles += 1;
      var el = document.createElement('span');
      el.className = 'floating-heart';
      el.textContent = '\u2764';
      var jitter = (Math.random() - 0.5) * 80;
      el.style.left = Math.max(16, Math.min(window.innerWidth - 32, originX + jitter)) + 'px';
      el.style.setProperty('--drift-x', ((Math.random() - 0.5) * 40).toFixed(0) + 'px');
      el.style.setProperty('--drift-x2', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
      fxLayer.appendChild(el);

      var cleanup = function () {
        if (el.parentNode) el.parentNode.removeChild(el);
        activeHeartParticles = Math.max(0, activeHeartParticles - 1);
      };
      el.addEventListener('animationend', cleanup, { once: true });
      setTimeout(cleanup, 1750);
    }

    if (btn) {
      btn.addEventListener('click', function () {
        heartCount += 1;
        saveStorage(STORAGE_KEYS.hearts, heartCount);
        if (countEl) countEl.textContent = formatNumberTR(heartCount);
        var rect = btn.getBoundingClientRect();
        var centerX = rect.left + rect.width / 2;
        var count = window.innerWidth <= 768 ? 2 : 3;
        for (var i = 0; i < count; i++) {
          spawnHeart(centerX);
        }
      });
    }
  }

  function setupScrollEffects() {
    var bar = $('scroll-progress');
    var ticking = false;
    var lastRatio = -1;

    function updateBar() {
      ticking = false;
      if (!bar) return;
      var doc = document.documentElement;
      var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      var ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (Math.abs(ratio - lastRatio) >= 0.002) {
        lastRatio = ratio;
        bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateBar);
      }
    }, { passive: true });
    updateBar();

    var reveals = document.querySelectorAll('.reveal');
    var isMobile = window.innerWidth <= 768;
    if (!isMobile && 'IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

      reveals.forEach(function (el) {
        obs.observe(el);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  function setupSiteGate(onUnlock) {
    var gate = $('site-gate');
    var card = $('site-gate-card');
    var form = $('gate-form');
    var input = $('gate-password-input');
    var eyeBtn = $('gate-eye-btn');
    var submitBtn = $('gate-submit-btn');
    var warnEl = $('gate-warning');

    function isAlreadyUnlocked() {
      try {
        return sessionStorage.getItem(STORAGE_KEYS.gateUnlocked) === '1';
      } catch (e) {
        return !document.body.classList.contains('is-gated');
      }
    }

    function getAttempts() {
      try {
        var n = parseInt(sessionStorage.getItem(STORAGE_KEYS.gateAttempts) || '0', 10);
        return isNaN(n) ? 0 : Math.max(0, n);
      } catch (e) {
        return 0;
      }
    }

    function setAttempts(n) {
      try {
        sessionStorage.setItem(STORAGE_KEYS.gateAttempts, String(n));
      } catch (e) { }
    }

    if (isAlreadyUnlocked() || !gate || !form || !input) {
      document.body.classList.remove('is-gated');
      if (gate) gate.hidden = true;
      return;
    }

    var failedCount = getAttempts();
    if (failedCount >= 5) {
      setAttempts(0);
      failedCount = 0;
    } else if (failedCount > 0 && warnEl) {
      warnEl.textContent = 'Daha önce hatalı giriş yapıldı. Kalan deneme hakkı: ' + (5 - failedCount) + ' / 5';
      warnEl.hidden = false;
    }

    setTimeout(function () {
      try { input.focus(); } catch (e) { }
    }, 80);

    if (eyeBtn) {
      eyeBtn.addEventListener('click', function () {
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        eyeBtn.textContent = show ? 'Gizle' : 'Göster';
      });
    }

    var fxLayer = $('heart-fx-layer');
    function spawnWelcomeHearts() {
      if (!fxLayer) return;
      var count = window.innerWidth <= 768 ? 4 : 6;
      var base = window.innerWidth / 2;
      for (var i = 0; i < count; i++) {
        (function (idx) {
          setTimeout(function () {
            var el = document.createElement('span');
            el.className = 'floating-heart';
            el.textContent = '\u2764';
            var offset = (idx - (count - 1) / 2) * 34;
            el.style.left = Math.max(16, Math.min(window.innerWidth - 32, base + offset)) + 'px';
            el.style.setProperty('--drift-x', ((Math.random() - 0.5) * 44).toFixed(0) + 'px');
            el.style.setProperty('--drift-x2', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
            fxLayer.appendChild(el);
            var rm = function () { if (el.parentNode) el.parentNode.removeChild(el); };
            el.addEventListener('animationend', rm, { once: true });
            setTimeout(rm, 1750);
          }, idx * 70);
        })(i);
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var entered = input.value.trim().toLocaleLowerCase('tr-TR');

      if (entered === '21122024') {
        try {
          sessionStorage.setItem(STORAGE_KEYS.gateUnlocked, '1');
          sessionStorage.removeItem(STORAGE_KEYS.gateAttempts);
        } catch (err) { }

        if (warnEl) warnEl.hidden = true;
        input.disabled = true;
        if (eyeBtn) eyeBtn.disabled = true;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Hoş Geldiniz \u2764';
        }

        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
          document.body.classList.remove('is-gated');
          gate.hidden = true;
          if (typeof onUnlock === 'function') onUnlock();
          return;
        }

        spawnWelcomeHearts();
        gate.classList.add('is-unlocking');

        setTimeout(function () {
          document.body.classList.remove('is-gated');
          document.body.classList.add('is-entering');
          if (typeof onUnlock === 'function') onUnlock();
        }, 140);

        setTimeout(function () {
          gate.hidden = true;
          gate.classList.remove('is-unlocking');
        }, 540);

        setTimeout(function () {
          document.body.classList.remove('is-entering');
        }, 1050);
        return;
      }

      failedCount += 1;
      setAttempts(failedCount);

      if (card) {
        card.classList.remove('is-shake');
        void card.offsetWidth;
        card.classList.add('is-shake');
      }

      if (failedCount >= 5) {
        if (warnEl) {
          warnEl.textContent = '5 kez hatalı şifre girildi! Google’a yönlendiriliyorsunuz...';
          warnEl.hidden = false;
        }
        input.disabled = true;
        if (submitBtn) submitBtn.disabled = true;
        if (eyeBtn) eyeBtn.disabled = true;
        try {
          sessionStorage.removeItem(STORAGE_KEYS.gateAttempts);
        } catch (err) { }
        setTimeout(function () {
          window.location.replace('https://www.google.com');
        }, 850);
        return;
      }

      var remaining = 5 - failedCount;
      if (warnEl) {
        warnEl.textContent = 'Hatalı şifre! Lütfen tekrar deneyin. (Kalan deneme hakkı: ' + remaining + ' / 5)';
        warnEl.hidden = false;
      }
      input.value = '';
      input.focus();
    });
  }

  function setupDevToolsCredit() {
    var alt = false;
    var timer = null;

    function isDesktopOrDevTools() {
      var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
      var dockedOpen = (window.outerWidth - window.innerWidth > 140) || (window.outerHeight - window.innerHeight > 140);
      return finePointer || dockedOpen;
    }

    function printBanner() {
      if (document.hidden) return;
      alt = !alt;
      var borderColor = alt ? '#eab89c' : '#d98880';
      var textColor = alt ? '#f4d3a1' : '#ffd8be';
      var style =
        'font-size:28px;' +
        'font-weight:800;' +
        'font-family:Georgia,serif;' +
        'color:' + textColor + ';' +
        'background:linear-gradient(135deg,#0d1320,#1c2438);' +
        'padding:14px 24px;' +
        'border-radius:12px;' +
        'border:2px solid ' + borderColor + ';' +
        'text-shadow:0 2px 10px rgba(234,184,156,0.4);' +
        'letter-spacing:0.5px;';
      console.log('%cTasarım Kodlayan Kişi BaTu', style);
    }

    function startTicker() {
      printBanner();
      if (!timer) {
        timer = setInterval(function () {
          if (isDesktopOrDevTools()) printBanner();
        }, 2000);
      }
    }

    if (isDesktopOrDevTools()) {
      startTicker();
    }

    window.addEventListener('keydown', function (e) {
      var isDevShortcut =
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c'));
      if (isDevShortcut) {
        setTimeout(startTicker, 150);
      }
    });

    window.addEventListener('resize', function () {
      if (isDesktopOrDevTools() && !timer) {
        startTicker();
      }
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateCounters();
    setInterval(updateCounters, 1000);

    setupDevToolsCredit();
    setupBackgroundVideo();
    setupFeaturedVideo();
    renderTimeline();
    renderGallery('all');
    setupGalleryFilters();
    setupLightbox();
    setupLoveJar();
    setupBucketList();
    setupNotesWall();
    setupEnvelope();
    setupHeartsAndFX();
    setupScrollEffects();

    setupSiteGate(function () {
      document.querySelectorAll('#hero .reveal').forEach(function (el) {
        el.classList.add('is-visible');
      });
      setupScrollEffects();
      if (window.location.hash) {
        var target = document.querySelector(window.location.hash);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
