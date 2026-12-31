import React from 'react';
import {
  ArrowRight,
  Award,
  Brain,
  CheckCircle2,
  Compass,
  Crown,
  ListOrdered,
  MessageSquareHeart,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { ModuleTab } from '../types/kpss';

interface LandingPageProps {
  onLaunchApp: (initialTab?: ModuleTab) => void;
  onOpenFeedback: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onLaunchApp,
  onOpenFeedback,
}) => {
  return (
    <div className="min-h-screen bg-parchment-50 text-ink-900 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-parchment-50/90 backdrop-blur border-b border-parchment-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-ink-900 text-gold-500 flex items-center justify-center font-serif font-bold text-lg shadow-sm border border-gold-500/40">
              T
            </div>
            <div>
              <div className="font-serif font-bold text-lg leading-none text-ink-900">
                TarihPusula
              </div>
              <div className="text-[11px] text-gold-600 font-semibold mt-0.5">
                KPSS & YKS (TYT–AYT) Akıllı Tekrar & Atlas
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-ink-700">
            <a href="#neden" className="hover:text-ink-900 transition">
              Neden TarihPusula?
            </a>
            <a href="#moduller" className="hover:text-ink-900 transition">
              Modüller
            </a>
            <a href="#beta" className="hover:text-ink-900 transition">
              Beta Yol Haritası
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenFeedback}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-parchment-300 bg-white text-xs font-bold text-ink-800 hover:border-gold-500 transition"
            >
              <MessageSquareHeart className="w-3.5 h-3.5 text-crimson-600" />
              Geri Bildirim
            </button>
            <button
              onClick={() => onLaunchApp('dashboard')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold hover:bg-ink-800 transition shadow-sm"
            >
              Ücretsiz Başla <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-gold-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -left-24 bottom-0 w-80 h-80 rounded-full bg-crimson-600/15 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-gold-500/15 text-gold-100 border border-gold-500/30">
                <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                KPSS & YKS (TYT–AYT) Tarih • Ücretsiz Açık Beta
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold leading-tight tracking-tight">
                KPSS & YKS Tarih’te Ezberi Bırak: Kronoloji, Islahat ve Harita Tek Platformda.
              </h1>

              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                Düz metin okuyarak unuttuğun kronoloji sıralarını, karışan Padişah–Islahat eşleşmelerini, ÖSYM’nin klasik çeldiricilerini ve Kurtuluş Savaşı cephe/kongre rotalarını interaktif oyunlar ve tıklanabilir harita ile kalıcı öğren.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onLaunchApp('dashboard')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gold-500 text-ink-900 font-bold text-sm hover:bg-gold-600 hover:text-white transition shadow-lg"
                >
                  Hemen Ücretsiz Çözmeye Başla
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onLaunchApp('atlas')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white border border-white/20 font-semibold text-sm hover:bg-white/20 transition"
                >
                  <Compass className="w-4 h-4 text-gold-500" />
                  Dijital Tarih Atlasını Aç
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Kurulum gerektirmez
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Mobil & Masaüstü uyumlu
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Otomatik Hata Takip Defteri
                </span>
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-gold-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-4 h-4" /> Tek Tıkla Başlayabileceğin 5 Modül
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                    Canlı
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      tab: 'atlas' as ModuleTab,
                      icon: <Compass className="w-4 h-4 text-emerald-400" />,
                      title: 'İnteraktif Dijital Tarih Atlası',
                      sub: '1911–1923 sınırlar, cepheler, kongre rotaları & 3 maddelik özetler',
                    },
                    {
                      tab: 'chronology' as ModuleTab,
                      icon: <ListOrdered className="w-4 h-4 text-gold-500" />,
                      title: 'Sürükle-Bırak Kronoloji Oyunu',
                      sub: '5 kritik dönem • Eskiden yeniye sırala, neden-sonuç kur',
                    },
                    {
                      tab: 'sultans' as ModuleTab,
                      icon: <Crown className="w-4 h-4 text-amber-400" />,
                      title: 'Padişah – Islahat Eşleştirme',
                      sub: '17.–19. yy ıslahatları + Lale Devri / II. Mahmut tuzakları',
                    },
                    {
                      tab: 'quiz' as ModuleTab,
                      icon: <ShieldAlert className="w-4 h-4 text-red-400" />,
                      title: 'ÖSYM Çeldirici Mini Testleri',
                      sub: '5 şıklı gerçek sınav formatı + detaylı çeldirici analizi',
                    },
                    {
                      tab: 'mistakes' as ModuleTab,
                      icon: <Brain className="w-4 h-4 text-sky-400" />,
                      title: 'Akıllı Hata Takip Ekranı',
                      sub: 'Yanlış yaptığın her soru otomatik burada toplanır',
                    },
                  ].map((item) => (
                    <button
                      key={item.tab}
                      onClick={() => onLaunchApp(item.tab)}
                      className="w-full text-left p-3.5 rounded-2xl bg-slate-900/80 border border-slate-700/80 hover:border-gold-500 transition flex items-start gap-3 group"
                    >
                      <div className="p-2 rounded-xl bg-slate-800 shrink-0">
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-white group-hover:text-gold-500 transition">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                          {item.sub}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-gold-500 shrink-0 mt-1" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section id="neden" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
            KPSS & YKS Adaylarının 3 Büyük Kabusu
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink-900">
            Sadece Gerçekten Puan Kaybettiren Sorunlara Odaklandık
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-parchment-300 rounded-2xl p-6 space-y-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-gold-100 text-gold-600 flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="text-lg font-bold text-ink-900">
              “Hangisi Daha Önceydi?” Karışıklığı
            </h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              Olayları sadece okuyarak değil, sürükleyip doğru kronolojik sıraya yerleştirerek aktif hafızana kazı.
            </p>
          </div>

          <div className="bg-white border border-parchment-300 rounded-2xl p-6 space-y-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-crimson-50 text-crimson-700 flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="text-lg font-bold text-ink-900">
              Padişah–Islahat ve ÖSYM Tuzakları
            </h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              III. Selim ile II. Mahmut’u, Amasya Genelgesi ile Görüşmeleri’ni karıştırmaman için her kartta özel ÖSYM uyarısı.
            </p>
          </div>

          <div className="bg-white border border-parchment-300 rounded-2xl p-6 space-y-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="text-lg font-bold text-ink-900">
              Düz Metinden Harita Ezberlemek
            </h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              Trablusgarp’tan Lozan’a sınır değişikliklerini, cephe oklarını ve kongre rotasını gerçek haritada tıklayarak gör.
            </p>
          </div>
        </div>
      </section>

      {/* Beta Roadmap & Feedback CTA */}
      <section id="beta" className="bg-parchment-100 border-y border-parchment-200 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white border border-parchment-300 text-ink-900">
            <MessageSquareHeart className="w-3.5 h-3.5 text-crimson-600" />
            Açık Beta — Senin Görüşlerinle Büyüyor
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink-900">
            Sıradaki KPSS & YKS Ünitesini Sen Belirle!
          </h2>
          <p className="text-sm text-ink-700 max-w-2xl mx-auto leading-relaxed">
            Bu ilk sürümde en kritik Osmanlı Islahat, XX. Yüzyıl ve Kurtuluş Savaşı konularını yayına aldık. İslamiyet Öncesi, Osmanlı Kültür-Medeniyet, Atatürk Dönemi Dış Politika ve Çağdaş Tarih ünitelerinden hangisinin önce gelmesini istersin?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenFeedback}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink-900 text-white text-sm font-bold hover:bg-ink-800 transition shadow-sm"
            >
              <MessageSquareHeart className="w-4 h-4 text-gold-500" />
              Oy Ver & Geri Bildirim Gönder
            </button>
            <button
              onClick={() => onLaunchApp('dashboard')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-parchment-300 text-ink-900 text-sm font-bold hover:border-gold-500 transition"
            >
              Uygulamayı Dene <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink-900 text-slate-400 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-slate-200 font-semibold">
            <span className="w-6 h-6 rounded-md bg-gold-500 text-ink-900 flex items-center justify-center font-serif font-bold">
              T
            </span>
            TarihPusula — KPSS & YKS (TYT–AYT) Tarih Akıllı Tekrar & Dijital Atlas
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onLaunchApp('atlas')}
              className="hover:text-white transition"
            >
              Dijital Atlas
            </button>
            <button
              onClick={() => onLaunchApp('quiz')}
              className="hover:text-white transition"
            >
              ÖSYM Test
            </button>
            <button
              onClick={onOpenFeedback}
              className="text-gold-500 hover:underline font-semibold"
            >
              Geri Bildirim Gönder
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
