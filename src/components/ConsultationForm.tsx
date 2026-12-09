import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";
import { COMPANY_INFO, buildWhatsAppUrl } from "../data/homeData";

const SERVICE_OPTIONS = [
  {
    value: "Desain Perencanaan",
    subtitle: "Paket 1–3 (Min. 80 m²)",
  },
  {
    value: "Desain Interior",
    subtitle: "Interior Package (Min. 30 m²)",
  },
  {
    value: "Desain & Pengawasan",
    subtitle: "Desain + Supervisi Berkala",
  },
  {
    value: "Desain & Bangun",
    subtitle: "Design & Build (Garansi 90 Hari)",
  },
] as const;

type ServiceChoice = (typeof SERVICE_OPTIONS)[number]["value"];
type FieldKey = "name" | "phone" | "location";

const ERROR_MESSAGES: Record<FieldKey, string> = {
  name: "Masukkan nama lengkap Anda agar tim kami mudah menyapa.",
  phone: "Masukkan nomor WhatsApp aktif (minimal 8 digit angka).",
  location: "Masukkan kota atau kawasan lokasi proyek Anda.",
};

export default function ConsultationForm() {
  const [service, setService] = useState<ServiceChoice>("Desain Perencanaan");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [notes, setNotes] = useState("");
  const [requestPricelist, setRequestPricelist] = useState(true);

  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    name: false,
    phone: false,
    location: false,
  });
  const [errors, setErrors] = useState<Record<FieldKey, string>>({
    name: "",
    phone: "",
    location: "",
  });
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const locationRef = useRef<HTMLInputElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  const validateField = (field: FieldKey, rawValue: string): string => {
    const value = rawValue.trim();
    if (field === "name") {
      return value.length >= 2 ? "" : ERROR_MESSAGES.name;
    }
    if (field === "phone") {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 8 ? "" : ERROR_MESSAGES.phone;
    }
    return value.length >= 2 ? "" : ERROR_MESSAGES.location;
  };

  const announceLater = (msg: string) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setLiveStatus("");
    announceTimerRef.current = setTimeout(() => {
      setLiveStatus(msg);
    }, 350);
  };

  const handleBlur = (field: FieldKey, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
    if (err) announceLater(err);
  };

  const handleChangeClear = (field: FieldKey, nextValue: string) => {
    if (!touched[field]) return;
    const err = validateField(field, nextValue);
    setErrors((prev) => ({ ...prev, [field]: err }));
    if (!err && liveStatus === errors[field]) {
      setLiveStatus("");
    }
  };

  const composeWaMessage = () => {
    const lines = [
      `Halo ${COMPANY_INFO.name}, saya ingin berkonsultasi mengenai rencana proyek:`,
      `• Nama: ${name.trim()}`,
      `• No. WhatsApp: ${phone.trim()}`,
      `• Layanan: ${service}`,
      `• Lokasi Proyek: ${location.trim()}`,
    ];
    if (area.trim()) lines.push(`• Perkiraan Luas: ${area.trim()} m²`);
    if (requestPricelist) {
      lines.push("• Kebutuhan: Mohon kirimkan rincian pricelist resmi & info promo.");
    }
    if (notes.trim()) lines.push(`• Catatan: ${notes.trim()}`);
    return lines.join("\n");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Record<FieldKey, string> = {
      name: validateField("name", name),
      phone: validateField("phone", phone),
      location: validateField("location", location),
    };

    setTouched({ name: true, phone: true, location: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      announceLater(nextErrors.name);
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      announceLater(nextErrors.phone);
      return;
    }
    if (nextErrors.location) {
      locationRef.current?.focus();
      announceLater(nextErrors.location);
      return;
    }

    const url = buildWhatsAppUrl(composeWaMessage());
    setSubmittedWaUrl(url);
    setLiveStatus("Brief siap dikirim ke WhatsApp resmi CV RIM PROJECTS.");
    (
      window as Window & { gtag_report_conversion?: (url?: string) => boolean }
    ).gtag_report_conversion?.();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const buildDescribedBy = (hintId: string, errorId: string, errorMsg: string) =>
    errorMsg ? `${hintId} ${errorId}` : hintId;

  const inputBaseClass =
    "mt-1.5 w-full min-h-[48px] rounded-[12px] border border-[#7A817F] bg-surface px-4 py-3 text-[16px] leading-snug text-ink transition-colors focus:border-teal focus:ring-2 focus:ring-teal/20 focus:outline-none";

  return (
    <div className="rounded-[24px] bg-surface p-7 shadow-[0_18px_48px_rgba(28,30,29,0.05)] sm:p-10">
      <div className="border-b border-hairline pb-6">
        <p className="text-[13px] font-medium text-teal">Brief konsultasi cepat</p>
        <h2
          id="form-konsultasi-heading"
          className="mt-2 text-2xl leading-[1.2] font-light tracking-[-0.025em] text-ink sm:text-[32px]"
        >
          Ceritakan kebutuhan proyek Anda.
        </h2>
        <p className="mt-2.5 text-[14.5px] leading-[23px] text-ink-muted">
          Isi data singkat di bawah ini, lalu kirim langsung ke WhatsApp resmi
          kami agar tim arsitek dapat menyiapkan pricelist dan jadwal diskusi.
        </p>
      </div>

      {/* Live region for polite announcements (screen readers & status feedback) */}
      <div aria-live="polite" className="sr-only">
        {liveStatus}
      </div>

      <form
        noValidate
        aria-labelledby="form-konsultasi-heading"
        onSubmit={handleSubmit}
        className="mt-7 space-y-6"
      >
        {/* 2-5 Mutually Exclusive Service Choices -> Semantic Fieldset + Radios */}
        <fieldset>
          <legend className="text-[14px] font-medium text-ink">
            Pilih lingkup layanan <span aria-hidden="true" className="text-teal">*</span>
          </legend>

          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {SERVICE_OPTIONS.map((option) => {
              const checked = service === option.value;
              const radioId = `service-${option.value.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
              return (
                <div
                  key={option.value}
                  className={`relative flex min-h-[54px] items-start gap-3 rounded-[14px] px-4 py-3.5 transition-colors ${
                    checked
                      ? "bg-[#E8F2F2] ring-1 ring-teal"
                      : "bg-chip/70 ring-1 ring-hairline hover:bg-chip"
                  }`}
                >
                  <input
                    id={radioId}
                    type="radio"
                    name="service"
                    value={option.value}
                    checked={checked}
                    onChange={() => setService(option.value)}
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-teal"
                  />
                  <label htmlFor={radioId} className="flex-1 cursor-pointer">
                    <span className="block text-[14px] font-medium text-ink">
                      {option.value}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-ink-muted">
                      {option.subtitle}
                    </span>
                  </label>
                </div>
              );
            })}
          </div>
        </fieldset>

        {/* Nama Lengkap */}
        <div>
          <label htmlFor="contact-name" className="block text-[14px] font-medium text-ink">
            Nama lengkap <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <span id="hint-name" className="mt-0.5 block text-[12px] text-ink-subtle">
            Nama panggilan atau nama lengkap Anda.
          </span>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={buildDescribedBy("hint-name", "error-name", errors.name)}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              handleChangeClear("name", e.target.value);
            }}
            onBlur={(e) => handleBlur("name", e.target.value)}
            className={`${inputBaseClass} ${
              errors.name ? "border-[#B42318] bg-[#FEF3F2]" : ""
            }`}
          />
          {errors.name && (
            <p
              id="error-name"
              className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#B42318]"
            >
              <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Nomor WhatsApp Aktif */}
        <div>
          <label htmlFor="contact-phone" className="block text-[14px] font-medium text-ink">
            Nomor WhatsApp <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <span id="hint-phone" className="mt-0.5 block text-[12px] text-ink-subtle">
            Contoh format: 0821-1857-0531 atau +62 821...
          </span>
          <input
            ref={phoneRef}
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={buildDescribedBy("hint-phone", "error-phone", errors.phone)}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              handleChangeClear("phone", e.target.value);
            }}
            onBlur={(e) => handleBlur("phone", e.target.value)}
            className={`${inputBaseClass} ${
              errors.phone ? "border-[#B42318] bg-[#FEF3F2]" : ""
            }`}
          />
          {errors.phone && (
            <p
              id="error-phone"
              className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#B42318]"
            >
              <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Lokasi Proyek */}
        <div>
          <label htmlFor="contact-location" className="block text-[14px] font-medium text-ink">
            Lokasi / Kota proyek <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <span id="hint-location" className="mt-0.5 block text-[12px] text-ink-subtle">
            Contoh: Cibiru, Bandung atau kawasan proyek Anda.
          </span>
          <input
            ref={locationRef}
            id="contact-location"
            name="location"
            type="text"
            required
            autoComplete="address-level2"
            enterKeyHint="next"
            aria-invalid={errors.location ? "true" : "false"}
            aria-describedby={buildDescribedBy(
              "hint-location",
              "error-location",
              errors.location
            )}
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              handleChangeClear("location", e.target.value);
            }}
            onBlur={(e) => handleBlur("location", e.target.value)}
            className={`${inputBaseClass} ${
              errors.location ? "border-[#B42318] bg-[#FEF3F2]" : ""
            }`}
          />
          {errors.location && (
            <p
              id="error-location"
              className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#B42318]"
            >
              <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.location}</span>
            </p>
          )}
        </div>

        {/* Perkiraan Luas (Opsional) */}
        <div>
          <label htmlFor="contact-area" className="block text-[14px] font-medium text-ink">
            Perkiraan luas lahan / ruang{" "}
            <span className="font-normal text-ink-subtle">(opsional)</span>
          </label>
          <span id="hint-area" className="mt-0.5 block text-[12px] text-ink-subtle">
            Dalam m², misalnya 120 (min. order 80 m² Perencanaan, 30 m² Interior).
          </span>
          <input
            id="contact-area"
            name="area"
            type="text"
            inputMode="numeric"
            enterKeyHint="next"
            aria-describedby="hint-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className={inputBaseClass}
          />
        </div>

        {/* Catatan Kebutuhan (Opsional) */}
        <div>
          <label htmlFor="contact-notes" className="block text-[14px] font-medium text-ink">
            Ceritakan rencana ruang atau kebutuhan Anda{" "}
            <span className="font-normal text-ink-subtle">(opsional)</span>
          </label>
          <span id="hint-notes" className="mt-0.5 block text-[12px] text-ink-subtle">
            Contoh: rumah 2 lantai 3 kamar tidur, renovasi dapur, atau tanya promo
            Discount 50%.
          </span>
          <textarea
            id="contact-notes"
            name="notes"
            rows={3}
            enterKeyHint="done"
            aria-describedby="hint-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={`${inputBaseClass} min-h-[108px] resize-y`}
          />
        </div>

        {/* Opsi Kirim Pricelist */}
        <div className="flex items-start gap-3 pt-1">
          <input
            id="contact-pricelist"
            type="checkbox"
            checked={requestPricelist}
            onChange={(e) => setRequestPricelist(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-teal"
          />
          <label
            htmlFor="contact-pricelist"
            className="cursor-pointer text-[13.5px] leading-[20px] text-ink-muted"
          >
            Sertakan permintaan{" "}
            <span className="font-medium text-ink">pricelist resmi</span> &amp;
            informasi promo{" "}
            <span className="font-medium text-teal">Discount 50% biaya desain</span>
          </label>
        </div>

        {/* Submit & Alternative Email Action */}
        <div className="flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-teal px-7 py-3 text-[14px] font-medium text-white transition-colors hover:bg-teal-dark"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            <span>Kirim Brief via WhatsApp ↗</span>
          </button>

          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="inline-flex min-h-[44px] items-center text-[13px] font-medium text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            Atau kirim ke {COMPANY_INFO.email}
          </a>
        </div>

        {submittedWaUrl && (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-[#E7F2F2] p-4 text-[13.5px] text-ink ring-1 ring-teal/35"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-teal" />
              <span>
                Tab WhatsApp tidak terbuka otomatis? Klik tombol di samping untuk
                mengirim brief.
              </span>
            </div>
            <a
              href={submittedWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-teal px-4 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-teal-dark"
            >
              Buka WhatsApp ↗
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
