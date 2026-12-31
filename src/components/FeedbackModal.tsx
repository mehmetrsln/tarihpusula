import React, { useState } from 'react';
import { CheckCircle2, MessageSquareHeart, Send, Star, X } from 'lucide-react';

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
}

const NEXT_UNITS = [
  'Osmanlı Kültür ve Medeniyet',
  'İslamiyet Öncesi & Türk–İslam',
  'Atatürk Dönemi Dış Politika',
  'Çağdaş Türk ve Dünya Tarihi',
];

const FEEDBACK_STORAGE_KEY = 'tarihpusula_feedback_v1';

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  open,
  onClose,
}) => {
  const [rating, setRating] = useState<number>(5);
  const [selectedUnit, setSelectedUnit] = useState<string>(NEXT_UNITS[0]);
  const [comment, setComment] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(
        localStorage.getItem(FEEDBACK_STORAGE_KEY) || '[]'
      );
      existing.push({
        rating,
        selectedUnit,
        comment: comment.trim(),
        contact: contact.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setComment('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-parchment-300 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={handleResetAndClose}
          aria-label="Kapat"
          className="absolute right-4 top-4 p-1.5 rounded-lg text-ink-700 hover:bg-parchment-100"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-xl font-bold text-ink-900">
              Teşekkürler! Görüşün Kaydedildi
            </h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              Yeni ünite oylaman (<strong>{selectedUnit}</strong>) ve geri bildirimin bizim için çok değerli.
            </p>
            <button
              onClick={handleResetAndClose}
              className="mt-2 px-5 py-2.5 rounded-xl bg-ink-900 text-white text-xs font-bold hover:bg-ink-800"
            >
              Çalışmaya Devam Et
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-crimson-700 text-xs font-bold">
              <MessageSquareHeart className="w-4 h-4" />
              Açık Beta Geri Bildirimi
            </div>
            <div>
              <h3 className="text-xl font-bold text-ink-900">
                Uygulamayı Nasıl Buldun?
              </h3>
              <p className="text-xs text-ink-700 mt-0.5">
                Tepkilerini ve sıradaki ünite tercihini paylaş, birlikte geliştirelim.
              </p>
            </div>

            {/* Rating */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-ink-800 block">
                Genel Değerlendirmen
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1"
                    aria-label={`${star} yıldız`}
                  >
                    <Star
                      className={`w-6 h-6 transition ${
                        star <= rating
                          ? 'fill-amber-400 text-amber-500'
                          : 'text-parchment-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Next Unit Vote */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-ink-800 block">
                Sırada Hangi KPSS & YKS Ünitesi Eklensin?
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {NEXT_UNITS.map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setSelectedUnit(unit)}
                    className={`text-left px-3 py-2 rounded-xl border text-xs font-semibold transition ${
                      selectedUnit === unit
                        ? 'bg-ink-900 text-white border-ink-900'
                        : 'bg-parchment-50 text-ink-800 border-parchment-200 hover:border-gold-500'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-ink-800 block">
                Öneri veya Eksik Gördüğün Yer (İsteğe Bağlı)
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Örn: Kültür-Medeniyet eşleştirmesi veya 27 soruluk deneme modu eklensin..."
                className="w-full rounded-xl border border-parchment-300 bg-parchment-50 px-3 py-2 text-xs text-ink-900 focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Optional Contact */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-ink-800 block">
                E-posta (Tam sürüm çıkınca haber verelim — isteğe bağlı)
              </label>
              <input
                type="email"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="ornek@eposta.com"
                className="w-full rounded-xl border border-parchment-300 bg-parchment-50 px-3 py-2 text-xs text-ink-900 focus:outline-none focus:border-gold-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-ink-900 text-white text-xs font-bold hover:bg-ink-800 flex items-center justify-center gap-2 transition"
            >
              <Send className="w-3.5 h-3.5 text-gold-500" /> Gönder
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
