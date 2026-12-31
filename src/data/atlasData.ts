import { AtlasEra } from '../types/kpss';

export const ATLAS_ERAS: AtlasEra[] = [
  {
    id: 'trablusgarp-balkan',
    yearRange: '1911 – 1913',
    shortTitle: 'Trablusgarp & Balkanlar',
    title: 'Trablusgarp ve Balkan Savaşları: Sınırların Daralması',
    subtitle:
      'Osmanlı’nın Kuzey Afrika’daki son toprağını ve Balkanlar’daki hakimiyetini kaybettiği kritik 3 yıl.',
    center: [37.5, 22.5],
    zoom: 5,
    borderShiftNote:
      '1911’de Trablusgarp ve tüm Rumeli Osmanlı’dayken, 1913 Londra ile Midye-Enez’e gerilendi; II. Balkan Savaşı’nda Edirne geri alınarak Meriç Nehri sınır oldu.',
    polygons: [
      {
        id: 'poly-trablus',
        label: 'Kaybedilen Trablusgarp (1912 Uşi)',
        description: 'Kuzey Afrika’daki son Osmanlı toprağı İtalya’ya bırakıldı.',
        color: '#B91C1C',
        fillColor: '#DC2626',
        fillOpacity: 0.2,
        coordinates: [
          [32.9, 11.5],
          [32.1, 20.0],
          [31.9, 25.0],
          [28.5, 24.5],
          [28.0, 12.0],
        ],
      },
      {
        id: 'poly-balkan-kayip',
        label: 'I. Balkan’da Kaybedilen Rumeli (1913)',
        description: 'Makedonya, Arnavutluk, Batı Trakya ve Ege Adaları kaybedildi.',
        color: '#D97706',
        fillColor: '#F59E0B',
        fillOpacity: 0.22,
        coordinates: [
          [42.5, 19.5],
          [42.2, 26.2],
          [40.6, 26.0],
          [39.8, 22.5],
          [39.6, 20.0],
        ],
      },
      {
        id: 'poly-edirne-geri',
        label: 'II. Balkan’da Kurtarılan Doğu Trakya',
        description: 'Enver Paşa önderliğinde Edirne ve Kırklareli geri alındı.',
        color: '#047857',
        fillColor: '#10B981',
        fillOpacity: 0.35,
        coordinates: [
          [41.95, 26.5],
          [41.95, 28.1],
          [40.9, 27.6],
          [40.65, 26.2],
        ],
      },
    ],
    routes: [
      {
        id: 'route-mk-trablus',
        label: 'Mustafa Kemal’in Gizli Trablusgarp Rotası (Gazeteci Şerif)',
        color: '#C89B3C',
        dashed: true,
        points: [
          [41.01, 28.97],
          [31.2, 29.92],
          [32.08, 23.97],
          [32.76, 22.63],
        ],
      },
      {
        id: 'route-balkan-taarruz',
        label: 'II. Balkan Savaşı Edirne Harekâtı (1913)',
        color: '#047857',
        points: [
          [41.15, 28.5],
          [41.4, 27.35],
          [41.67, 26.55],
        ],
      },
    ],
    points: [
      {
        id: 'pt-derne-tobruk',
        title: 'Derne ve Tobruk Savunması',
        date: '1911 – 1912',
        coords: [32.76, 22.63],
        category: 'savunma',
        kpssSummary: [
          'Mustafa Kemal "Gazeteci Şerif" takma adıyla gizlice bölgeye giderek yerel halkı örgütledi.',
          'İtalyanlara karşı Derne ve Tobruk’ta başarılı savunma yapıp Binbaşı rütbesine yükseldi.',
          'Mustafa Kemal’in sömürgeciliğe karşı ilk askeri mücadelesi ve ilk başarısıdır.',
        ],
        osymWarning:
          'Bingazi’de Enver Paşa (Kuyumcu Hamdi), Derne ve Tobruk’ta Mustafa Kemal (Gazeteci Şerif) savaşmıştır!',
      },
      {
        id: 'pt-oniki-ada',
        title: 'On İki Ada (Rodos ve Çevresi)',
        date: '18 Ekim 1912 (Uşi Ant.)',
        coords: [36.43, 28.22],
        category: 'antlasma',
        kpssSummary: [
          'İtalya, Osmanlı’yı barışa zorlamak için Rodos ve On İki Ada’yı işgal etti.',
          'Uşi Antlaşması ile Balkan Savaşları bitene kadar geçici olarak İtalya’ya bırakıldı.',
          'Osmanlı bir daha geri alamadı; 1947 Paris Antlaşması ile Yunanistan’a geçti.',
        ],
        osymWarning:
          'On İki Ada Uşi Antlaşması’nda "geçici" olarak bırakıldı, Lozan’da İtalya’ya resmen devredildi!',
      },
      {
        id: 'pt-edirne',
        title: 'Edirne ve Midye-Enez Hattı',
        date: '1913 (I. ve II. Balkan)',
        coords: [41.67, 26.55],
        category: 'cephe',
        kpssSummary: [
          'I. Balkan Savaşı sonunda imzalanan Londra Antlaşması ile Edirne Bulgaristan’a bırakıldı.',
          'Balkan devletlerinin kendi aralarında savaştığı II. Balkan Savaşı’nda Edirne geri alındı.',
          'İstanbul (Bulgaristan) ve Atina (Yunanistan) antlaşmalarıyla Meriç Nehri sınır kabul edildi.',
        ],
        osymWarning:
          'I. Balkan’da olmayıp II. Balkan’da savaşa katılan tek devlet ROMANYA’dır!',
      },
      {
        id: 'pt-arnavutluk',
        title: 'Arnavutluk’un Bağımsızlığı',
        date: '28 Kasım 1912',
        coords: [41.32, 19.82],
        category: 'antlasma',
        kpssSummary: [
          'I. Balkan Savaşı sırasında Osmanlı’dan ayrılan SON Balkan ulusu oldu.',
          'Bu ayrılıkla birlikte "Osmanlıcılık" fikir akımı kesin olarak geçerliliğini yitirdi.',
          'İttihat ve Terakki içinde Türkçülük akımı güç kazandı.',
        ],
        osymWarning:
          'Osmanlı’dan ayrılan İLK ulus Yunanistan (1829 Edirne), SON Balkan ulusu Arnavutluk (1912)!',
      },
    ],
  },
  {
    id: 'birinci-dunya',
    yearRange: '1914 – 1918',
    shortTitle: 'I. Dünya Savaşı Cepheleri',
    title: 'I. Dünya Savaşı: Taarruz, Savunma ve Yardım Cepheleri',
    subtitle:
      'Osmanlı Devleti’nin 3 kıtada savaştığı cepheler, hareket yönleri ve savaş sonu kritik antlaşmalar.',
    center: [38.2, 34.5],
    zoom: 5,
    borderShiftNote:
      '1918 Brest-Litovsk ile Kars, Ardahan ve Batum geri alındıysa da 30 Ekim 1918 Mondros Ateşkesi ile Osmanlı fiilen sona erdi.',
    polygons: [
      {
        id: 'poly-elviye-selase',
        label: 'Brest-Litovsk ile Geri Alınan Elviye-i Selase',
        description: 'Kars, Ardahan ve Batum 3 Mart 1918’de Osmanlı’ya iade edildi.',
        color: '#047857',
        fillColor: '#10B981',
        fillOpacity: 0.3,
        coordinates: [
          [41.7, 41.5],
          [41.6, 43.4],
          [40.2, 43.6],
          [40.3, 41.8],
        ],
      },
    ],
    routes: [
      {
        id: 'route-kafkas',
        label: 'Kafkas Taarruz Yönü (Sarıkamış)',
        color: '#B91C1C',
        points: [
          [39.9, 41.27],
          [40.33, 42.58],
          [40.6, 43.09],
        ],
      },
      {
        id: 'route-kanal',
        label: 'Kanal Taarruz Yönü (Süveyş)',
        color: '#B91C1C',
        points: [
          [33.51, 36.29],
          [31.76, 35.21],
          [30.58, 32.27],
        ],
      },
      {
        id: 'route-yardim',
        label: 'Müttefiklere Yardım Hattı (Galiçya-Makedonya-Romanya)',
        color: '#6366F1',
        dashed: true,
        points: [
          [41.01, 28.97],
          [41.99, 21.43],
          [44.42, 26.1],
          [49.84, 24.03],
        ],
      },
    ],
    points: [
      {
        id: 'pt-canakkale',
        title: 'Çanakkale Cephesi (Savunma)',
        date: '1915 – 1916',
        coords: [40.15, 26.4],
        category: 'savunma',
        kpssSummary: [
          'Osmanlı’nın kazandığı tek cephedir; savaş en az 2 yıl uzadı ve Rusya’ya yardım gidemedi.',
          'Bulgaristan İttifak Devletleri yanında savaşa girerek Osmanlı-Almanya kara bağlantısını sağladı.',
          'Mustafa Kemal Anafartalar, Conkbayırı ve Arıburnu zaferleriyle "Anafartalar Kahramanı" oldu.',
        ],
        osymWarning:
          'Çanakkale Zaferi, Rusya’da Bolşevik İhtilali’nin çıkmasını hızlandırdı ve Kurtuluş Savaşı’nın liderini tanıttı.',
      },
      {
        id: 'pt-kafkas',
        title: 'Kafkas Cephesi (Taarruz)',
        date: '1914 – 1918',
        coords: [40.33, 42.58],
        category: 'taarruz',
        kpssSummary: [
          'Osmanlı’nın açtığı İLK cephedir; Sarıkamış Harekâtı ağır kış şartları nedeniyle başarısız oldu.',
          '16. Kolordu Komutanı Mustafa Kemal, Muş ve Bitlis’i Ruslardan geri aldı (Altın Kılıç Madalyası).',
          'Toprak kazanılarak kapanan tek cephedir: 1918 Brest-Litovsk ile Kars, Ardahan, Batum geri alındı.',
        ],
        osymWarning:
          'Dikkat! Osmanlı Çanakkale’de galip geldi ama toprak kazanmadı; Kafkas’ta yenilmesine rağmen Brest-Litovsk ile toprak kazandı!',
      },
      {
        id: 'pt-kanal',
        title: 'Kanal Cephesi (Taarruz)',
        date: '1915 – 1916',
        coords: [30.58, 32.27],
        category: 'taarruz',
        kpssSummary: [
          'Almanya’nın isteğiyle İngiltere’nin sömürge yollarını kesmek ve Mısır’ı geri almak için açıldı.',
          'Cemal Paşa komutasındaki harekât başarısız oldu; İngilizler Sina ve Filistin’e ilerledi.',
          'Osmanlı’nın I. Dünya Savaşı’nda açtığı ikinci ve son taarruz cephesidir.',
        ],
        osymWarning:
          'Taarruz cephelerini "KK" diye kodla: Kafkas ve Kanal. Diğer tüm cepheler savunma veya yardımdır.',
      },
      {
        id: 'pt-irak',
        title: 'Irak Cephesi & Kut’ül Amare (Savunma)',
        date: '1914 – 1918',
        coords: [32.51, 45.82],
        category: 'savunma',
        kpssSummary: [
          'İngilizler Musul-Abadan petrollerini ele geçirmek ve Rusya’ya güneyden yardım ulaştırmak için açtı.',
          'Halil (Kut) Paşa komutasındaki Osmanlı ordusu 1916’da Kut’ül Amare Zaferi’ni kazandı.',
          'Ancak İngiliz takviyeleriyle Bağdat kaybedildi; Mondros sonrası ilk işgal edilen yer Musul oldu.',
        ],
        osymWarning:
          'Kut’ül Amare Zaferi Irak Cephesi’ndedir; komutanı Halil (Kut) Paşa’dır!',
      },
      {
        id: 'pt-galicya',
        title: 'Galiçya Yardım Cephesi',
        date: '1916 – 1917',
        coords: [49.84, 24.03],
        category: 'yardim',
        kpssSummary: [
          'Osmanlı’nın kendi sınırları dışında Avusturya-Macaristan ve Almanya’ya yardım için asker gönderdiği cephedir.',
          'Makedonya ve Romanya ile birlikte 3 yardım cephesinden biridir.',
          'Rusya’nın savaştan çekilmesiyle bu cephe kapandı.',
        ],
        osymWarning:
          'Sınır dışı yardım cepheleri: Galiçya, Makedonya, Romanya (sonu "-ya" ile biter).',
      },
    ],
  },
  {
    id: 'kongreler',
    yearRange: '1919 – 1920',
    shortTitle: 'Kongreler Rotası',
    title: 'Milli Mücadele Hazırlık Dönemi: Samsun’dan Ankara’ya',
    subtitle:
      'Mustafa Kemal’in adım adım ulusal egemenliği ve direniş örgütlenmesini inşa ettiği 7 duraklık rota.',
    center: [39.9, 35.8],
    zoom: 6,
    borderShiftNote:
      '19 Mayıs 1919’da Samsun’da başlayan yolculuk, 27 Aralık 1919’da Ankara’nın merkez seçilmesi ve 23 Nisan 1920’de TBMM’nin açılmasıyla devletleşti.',
    polygons: [],
    routes: [
      {
        id: 'route-kongreler',
        label: 'Mustafa Kemal’in Milli Mücadele Örgütlenme Rotası',
        color: '#C89B3C',
        points: [
          [41.28, 36.33], // Samsun
          [40.97, 35.66], // Havza
          [40.65, 35.83], // Amasya
          [39.9, 41.27], // Erzurum
          [39.75, 37.01], // Sivas
          [40.65, 35.83], // Amasya Görüşmeleri
          [39.93, 32.86], // Ankara
        ],
      },
    ],
    points: [
      {
        id: 'pt-samsun',
        title: '1. Samsun’a Çıkış',
        date: '19 Mayıs 1919',
        coords: [41.28, 36.33],
        category: 'kongre',
        orderNumber: 1,
        kpssSummary: [
          'Mustafa Kemal 9. Ordu Müfettişi olarak geniş yetkilerle Samsun’a çıktı.',
          '22 Mayıs Samsun Raporu’nda İzmir’in işgalinin haksız olduğunu ve Türklerin manda kabul etmeyeceğini bildirdi.',
          'Kurtuluş Savaşı’nın fiilen başlangıç tarihi kabul edilir.',
        ],
        osymWarning:
          'Mustafa Kemal Samsun’a "9. Ordu Müfettişi" unvanıyla çıktı (sonra 3. Ordu Müfettişi oldu).',
      },
      {
        id: 'pt-havza',
        title: '2. Havza Genelgesi',
        date: '28 Mayıs 1919',
        coords: [40.97, 35.66],
        category: 'kongre',
        orderNumber: 2,
        kpssSummary: [
          'İşgallere karşı mitingler düzenlenmesi ve İtilaf Devletleri’ne protesto telgrafları çekilmesi istendi.',
          'Mondros’un 7. maddesine bahane vermemek için azınlıklara zarar verilmemesi emredildi.',
          'Milli bilincin uyanması yolunda yayımlanan ilk ulusal genelgedir.',
        ],
        osymWarning:
          'Havza’yı Mustafa Kemal tek başına yayımladı; İstanbul Hükümeti ilk kez bu genelgeden sonra onu geri çağırdı!',
      },
      {
        id: 'pt-amasya',
        title: '3. Amasya Genelgesi',
        date: '22 Haziran 1919',
        coords: [40.65, 35.83],
        category: 'kongre',
        orderNumber: 3,
        kpssSummary: [
          'Kurtuluş Savaşı’nın amacı, gerekçesi ve yöntemi ilk kez açıkça belirlendi.',
          '"Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır" maddesiyle ilk kez ulusal egemenlik vurgulandı.',
          'Kişisellikten çıkarmak için Rauf Orbay, Refet Bele, Ali Fuat Cebesoy, Kazım Karabekir ve Cemal Paşa’nın onayı alındı.',
        ],
        osymWarning:
          'Amasya Genelgesi’nden sonra Mustafa Kemal askerlik görevinden istifa ederek "Sine-i Millete" döndü!',
      },
      {
        id: 'pt-erzurum',
        title: '4. Erzurum Kongresi',
        date: '23 Temmuz – 7 Ağustos 1919',
        coords: [39.9, 41.27],
        category: 'kongre',
        orderNumber: 4,
        kpssSummary: [
          'Toplanış açısından bölgesel, aldığı kararlar açısından ULUSAL bir kongredir.',
          'İlk kez "Milli Sınırlar"dan söz edildi; manda ve himaye İLK KEZ reddedildi.',
          '9 kişilik Temsil Heyeti (Doğu illerini temsilen) kuruldu ve başkanlığına Mustafa Kemal seçildi.',
        ],
        osymWarning:
          'Mustafa Kemal’in sivil olarak katıldığı ilk kongredir. Doğu Anadolu Müdafaa-i Hukuk Cemiyeti düzenledi.',
      },
      {
        id: 'pt-sivas',
        title: '5. Sivas Kongresi',
        date: '4 – 11 Eylül 1919',
        coords: [39.75, 37.01],
        category: 'kongre',
        orderNumber: 5,
        kpssSummary: [
          'Hem toplanışı hem kararları bakımından ULUSAL tek kongredir; tüm yararlı cemiyetler tek çatı altında birleşti.',
          'Manda ve himaye KESİN olarak reddedildi; İrade-i Milliye gazetesi çıkarıldı.',
          'Temsil Heyeti Ali Fuat Paşa’yı Batı Cephesi’ne atayarak ilk kez YÜRÜTME yetkisini kullandı.',
        ],
        osymWarning:
          'Temsil Heyeti’nin ilk siyasi başarısı Damat Ferit Hükümeti’nin Sivas sonrası istifa etmesidir!',
      },
      {
        id: 'pt-ankara',
        title: '6. Ankara’nın Merkez Seçilmesi & TBMM',
        date: '27 Aralık 1919 / 23 Nisan 1920',
        coords: [39.93, 32.86],
        category: 'kongre',
        orderNumber: 6,
        kpssSummary: [
          'Batı Cephesi’ne yakınlığı, demiryolu/haberleşme ağı ve işgal edilmemiş olması nedeniyle merkez seçildi.',
          'Hakimiyet-i Milliye gazetesi çıkarıldı; 23 Nisan 1920’de I. TBMM açıldı.',
          '24 Nisan Önergesi ile "TBMM’nin üstünde hiçbir güç yoktur" denilerek yeni Türk devletinin temeli atıldı.',
        ],
        osymWarning:
          'Sivas’ta çıkarılan gazete İrade-i Milliye, Ankara’da çıkarılan gazete Hakimiyet-i Milliye’dir!',
      },
    ],
  },
  {
    id: 'kurtulus-savasi',
    yearRange: '1920 – 1923',
    shortTitle: 'Kurtuluş Savaşı & Lozan',
    title: 'Kurtuluş Savaşı Cepheleri ve Yeni Türkiye Sınırları',
    subtitle:
      'Doğu, Güney ve Batı cephelerindeki muharebeler, Büyük Taarruz yürüyüşü ve Lozan sınırları.',
    center: [39.0, 34.0],
    zoom: 6,
    borderShiftNote:
      'Doğu sınırı Kars (1921), Güney sınırı Ankara (1921) ve tüm sınırlar 24 Temmuz 1923 Lozan Barış Antlaşması ile uluslararası güvenceye kavuştu.',
    polygons: [
      {
        id: 'poly-lozan-tr',
        label: 'Lozan Barış Antlaşması Sınırları (1923)',
        description: 'Hatay (1939) ve Musul (1926 Ankara Ant.) hariç bugünkü Türkiye sınırları.',
        color: '#047857',
        fillColor: '#10B981',
        fillOpacity: 0.16,
        coordinates: [
          [41.9, 26.6],
          [41.5, 29.0],
          [42.0, 35.1],
          [41.5, 41.5],
          [41.1, 43.5],
          [39.7, 44.7],
          [37.2, 44.5],
          [37.0, 41.0],
          [36.8, 36.6],
          [36.5, 32.0],
          [36.8, 27.4],
          [40.1, 26.2],
        ],
      },
    ],
    routes: [
      {
        id: 'route-buyuk-taarruz',
        label: 'Büyük Taarruz: Afyon (Kocatepe) → Dumlupınar → İzmir (9 Eylül)',
        color: '#B91C1C',
        points: [
          [38.75, 30.53],
          [38.85, 29.97],
          [38.68, 29.4],
          [38.42, 27.14],
        ],
      },
    ],
    points: [
      {
        id: 'pt-dogu-gumru',
        title: 'Doğu Cephesi & Gümrü Antlaşması',
        date: '3 Aralık 1920',
        coords: [40.6, 43.09],
        category: 'cephe',
        kpssSummary: [
          'Kazım Karabekir komutasındaki 15. Kolordu (Osmanlı’dan kalan düzenli ordu) Ermenistan’ı yendi.',
          'Gümrü Antlaşması, TBMM’nin uluslararası alandaki İLK askeri ve siyasi başarısıdır.',
          'Ermenistan Sevr Antlaşması’ndan vazgeçen ilk devlet oldu; ilk kapanan cephedir.',
        ],
        osymWarning:
          'Doğu sınırını belirleyen 3 antlaşma (GMK şifresi): Gümrü (ilk), Moskova, Kars (kesin)!',
      },
      {
        id: 'pt-guney-antep',
        title: 'Güney Cephesi & 1921 Ankara Ant.',
        date: '1920 – 20 Ekim 1921',
        coords: [37.06, 37.38],
        category: 'cephe',
        kpssSummary: [
          'Düzenli ordu kullanılmadan yalnızca Kuvayı Milliye ile Fransız ve Ermenilere karşı savaşıldı.',
          'Antep (Gazi-1921), Maraş (Kahraman-1973), Urfa (Şanlı-1984) direnişin sembolü oldu.',
          'Sakarya Zaferi sonrası Fransa ile imzalanan 1921 Ankara Antlaşması ile cephe kapandı.',
        ],
        osymWarning:
          '1921 Ankara Antlaşması ile Hatay Misak-ı Milli’den verilen İKİNCİ tavizdir (İlk taviz: Batum — Moskova Ant.)!',
      },
      {
        id: 'pt-sakarya',
        title: 'Sakarya Meydan Muharebesi',
        date: '23 Ağustos – 13 Eylül 1921',
        coords: [39.58, 32.14],
        category: 'cephe',
        kpssSummary: [
          '"Hattı müdafaa yoktur, sathı müdafaa vardır" stratejisiyle 22 gün 22 gece sürdü.',
          '1683 II. Viyana Kuşatması’ndan beri süren Türk geri çekilişi sona erdi; Subaylar Savaşı olarak anılır.',
          'Mustafa Kemal’e "Gazi" unvanı ve "Mareşal" rütbesi verildi; Kars ve Ankara antlaşmaları imzalandı.',
        ],
        osymWarning:
          'İtalya, Sakarya Zaferi’nin ardından Anadolu’yu tamamen terk eden ilk İtilaf devleti oldu!',
      },
      {
        id: 'pt-buyuk-taarruz',
        title: 'Büyük Taarruz & Başkomutanlık Meydan Muharebesi',
        date: '26 Ağustos – 9 Eylül 1922',
        coords: [38.75, 30.53],
        category: 'taarruz',
        kpssSummary: [
          'Afyon Kocatepe’den başlayan taarruz, 30 Ağustos Dumlupınar’da kesin zafere ulaştı.',
          '"Ordular! İlk hedefiniz Akdeniz’dir, ileri!" emriyle 9 Eylül’de İzmir kurtarıldı.',
          'Kurtuluş Savaşı’nın askeri safhası sona erdi; Fevzi Çakmak Mareşal oldu.',
        ],
        osymWarning:
          'Kurtuluş Savaşı’nın tek taarruz muharebesi Büyük Taarruz’dur; sonrasında Mudanya Ateşkesi imzalandı.',
      },
      {
        id: 'pt-mudanya',
        title: 'Mudanya Ateşkes Antlaşması',
        date: '11 Ekim 1922',
        coords: [40.37, 28.88],
        category: 'antlasma',
        kpssSummary: [
          'TBMM’yi İsmet İnönü temsil etti; Yunanistan görüşmelere doğrudan katılmadı (İngiltere temsil etti).',
          'İstanbul, Boğazlar ve Doğu Trakya savaş yapılmadan TBMM yönetimine devredildi.',
          'İstanbul’un TBMM’ye bırakılmasıyla Osmanlı Devleti HUKUKEN sona erdi.',
        ],
        osymWarning:
          'Osmanlı’nın sona erişi: Mondros = Fiilen, Mudanya = Hukuken, Saltanatın Kaldırılması = Resmen!',
      },
    ],
  },
];
