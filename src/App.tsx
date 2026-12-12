import { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Cloud,
  Code2,
  Film,
  MessageCircle,
  Moon,
  Palette,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  ACCOUNT_OPTIONS,
  BUNDLE_ITEMS,
  FAQS,
  ORDER_STEPS,
  STORE_CONFIG,
  buildWhatsAppUrl,
  formatRupiah,
  type AccountOption,
} from './config/store';
import { applyTheme, getInitialTheme, type ThemeMode } from './lib/theme';

function getItemIcon(id: string) {
  switch (id) {
    case 'gemini-pro':
      return <Sparkles size={21} />;
    case 'google-flow':
      return <Film size={21} />;
    case 'antigravity-pro':
      return <Code2 size={21} />;
    case 'google-one':
      return <Cloud size={21} />;
    case 'notebooklm-plus':
      return <BookOpen size={21} />;
    default:
      return <Palette size={21} />;
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSpotlight, setActiveSpotlight] = useState<string>(BUNDLE_ITEMS[0].id);
  const [selectedOptionId, setSelectedOptionId] = useState<AccountOption['id']>('own-email');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const currentItem =
    BUNDLE_ITEMS.find((item) => item.id === activeSpotlight) ?? BUNDLE_ITEMS[0];

  const selectedOption =
    ACCOUNT_OPTIONS.find((opt) => opt.id === selectedOptionId) ?? ACCOUNT_OPTIONS[0];

  const totalPromo = selectedOption.price * quantity;
  const totalOriginal = STORE_CONFIG.priceOriginal * quantity;
  const discountPerUnit = STORE_CONFIG.priceOriginal - STORE_CONFIG.pricePromo;
  const selectedDiscountPercent = Math.round(
    ((STORE_CONFIG.priceOriginal - selectedOption.price) / STORE_CONFIG.priceOriginal) * 100
  );

  const quickWaUrl = buildWhatsAppUrl({
    customerName: '',
    email: '',
    quantity: 1,
    note: '',
    optionId: selectedOptionId,
  });

  function selectAdminHematOption() {
    setSelectedOptionId('admin-email');
    const el = document.getElementById('pesan');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    const url = buildWhatsAppUrl({
      customerName,
      email,
      quantity,
      note,
      optionId: selectedOptionId,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <Sparkles size={18} />
            </span>
            <span>{STORE_CONFIG.storeName}</span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            <a href="#isi-paket">Isi Paket</a>
            <a href="#pesan">Harga &amp; Order</a>
            <a href="#cara-order">Cara Order</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={
                theme === 'dark' ? 'Ubah ke tema terang putih biru' : 'Ubah ke tema gelap hitam biru'
              }
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#pesan" className="btn btn-primary btn-sm">
              Pesan {formatRupiah(STORE_CONFIG.pricePromo)}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="hero-badge">
                <span className="google-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
                <span>Satu Paket Lengkap Ekosistem Google Pro</span>
              </div>

              <h1>Google Pro lengkap untuk AI, video, coding, dan cloud 5 TB.</h1>

              <p className="hero-lead">
                Tidak perlu langganan terpisah. Dalam satu paket kamu langsung mendapat Gemini Pro,
                Google Flow untuk bikin video &amp; animasi AI, Antigravity Pro untuk coding, Google
                One 5 TB, NotebookLM Plus, dan Whisk.
              </p>

              <div className="price-strip" aria-label="Harga promo paket Google Pro">
                <span className="price-now">{formatRupiah(STORE_CONFIG.pricePromo)}</span>
                <span className="price-old">{formatRupiah(STORE_CONFIG.priceOriginal)}</span>
                <span className="price-save">Hemat {formatRupiah(discountPerUnit)}</span>
              </div>

              <button
                type="button"
                className="hemat-callout"
                onClick={selectAdminHematOption}
              >
                <div>
                  <div className="hemat-callout-title">
                    Mau lebih murah? Pakai akun siap pakai dari admin
                  </div>
                  <div className="hemat-callout-sub">
                    Fitur 100% sama lengkap, tinggal login — hemat lagi Rp12.000
                  </div>
                </div>
                <span className="hemat-pill">
                  {formatRupiah(STORE_CONFIG.pricePromoAdminEmail)}
                </span>
              </button>

              <div className="hero-actions">
                <a href="#pesan" className="btn btn-primary">
                  <MessageCircle size={18} />
                  <span>Order lewat WhatsApp</span>
                </a>
                <a href="#isi-paket" className="btn btn-secondary">
                  Lihat kegunaan tiap fitur
                </a>
              </div>

              <div className="hero-meta">
                <span>
                  <ShieldCheck size={16} />
                  Garansi penuh selama aktif
                </span>
                <span>
                  <Clock size={16} />
                  {STORE_CONFIG.responseTimeLabel}
                </span>
              </div>
            </div>

            <aside className="spotlight-card" aria-label="Pratinjau isi paket Google Pro">
              <div className="google-bar" />
              <div className="spotlight-head">
                <div>
                  <div className="spotlight-title">Sudah termasuk dalam 1 paket</div>
                  <div className="spotlight-sub">Pilih layanan untuk melihat kegunaannya</div>
                </div>
              </div>

              <div className="spotlight-tabs" role="tablist" aria-label="Daftar layanan Google Pro">
                {BUNDLE_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSpotlight === item.id}
                    className={`tab-pill ${activeSpotlight === item.id ? 'active' : ''}`}
                    onClick={() => setActiveSpotlight(item.id)}
                  >
                    {item.name.replace('Google ', '')}
                  </button>
                ))}
              </div>

              <div className="spotlight-body" role="tabpanel">
                <div className="spotlight-category">{currentItem.category}</div>
                <h3>{currentItem.name}</h3>
                <p>{currentItem.description}</p>
                <ul className="spotlight-list">
                  {currentItem.useCases.map((useCase) => (
                    <li key={useCase}>
                      <Check size={16} />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section id="isi-paket" className="section section-subtle">
          <div className="container">
            <div className="section-head">
              <h2>Semua layanan dan kegunaan lengkap dalam satu paket</h2>
              <p>
                Dirancang untuk kreator konten, developer, mahasiswa, dan pemilik bisnis yang butuh
                alat AI lengkap dari riset, produksi video, coding, sampai penyimpanan cloud besar.
              </p>
            </div>

            <div className="bundle-grid">
              {BUNDLE_ITEMS.map((item) => (
                <article key={item.id} className="feature-card">
                  <div className="feature-top">
                    <div className="feature-icon" aria-hidden="true">
                      {getItemIcon(item.id)}
                    </div>
                    <span className="feature-cat">{item.category}</span>
                  </div>

                  <div>
                    <h3>{item.name}</h3>
                    <p className="feature-desc" style={{ marginTop: 8 }}>
                      {item.description}
                    </p>
                  </div>

                  <ul className="usecase-list">
                    {item.useCases.map((useCase) => (
                      <li key={useCase}>
                        <Check size={15} />
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pesan" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Pilih opsi paling hemat untuk Google Pro 5 TB</h2>
              <p>
                Semua fitur Google Pro 5 TB 100% sama. Kamu bisa pakai email pribadimu sendiri
                (Rp50.000) atau pilih akun siap pakai dari admin agar lebih hemat lagi (Rp38.000).
              </p>
            </div>

            <div className="order-layout">
              <div className="pricing-card">
                <div className="google-bar" />
                <div className="pricing-body">
                  <div className="pricing-label">Pilih Opsi Akun</div>

                  <div className="option-selector" role="radiogroup" aria-label="Pilih opsi akun">
                    {ACCOUNT_OPTIONS.map((opt) => {
                      const active = opt.id === selectedOptionId;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`option-btn ${active ? 'active' : ''}`}
                          onClick={() => setSelectedOptionId(opt.id)}
                        >
                          <span className="option-badge">{opt.badge}</span>
                          <span className="option-name">{opt.shortLabel}</span>
                          <span className="option-price">{formatRupiah(opt.price)}</span>
                        </button>
                      );
                    })}
                  </div>

                  <h3>{STORE_CONFIG.packageName}</h3>

                  <div className="pricing-amount">
                    <span className="big">{formatRupiah(selectedOption.price)}</span>
                    <span className="strike">{formatRupiah(STORE_CONFIG.priceOriginal)}</span>
                  </div>
                  <div className="pricing-duration">
                    {STORE_CONFIG.durationLabel} — diskon {selectedDiscountPercent}% dari harga asli
                  </div>

                  <div className="option-highlight-box">
                    <div className="option-highlight-title">{selectedOption.label}</div>
                    <div className="option-highlight-desc">{selectedOption.description}</div>
                  </div>

                  <ul className="pricing-checks">
                    <li>
                      <Check size={17} />
                      <span>Google Gemini Pro + Deep Research &amp; Workspace AI</span>
                    </li>
                    <li>
                      <Check size={17} />
                      <span>Google Flow (Veo) untuk produksi video &amp; animasi AI</span>
                    </li>
                    <li>
                      <Check size={17} />
                      <span>Antigravity Pro untuk coding aplikasi &amp; otomasi</span>
                    </li>
                    <li>
                      <Check size={17} />
                      <span>Google One Pro 5 TB (Drive, Photos, Gmail)</span>
                    </li>
                    <li>
                      <Check size={17} />
                      <span>NotebookLM Plus &amp; Google Whisk</span>
                    </li>
                    <li>
                      <Check size={17} />
                      <span>Garansi penuh selama masa aktif &amp; support via WhatsApp</span>
                    </li>
                  </ul>
                </div>
              </div>

              <form className="form-card" onSubmit={handleOrderSubmit}>
                <h3>Order langsung ke WhatsApp</h3>
                <p className="form-intro">
                  Pilihan aktif: <strong>{selectedOption.label}</strong> (
                  {formatRupiah(selectedOption.price)}/paket).
                </p>

                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="customer-name">Nama kamu</label>
                    <input
                      id="customer-name"
                      type="text"
                      placeholder="Contoh: Budi"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                  </div>

                  {selectedOption.needsCustomerEmail ? (
                    <div className="field">
                      <label htmlFor="customer-email">Email Google kamu (opsional)</label>
                      <input
                        id="customer-email"
                        type="email"
                        placeholder="nama@gmail.com (boleh dikosongkan)"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  ) : (
                    <div className="admin-email-note">
                      <strong>Akun siap pakai dari admin:</strong> Tidak perlu kirim email pribadi.
                      Detail login akun Google Pro 5 TB langsung dikirim admin di WhatsApp setelah
                      konfirmasi.
                    </div>
                  )}

                  <div className="qty-row">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>Jumlah paket</div>
                      <div className="summary-sub">
                        {formatRupiah(selectedOption.price)} per paket ({selectedOption.shortLabel})
                      </div>
                    </div>
                    <div className="qty-controls">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label="Kurangi jumlah paket"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      >
                        -
                      </button>
                      <span className="qty-val">{quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label="Tambah jumlah paket"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="customer-note">Catatan tambahan (opsional)</label>
                    <textarea
                      id="customer-note"
                      rows={2}
                      placeholder="Contoh: Bayar pakai QRIS"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>

                  <div className="summary-box">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Total bayar</div>
                      <div className="summary-sub">
                        Harga normal {formatRupiah(totalOriginal)}
                      </div>
                    </div>
                    <div className="summary-total">{formatRupiah(totalPromo)}</div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg">
                    <MessageCircle size={19} />
                    <span>Kirim Order ke WhatsApp</span>
                  </button>

                  <p className="form-hint">Jam operasional: {STORE_CONFIG.operatingHours}</p>
                </div>
              </form>
            </div>
          </div>
        </section>

        <section id="cara-order" className="section section-subtle">
          <div className="container">
            <div className="section-head">
              <h2>Cara order cepat tanpa daftar akun</h2>
              <p>Tiga langkah ringkas dari pilih paket sampai langsung aktif.</p>
            </div>

            <div className="steps-grid">
              {ORDER_STEPS.map((item) => (
                <div key={item.step} className="step-card">
                  <span className="step-num">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Pertanyaan yang sering ditanyakan</h2>
              <p>Ringkasan info aktivasi, garansi, dan cara pakai paket Google Pro.</p>
            </div>

            <div className="faq-list">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.question} className="faq-item" data-open={isOpen}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown size={18} />
                    </button>
                    {isOpen && <div className="faq-answer">{faq.answer}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>{STORE_CONFIG.storeName}</strong> — {STORE_CONFIG.storeTagline}
          </div>
          <div>Order langsung via WhatsApp · Tema Putih-Biru &amp; Hitam-Biru</div>
        </div>
      </footer>

      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
        aria-label="Chat WhatsApp untuk order Google Pro"
      >
        <MessageCircle size={18} />
        <span>Order WA</span>
      </a>
    </>
  );
}
