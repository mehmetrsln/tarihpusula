import { QuizQuestion } from '../types/kpss';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    topic: 'Osmanlı Islahatları',
    trapType: 'Lale Devri Çeldiricisi',
    question:
      'Aşağıdakilerden hangisi Lale Devri (1718–1730) gelişmelerinden biri DEĞİLDİR?',
    options: [
      'İbrahim Müteferrika ve Sait Efendi tarafından ilk Türk matbaasının kurulması',
      'Avrupa başkentlerine ilk kez geçici elçiliklerin gönderilmesi',
      'Batı tarzında ilk askeri okul olan Hendesehane’nin açılması',
      'Tulumbacılar Ocağı adıyla ilk itfaiye teşkilatının kurulması',
      'İlk kez çiçek aşısının uygulanmaya başlanması',
    ],
    correctIndex: 2,
    explanation:
      'Hendesehane, Lale Devri’nden sonra tahta çıkan I. Mahmut döneminde (1734) Comte de Bonneval (Humbaracı Ahmet Paşa) öncülüğünde açılmıştır.',
    osymTrapAnalysis:
      'ÖSYM, Lale Devri sorularında neredeyse her yıl şıkların arasına bir ASKERİ ıslahat koyar. Altın kural: Lale Devri’nde askeri ıslahat yoktur!',
  },
  {
    id: 'q-2',
    topic: 'Milli Mücadele Hazırlık',
    trapType: 'Amasya Genelgesi vs. Amasya Görüşmeleri',
    question:
      'İstanbul Hükümeti, Temsil Heyeti’nin hukuki varlığını aşağıdakilerden hangisiyle ilk kez resmen tanımıştır?',
    options: [
      'Amasya Genelgesi',
      'Erzurum Kongresi',
      'Sivas Kongresi',
      'Amasya Görüşmeleri',
      'Bilecik Görüşmeleri',
    ],
    correctIndex: 3,
    explanation:
      'Ali Rıza Paşa Hükümeti adına Bahriye Nazırı Salih Paşa ile Mustafa Kemal arasında 20–22 Ekim 1919’da yapılan Amasya Görüşmeleri ile Temsil Heyeti ilk kez resmen tanınmıştır.',
    osymTrapAnalysis:
      'Adaylar "Amasya" kelimesini görünce hemen A şıkkındaki Amasya Genelgesi’ne atlar. Genelge (Haziran 1919) programdır; tanınma Amasya Görüşmeleri (Ekim 1919) iledir. Bilecik Görüşmeleri ise TBMM’nin tanınmasıdır!',
  },
  {
    id: 'q-3',
    topic: 'Kurtuluş Savaşı',
    trapType: 'I. İnönü vs. Sakarya Sonuçları',
    question:
      'Aşağıdakilerden hangisi I. İnönü Muharebesi’nin sonuçlarından biri DEĞİLDİR?',
    options: [
      'Teşkilat-ı Esasiye Kanunu’nun (1921 Anayasası) kabul edilmesi',
      'Londra Konferansı’nın toplanması',
      'Moskova Antlaşması’nın imzalanması',
      'Kars Antlaşması’nın imzalanması',
      'İstiklal Marşı’nın kabul edilmesi',
    ],
    correctIndex: 3,
    explanation:
      'Kars Antlaşması (13 Ekim 1921), Sakarya Meydan Muharebesi’nden sonra Kafkas Cumhuriyetleri ile imzalanmış ve Doğu sınırı kesinlik kazanmıştır.',
    osymTrapAnalysis:
      'MİLAT şifresini hatırla (I. İnönü sonuçları): Moskova Ant., İstiklal Marşı, Londra Konferansı, Afgan Dostluk, Teşkilat-ı Esasiye. Kars ve 1921 Ankara Antlaşmaları Sakarya’nın sonucudur!',
  },
  {
    id: 'q-4',
    topic: 'Lozan Barış Antlaşması',
    trapType: 'Lozan’da Çözülen vs. Çözülemeyen Sorunlar',
    question:
      'Lozan Barış Antlaşması’nda (24 Temmuz 1923) çözüme kavuşturulamayarak Türkiye ile İngiltere arasında ikili görüşmelere bırakılan tek konu aşağıdakilerden hangisidir?',
    options: [
      'Boğazlar Meselesi',
      'Hatay (Sancak) Sorunu',
      'Irak Sınırı (Musul) Meselesi',
      'Yabancı Okullar Sorunu',
      'Dış Borçlar (Düyun-ı Umumiye) Meselesi',
    ],
    correctIndex: 2,
    explanation:
      'Musul (Irak sınırı) Lozan’da çözülemeyen tek konudur; 9 ay içinde Türkiye ve İngiltere arasında görüşülmesine karar verilmiştir.',
    osymTrapAnalysis:
      'ÖSYM burada "Hatay" ve "Boğazlar" şıklarını çok güçlü çeldirici olarak koyar. Boğazlar ve Hatay Lozan’da aleyhimize de olsa bir karara bağlanmıştır; hiç çözülemeyip sonraya bırakılan TEK konu Musul’dur.',
  },
  {
    id: 'q-5',
    topic: 'Atatürk İnkılapları',
    trapType: 'Medeni Kanun — Siyasi Hak Çeldiricisi',
    question:
      '17 Şubat 1926’da kabul edilen Türk Medeni Kanunu ile Türk kadını aşağıdaki haklardan hangisini KAZANMAMIŞTIR?',
    options: [
      'Miras paylaşımında erkekle eşit pay alma',
      'Mahkemelerde şahitlikte eşitlik',
      'Boşanma ve velayet hakkı',
      'İstediği mesleğe girme hakkı',
      'Belediye seçimlerine katılma hakkı',
    ],
    correctIndex: 4,
    explanation:
      'Türk Medeni Kanunu kadınlara sosyal, hukuki ve ekonomik haklar tanımıştır; SİYASİ haklar içermez. Belediye seçimlerine katılma hakkı 1930’da verilmiştir.',
    osymTrapAnalysis:
      'KPSS’nin en klasik tuzağı! Medeni Kanun = sosyal/ekonomik eşitlik. Siyasi haklar 1930 (Belediye), 1933 (Muhtarlık), 1934 (Milletvekili) tarihli ayrı yasalarla verildi.',
  },
  {
    id: 'q-6',
    topic: 'I. Dünya Savaşı',
    trapType: 'Taarruz vs. Savunma Cepheleri',
    question:
      'Osmanlı Devleti’nin I. Dünya Savaşı’nda kendi sınırları dışında müttefiklerine yardım amacıyla asker gönderdiği cepheler aşağıdakilerden hangisinde doğru verilmiştir?',
    options: [
      'Kafkas – Kanal – Irak',
      'Galiçya – Makedonya – Romanya',
      'Çanakkale – Suriye – Hicaz',
      'Galiçya – Kafkas – Romanya',
      'Makedonya – Kanal – Yemen',
    ],
    correctIndex: 1,
    explanation:
      'Yardım cepheleri "ya" ekiyle biter: Galiçya, Makedonya ve Romanya.',
    osymTrapAnalysis:
      'KPSS şifresi: Taarruz cepheleri "KK" (Kafkas, Kanal), Yardım cepheleri sonu "-ya" ile bitenler (Galiçya, Makedonya, Romanya), geri kalanların tamamı Savunma cepheleridir.',
  },
  {
    id: 'q-7',
    topic: 'Osmanlı Demokratikleşme',
    trapType: 'Sened-i İttifak vs. Tanzimat',
    question:
      'Osmanlı Devleti’nde hukukun üstünlüğü ve kanun devleti anlayışı ilk kez aşağıdakilerden hangisi ile kabul edilmiştir?',
    options: [
      'Sened-i İttifak (1808)',
      'Tanzimat Fermanı (1839)',
      'Islahat Fermanı (1856)',
      'Kanun-ı Esasi (1876)',
      '1909 Anayasa Değişiklikleri',
    ],
    correctIndex: 1,
    explanation:
      'Tanzimat Fermanı’nda padişah ilk kez kendi gücünün üstünde kanun gücünün varlığını kabul etmiştir.',
    osymTrapAnalysis:
      'Sened-i İttifak padişahın yetkisini ilk kez sınırlar ama "kanun üstünlüğü" değildir (ayanlarla yapılan sözleşmedir). Kanun üstünlüğü = Tanzimat, Anayasal düzen = I. Meşrutiyet!',
  },
  {
    id: 'q-8',
    topic: 'Kurtuluş Savaşı',
    trapType: 'Mudanya vs. Lozan Çeldiricisi',
    question:
      'Kurtuluş Savaşı sonunda İstanbul, Boğazlar ve Doğu Trakya’nın savaş yapılmadan diplomatik yolla kurtarılması aşağıdakilerden hangisinin sonucudur?',
    options: [
      'Lozan Barış Antlaşması',
      '1921 Ankara Antlaşması',
      'Mudanya Ateşkes Antlaşması',
      'Gümrü Antlaşması',
      'Montrö Boğazlar Sözleşmesi',
    ],
    correctIndex: 2,
    explanation:
      '11 Ekim 1922’de imzalanan Mudanya Ateşkes Antlaşması ile İstanbul, Boğazlar ve Doğu Trakya TBMM’ye devredilmiştir.',
    osymTrapAnalysis:
      'Adaylar "diplomatik yolla kurtarılma" ifadesini görünce Lozan’a gider. Oysa bu üç bölgeyi savaşmadan TBMM yönetimine veren belge Mudanya Ateşkesi’dir (İsmet İnönü imzaladı).',
  },
  {
    id: 'q-9',
    topic: 'Osmanlı Islahatları',
    trapType: 'II. Mahmut vs. III. Selim',
    question:
      'Avrupa başkentlerinde ilk kez DAİMİ (sürekli) elçiliklerin açılması ve Nizam-ı Cedid ordusunun kurulması hangi padişah döneminde gerçekleşmiştir?',
    options: ['III. Ahmet', 'I. Mahmut', 'I. Abdülhamit', 'III. Selim', 'II. Mahmut'],
    correctIndex: 3,
    explanation:
      'III. Selim döneminde Londra’ya ilk daimi elçi olarak Yusuf Agah Efendi gönderilmiş ve Nizam-ı Cedid ordusu kurulmuştur.',
    osymTrapAnalysis:
      'Geçici elçilik = III. Ahmet (Lale Devri — Paris), Daimi elçilik = III. Selim (Londra). Yeniçeri Ocağı’nı kaldıran ise II. Mahmut’tur!',
  },
  {
    id: 'q-10',
    topic: 'Kongreler Dönemi',
    trapType: 'Erzurum vs. Sivas Kongresi',
    question:
      'Manda ve himaye fikri ilk kez nerede reddedilmiş, kesin olarak nerede reddedilmiştir?',
    options: [
      'Amasya Genelgesi — Erzurum Kongresi',
      'Erzurum Kongresi — Sivas Kongresi',
      'Havza Genelgesi — Sivas Kongresi',
      'Sivas Kongresi — Misak-ı Milli',
      'Erzurum Kongresi — TBMM’nin Açılışı',
    ],
    correctIndex: 1,
    explanation:
      'Manda ve himaye ilk kez Erzurum Kongresi’nde, bir daha gündeme gelmemek üzere kesin olarak Sivas Kongresi’nde reddedilmiştir.',
    osymTrapAnalysis:
      'Erzurum = İLK kez (ulusal sınırlar, manda reddi, Temsil Heyeti kurulması). Sivas = KESİN/ULUSAL hale gelme (Temsil Heyeti tüm yurdu temsil eder, cemiyetler birleşir).',
  },
];
