import React, { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { siteConfig, VariantId } from '../config/site';
import { siteContent } from '../content/siteContent';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  variant: VariantId;
  onSelectVariant: (v: VariantId) => void;
  quantity: number;
  onChangeQuantity: (q: number) => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  variant,
  onSelectVariant,
  quantity,
  onChangeQuantity,
}) => {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeCfg = siteConfig.variants[variant];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Halo tim ${siteConfig.brandName}, saya ingin mengajukan permintaan penawaran B2B:`,
      `- Nama: ${name.trim() || '-'}`,
      `- Instansi: ${organization.trim() || '-'}`,
      `- Varian: ${activeCfg.label}`,
      `- Jumlah: ${quantity} ${activeCfg.unitLabel}`,
      `- No. WhatsApp: ${whatsapp.trim() || '-'}`,
    ];
    if (siteConfig.showPrice) {
      lines.push(`- Referensi harga rencana: ${activeCfg.plannedPriceFormatted}/unit`);
    }
    const text = encodeURIComponent(lines.join('\n'));
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 px-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-ink/10 bg-soy-cream p-6 text-ink shadow-2xl sm:p-8">
        <button
          type="button"
          aria-label="Tutup formulir penawaran"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-roasted-soy hover:bg-ink/5"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <h2 id="quote-modal-title" className="headline-tight text-2xl text-forest sm:text-3xl">
          {siteContent.quoteModal.title}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-roasted-soy sm:text-sm">
          {siteContent.quoteModal.subtitle}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="modal-name"
              className="kicker-caps mb-1.5 block text-forest"
            >
              {siteContent.quoteModal.fields.nameLabel}
            </label>
            <input
              id="modal-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={siteContent.quoteModal.fields.namePlaceholder}
              className="w-full rounded-xl border border-ink/15 bg-white/85 px-4 py-2.5 text-sm font-medium text-ink"
            />
          </div>

          <div>
            <label
              htmlFor="modal-org"
              className="kicker-caps mb-1.5 block text-forest"
            >
              {siteContent.quoteModal.fields.organizationLabel}
            </label>
            <input
              id="modal-org"
              type="text"
              required
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder={siteContent.quoteModal.fields.organizationPlaceholder}
              className="w-full rounded-xl border border-ink/15 bg-white/85 px-4 py-2.5 text-sm font-medium text-ink"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="modal-variant"
                className="kicker-caps mb-1.5 block text-forest"
              >
                {siteContent.quoteModal.fields.variantLabel}
              </label>
              <select
                id="modal-variant"
                value={variant}
                onChange={(e) => onSelectVariant(e.target.value as VariantId)}
                className="w-full rounded-xl border border-ink/15 bg-white/85 px-3 py-2.5 text-sm font-bold text-ink"
              >
                {(['bottle-1l', 'jerrycan-5l'] as VariantId[]).map((vId) => (
                  <option key={vId} value={vId}>
                    {siteConfig.variants[vId].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="modal-qty"
                className="kicker-caps mb-1.5 block text-forest"
              >
                {siteContent.quoteModal.fields.quantityLabel}
              </label>
              <input
                id="modal-qty"
                type="number"
                min={1}
                required
                value={quantity}
                onChange={(e) =>
                  onChangeQuantity(Math.max(1, Number.parseInt(e.target.value, 10) || 1))
                }
                className="w-full rounded-xl border border-ink/15 bg-white/85 px-4 py-2.5 text-sm font-bold tabular-nums text-ink"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-wa"
              className="kicker-caps mb-1.5 block text-forest"
            >
              {siteContent.quoteModal.fields.whatsappLabel}
            </label>
            <input
              id="modal-wa"
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder={siteContent.quoteModal.fields.whatsappPlaceholder}
              className="w-full rounded-xl border border-ink/15 bg-white/85 px-4 py-2.5 text-sm font-medium text-ink"
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest py-3.5 text-sm font-bold text-soy-cream shadow-lg transition-colors hover:bg-leaf"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {siteContent.quoteModal.submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
};
