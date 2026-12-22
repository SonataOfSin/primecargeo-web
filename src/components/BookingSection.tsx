"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ChevronDown, MessageCircle } from "lucide-react";
import { LOCATION_SUGGESTIONS } from "@/lib/config";
import { formatMoney } from "@/lib/currency";
import type { Dictionary, Locale } from "@/lib/i18n";
import { useSiteState } from "./SiteStateProvider";

export interface BookingVehicleOption {
  id: number;
  name: string;
  year: number;
  passengers: number;
  luggage: number;
  airport_gel: number;
  hourly_gel: number;
  day_gel: number;
  extra_hour_gel: number;
}

interface BookingSectionProps {
  locale: Locale;
  booking: Dictionary["booking"];
  paxLabel: string;
  bagsLabel: string;
  fleetDayHours: string;
  perDaySuffix: string;
  airportOneWay: string;
  vehicles: BookingVehicleOption[];
  whatsappNumber: string;
}

export function BookingSection({
  locale,
  booking,
  paxLabel,
  bagsLabel,
  fleetDayHours,
  perDaySuffix,
  airportOneWay,
  vehicles,
  whatsappNumber,
}: BookingSectionProps) {
  const { currency, rates, prefill } = useSiteState();

  const serviceOptions = useMemo(
    () => [
      { key: "airport", label: booking.services.airport },
      { key: "city", label: booking.services.city },
      { key: "hourly", label: booking.services.hourly },
      { key: "tour", label: booking.services.tour },
      { key: "corporate", label: booking.services.corporate },
    ],
    [booking.services],
  );

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serviceType, setServiceType] = useState(booking.services.airport);
  const [pickup, setPickup] = useState(booking.fields.fromDefault);
  const [dropoff, setDropoff] = useState(booking.fields.toDefault);
  const [pickupDatetime, setPickupDatetime] = useState("");
  const [vehicleId, setVehicleId] = useState<number>(vehicles[0]?.id ?? 0);
  const [hasChosenVehicle, setHasChosenVehicle] = useState(false);
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [hours, setHours] = useState(3);
  const [flightNumber, setFlightNumber] = useState("");
  const [meetAndGreet, setMeetAndGreet] = useState(true);
  const [fullName, setFullName] = useState("");
  const [bookingForGuest, setBookingForGuest] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!vehicles.length) return;
    if (!vehicles.some((v) => v.id === vehicleId)) {
      setVehicleId(vehicles[0].id);
    }
  }, [vehicles, vehicleId]);

  useEffect(() => {
    if (!prefill) return;
    setSubmittedName(null);
    setError("");
    setErrorField("");
    if (prefill.serviceType) setServiceType(prefill.serviceType);
    if (prefill.pickup) setPickup(prefill.pickup);
    if (prefill.dropoff) setDropoff(prefill.dropoff);
    if (prefill.vehicleId) {
      setVehicleId(prefill.vehicleId);
      setHasChosenVehicle(true);
    }
    setStep(1);
  }, [prefill]);

  const selectedVehicle = useMemo(
    () => vehicles.find((v) => v.id === vehicleId) || vehicles[0],
    [vehicles, vehicleId],
  );

  const hourUnit = locale === "ru" ? "ч" : locale === "ka" ? "სთ" : "h";

  const eaLabel =
    locale === "ru"
      ? "Бронирую для гостя / руководителя (ассистент или отель)"
      : locale === "ka"
        ? "ვჯავშნი სტუმრის ან ხელმძღვანელის სახელით (ასისტენტი / სასტუმრო)"
        : "Booking on behalf of a guest or executive (EA / hotel concierge)";

  const guestNameLabel =
    locale === "ru"
      ? "Имя и фамилия пассажира"
      : locale === "ka"
        ? "მგზავრის სახელი და გვარი"
        : "Passenger / Guest full name";

  const durationLabel =
    locale === "ru"
      ? "Длительность (часов)"
      : locale === "ka"
        ? "ხანგრძლივობა (საათი)"
        : "Duration (hours)";

  const perVehicleBadge =
    locale === "ru"
      ? "Цена за автомобиль, не за место — подтверждается письменно"
      : locale === "ka"
        ? "ფასი მთელ ავტომობილზე და არა ადგილზე — დასტურდება წერილობით"
        : "Priced per vehicle, confirmed in writing before dispatch";

  const vehicleDisplayName = selectedVehicle
    ? `${selectedVehicle.year} ${selectedVehicle.name}`
    : "Mercedes-Benz";

  function buildWhatsAppUrl(): string {
    const t = booking.whatsappTemplate;
    const chosenVehicleText =
      hasChosenVehicle || step >= 2 ? vehicleDisplayName : t.vehicleNotChosen;
    const serviceSummary =
      serviceType === booking.services.hourly
        ? `${serviceType} (${hours} ${hourUnit})`
        : serviceType;
    const message = [
      t.intro,
      `• ${t.service}: ${serviceSummary}`,
      `• ${t.vehicle}: ${chosenVehicleText}`,
      `• ${t.pickup}: ${pickup.trim()}`,
      `• ${t.dropoff}: ${dropoff.trim()}`,
      pickupDatetime.trim() ? `• ${t.when}: ${pickupDatetime.replace("T", " ")}` : "",
      `• ${t.passengers}: ${passengers}`,
      `• ${t.luggage}: ${luggage}`,
      flightNumber.trim() ? `• ${booking.fields.flight}: ${flightNumber.trim()}` : "",
      fullName.trim() ? `• ${booking.fields.fullName}: ${fullName.trim()}` : "",
      bookingForGuest && guestName.trim() ? `• ${guestNameLabel}: ${guestName.trim()}` : "",
      notes.trim() ? `• ${booking.fields.notes}: ${notes.trim()}` : "",
      t.closing,
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function handleWhatsAppBooking() {
    if (pickup.trim().length < 2) {
      setStep(1);
      setError(booking.errors.pickupRequired);
      setErrorField("pickup");
      document.getElementById("book-pickup")?.focus();
      return;
    }
    if (dropoff.trim().length < 2) {
      setStep(1);
      setError(booking.errors.dropoffRequired);
      setErrorField("dropoff");
      document.getElementById("book-dropoff")?.focus();
      return;
    }
    setError("");
    setErrorField("");
    window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
  }

  function validateStep1(): boolean {
    if (pickup.trim().length < 2) {
      setError(booking.errors.pickupRequired);
      setErrorField("pickup");
      document.getElementById("book-pickup")?.focus();
      return false;
    }
    if (dropoff.trim().length < 2) {
      setError(booking.errors.dropoffRequired);
      setErrorField("dropoff");
      document.getElementById("book-dropoff")?.focus();
      return false;
    }
    if (!pickupDatetime.trim()) {
      setError(booking.errors.dateRequired);
      setErrorField("date");
      document.getElementById("book-datetime")?.focus();
      return false;
    }
    setError("");
    setErrorField("");
    return true;
  }

  function handleContinue(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(2);
      return;
    }
    if (step === 2) {
      setHasChosenVehicle(true);
      setError("");
      setErrorField("");
      setStep(3);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    if (fullName.trim().length < 2) {
      setError(booking.errors.nameRequired);
      setErrorField("fullName");
      document.getElementById("book-fullname")?.focus();
      return;
    }
    if (phone.trim().length < 6) {
      setError(booking.errors.phoneRequired);
      setErrorField("phone");
      document.getElementById("book-phone")?.focus();
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(booking.errors.invalidEmail);
      setErrorField("email");
      document.getElementById("book-email")?.focus();
      return;
    }

    setError("");
    setErrorField("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceType,
          pickup: pickup.trim(),
          dropoff: dropoff.trim(),
          pickupDatetime,
          vehicleId: selectedVehicle?.id ?? null,
          vehicleName: vehicleDisplayName,
          passengers,
          luggage,
          flightNumber: flightNumber.trim(),
          meetAndGreet,
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          notes: [
            bookingForGuest && guestName.trim() ? `Passenger / Guest: ${guestName.trim()}` : "",
            serviceType === booking.services.hourly ? `Requested duration: ${hours}h` : "",
            notes.trim(),
          ]
            .filter(Boolean)
            .join(" | "),
          locale,
          currency,
        }),
      });

      if (!res.ok) {
        throw new Error("Save failed");
      }

      const firstName = fullName.trim().split(/\s+/)[0] || fullName.trim();
      setSubmittedName(firstName);
      setToast(booking.success.toast);
    } catch {
      setToast(booking.errors.fallbackWhatsapp);
      window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
    } finally {
      setSubmitting(false);
    }
  }

  const isHourlySelected = serviceType === booking.services.hourly;
  const isAirportSelected = serviceType === booking.services.airport;
  const isCitySelected = serviceType === booking.services.city;
  const routeText = `${pickup} ${dropoff}`;
  const isNonTbsAirport = /\b(kut|bus)\b|kutaisi|кутаис|ქუთაის|batumi|батум|ბათუმ/i.test(routeText);
  const isBatumiRoute = /batumi|батум|ბათუმ/i.test(routeText);

  const referenceTariffText = useMemo(() => {
    if (!selectedVehicle) return booking.summary.onRequest;
    if (isAirportSelected) {
      if (isNonTbsAirport) return booking.summary.onRequest;
      return `${formatMoney(selectedVehicle.airport_gel, currency, rates)} (TBS · ${airportOneWay})`;
    }
    if (isHourlySelected) {
      const hourlyTotal = selectedVehicle.hourly_gel * hours;
      const dayTotal =
        selectedVehicle.day_gel + Math.max(0, hours - 9) * selectedVehicle.extra_hour_gel;
      const totalGel = hours <= 9 ? Math.min(hourlyTotal, dayTotal) : dayTotal;
      return `${formatMoney(totalGel, currency, rates)} (${hours} ${hourUnit})`;
    }
    if (isCitySelected || isBatumiRoute) {
      return booking.summary.onRequest;
    }
    return `${formatMoney(selectedVehicle.day_gel, currency, rates)} (${fleetDayHours}) · ${booking.summary.onRequest}`;
  }, [
    selectedVehicle,
    isAirportSelected,
    isNonTbsAirport,
    isHourlySelected,
    isCitySelected,
    isBatumiRoute,
    hours,
    hourUnit,
    booking.summary.onRequest,
    airportOneWay,
    fleetDayHours,
    currency,
    rates,
  ]);

  function formatVehicleOptionRate(v: BookingVehicleOption): string {
    if (isAirportSelected && !isNonTbsAirport) {
      return `${formatMoney(v.airport_gel, currency, rates)} TBS`;
    }
    if (isHourlySelected) {
      return `${formatMoney(v.hourly_gel, currency, rates)}/${hourUnit}`;
    }
    if (isCitySelected || isNonTbsAirport || isBatumiRoute) {
      return `${formatMoney(v.day_gel, currency, rates)} ${perDaySuffix}`;
    }
    return `${formatMoney(v.day_gel, currency, rates)} (${fleetDayHours})`;
  }

  const isKa = locale === "ka";
  const fieldLabelClass = `mb-1.5 block text-[11px] font-extrabold text-[#b5ada0] ${
    isKa ? "tracking-normal" : "tracking-[0.05em]"
  }`;
  const inputBaseClass =
    "w-full min-w-0 rounded-[12px] border bg-[var(--color-ink-surface)] px-3.5 text-base sm:text-sm text-[var(--color-ink-dark)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#9a9285] focus:border-[#c5a059] focus:shadow-[0_0_0_3px_rgba(158,182,94,0.2)]";

  return (
    <section
      id="book"
      className="pcg-section bg-[var(--color-cream)] text-[var(--color-ink-dark)]"
    >
      <div className="pcg-container">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:gap-16">
          <div data-reveal="">
            <p className="pcg-eyebrow">{booking.eyebrow}</p>
            <h2
              className={`font-display mt-4 font-semibold text-[var(--color-ink-dark)] ${
                isKa
                  ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px]"
                  : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
              }`}
            >
              {booking.title}
            </h2>
          </div>
          <p
            data-reveal=""
            className="text-[16px] leading-[1.8] text-[var(--color-ink-muted-light)]"
          >
            {booking.lede}
          </p>
        </div>

        <div
          data-reveal=""
          className="rounded-[28px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-5 shadow-[var(--shadow-soft)] sm:p-9"
        >
          <datalist id="primecar-locations">
            {LOCATION_SUGGESTIONS.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>

          {submittedName ? (
            <div className="mx-auto max-w-[580px] py-6 text-center" role="status" aria-live="polite">
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink)]">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <p
                className={`text-xs font-extrabold text-[var(--color-accent-on-light)] ${
                  isKa ? "tracking-normal" : "uppercase tracking-[0.14em]"
                }`}
              >
                {booking.success.title}
              </p>
              <h3 className="font-display mt-2 text-[28px] font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-[34px]">
                {booking.success.thankYou} {submittedName}.
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-[var(--color-ink-muted-light)]">
                {booking.success.body}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp min-h-[48px] px-6 text-[13px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{booking.buttons.continueWhatsapp}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedName(null);
                    setStep(1);
                    setHasChosenVehicle(false);
                    setNotes("");
                    setToast("");
                  }}
                  className="btn-outline min-h-[48px] px-6 text-[13px]"
                >
                  {booking.buttons.newRequest}
                </button>
              </div>
            </div>
          ) : (
            <>
              <ol className="mb-7 grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { n: 1 as const, label: booking.steps.journey },
                  { n: 2 as const, label: booking.steps.vehicle },
                  { n: 3 as const, label: booking.steps.details },
                ].map((item) => {
                  const active = step === item.n;
                  const done = step > item.n;
                  const canJump = item.n < step;
                  return (
                    <li key={item.n}>
                      <button
                        type="button"
                        disabled={!canJump && !active}
                        aria-current={active ? "step" : undefined}
                        onClick={() => canJump && setStep(item.n)}
                        className={`flex w-full flex-col items-start gap-2 rounded-[14px] border p-3 text-left text-xs font-extrabold transition-colors duration-200 sm:flex-row sm:items-center sm:gap-3 sm:px-4 sm:py-3 sm:text-sm ${
                          active
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-night)]"
                            : done
                              ? "border-[var(--color-line)] bg-[var(--color-ink-elevated)] text-[var(--color-ink-dark)] hover:border-[rgba(197,160,89,0.45)]"
                              : "border-[var(--color-line)] bg-[var(--color-ink-elevated)] text-[#a69e90]"
                        }`}
                      >
                        <span
                          className={`font-mono-tabular grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-extrabold ${
                            active || done
                              ? "bg-[var(--color-accent)] text-[var(--color-ink)]"
                              : "bg-[var(--color-ink-surface)] text-[#b5ada0]"
                          }`}
                        >
                          {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : `0${item.n}`}
                        </span>
                        <span className="leading-tight">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <form onSubmit={handleSubmit} noValidate aria-label={booking.title}>
                {step === 1 && (
                  <div className="space-y-4">
                    {hasChosenVehicle && selectedVehicle && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[var(--color-line)] bg-[var(--color-ink-surface)] px-4 py-2.5 text-xs">
                        <span className="text-[var(--color-ink-muted-light)]">
                          {booking.summary.vehicle}:{" "}
                          <strong className="font-bold text-[var(--color-ink-dark)]">
                            {vehicleDisplayName}
                          </strong>
                        </span>
                        <span className="font-mono-tabular text-[var(--color-ink-muted-light)]">
                          {selectedVehicle.passengers} {paxLabel}, {selectedVehicle.luggage} {bagsLabel}
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_1.15fr_1.1fr]">
                      <div>
                        <label htmlFor="book-service" className={fieldLabelClass}>
                          {booking.fields.service}
                        </label>
                        <div className="relative">
                          <select
                            id="book-service"
                            name="serviceType"
                            value={serviceType}
                            onChange={(e) => setServiceType(e.target.value)}
                            className={`custom-select h-12 border-[var(--color-line)] pr-9 ${inputBaseClass}`}
                          >
                            {serviceOptions.map((opt) => (
                              <option key={opt.key} value={opt.label}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#b5ada0]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="book-pickup" className={fieldLabelClass}>
                          {booking.fields.from} <span className="text-[#f59b9b]">*</span>
                        </label>
                        <input
                          id="book-pickup"
                          name="pickup"
                          type="text"
                          autoComplete="off"
                          list="primecar-locations"
                          aria-invalid={errorField === "pickup"}
                          aria-describedby={errorField === "pickup" ? "booking-form-error" : undefined}
                          value={pickup}
                          onChange={(e) => {
                            setPickup(e.target.value);
                            if (errorField === "pickup") setErrorField("");
                          }}
                          placeholder={`${booking.fields.fromDefault}…`}
                          className={`h-12 ${inputBaseClass} ${
                            errorField === "pickup" ? "border-[#c2553a]" : "border-[var(--color-line)]"
                          }`}
                        />
                      </div>

                      <div>
                        <label htmlFor="book-dropoff" className={fieldLabelClass}>
                          {booking.fields.to} <span className="text-[#f59b9b]">*</span>
                        </label>
                        <input
                          id="book-dropoff"
                          name="dropoff"
                          type="text"
                          autoComplete="off"
                          list="primecar-locations"
                          aria-invalid={errorField === "dropoff"}
                          aria-describedby={errorField === "dropoff" ? "booking-form-error" : undefined}
                          value={dropoff}
                          onChange={(e) => {
                            setDropoff(e.target.value);
                            if (errorField === "dropoff") setErrorField("");
                          }}
                          placeholder={`${booking.fields.toDefault}…`}
                          className={`h-12 ${inputBaseClass} ${
                            errorField === "dropoff" ? "border-[#c2553a]" : "border-[var(--color-line)]"
                          }`}
                        />
                      </div>

                      <div>
                        <label htmlFor="book-datetime" className={fieldLabelClass}>
                          {booking.fields.date} <span className="text-[#f59b9b]">*</span>
                        </label>
                        <input
                          id="book-datetime"
                          name="pickupDatetime"
                          type="datetime-local"
                          required
                          aria-invalid={errorField === "date"}
                          aria-describedby={errorField === "date" ? "booking-form-error" : undefined}
                          value={pickupDatetime}
                          onChange={(e) => {
                            setPickupDatetime(e.target.value);
                            if (errorField === "date") {
                              setErrorField("");
                              setError("");
                            }
                          }}
                          className={`h-12 [color-scheme:light] ${inputBaseClass} ${
                            errorField === "date" ? "border-[#c2553a]" : "border-[var(--color-line)]"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div
                      className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
                      role="radiogroup"
                      aria-label={booking.fields.vehicle}
                    >
                      {vehicles.map((v) => {
                        const selected = vehicleId === v.id;
                        return (
                          <label
                            key={v.id}
                            className={`relative flex cursor-pointer flex-col gap-1 rounded-[16px] border p-4 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 ${
                              selected
                                ? "border-[var(--color-ink)] bg-[var(--color-ink-elevated)] shadow-[inset_0_0_0_1px_var(--color-ink)]"
                                : "border-[var(--color-line)] bg-[var(--color-ink-elevated)] hover:border-[rgba(197,160,89,0.45)]"
                            }`}
                          >
                            <input
                              type="radio"
                              name="vehicleId"
                              checked={selected}
                              onChange={() => {
                                setVehicleId(v.id);
                                setHasChosenVehicle(true);
                                setPassengers((p) => Math.min(p, v.passengers));
                                setLuggage((l) => Math.min(l, v.luggage));
                              }}
                              className="absolute top-3.5 right-3.5 h-4 w-4 accent-[#c5a059]"
                            />
                            <span className="font-mono-tabular text-[11px] font-extrabold tracking-[0.08em] text-[#c5a059]">
                              {v.year}
                            </span>
                            <strong className="pr-5 text-sm leading-snug font-bold text-[var(--color-ink-dark)]">
                              {v.name}
                            </strong>
                            <small className="mb-2 text-xs text-[var(--color-ink-muted-light)]">
                              {v.passengers} {paxLabel} · {v.luggage} {bagsLabel}
                            </small>
                            <span className="font-mono-tabular mt-auto text-sm font-extrabold text-[var(--color-ink-dark)]">
                              {formatVehicleOptionRate(v)}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <label htmlFor="book-passengers" className={fieldLabelClass}>
                          {booking.fields.passengers}
                        </label>
                        <div className="relative">
                          <select
                            id="book-passengers"
                            name="passengers"
                            value={passengers}
                            onChange={(e) => setPassengers(Number(e.target.value))}
                            className={`custom-select h-12 border-[var(--color-line)] pr-9 ${inputBaseClass}`}
                          >
                            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#b5ada0]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="book-luggage" className={fieldLabelClass}>
                          {booking.fields.luggage}
                        </label>
                        <div className="relative">
                          <select
                            id="book-luggage"
                            name="luggage"
                            value={luggage}
                            onChange={(e) => setLuggage(Number(e.target.value))}
                            className={`custom-select h-12 border-[var(--color-line)] pr-9 ${inputBaseClass}`}
                          >
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#b5ada0]"
                          />
                        </div>
                      </div>

                      {isHourlySelected && (
                        <div>
                          <label htmlFor="book-hours" className={fieldLabelClass}>
                            {durationLabel}
                          </label>
                          <div className="relative">
                            <select
                              id="book-hours"
                              name="hours"
                              value={hours}
                              onChange={(e) => setHours(Number(e.target.value))}
                              className={`custom-select h-12 border-[var(--color-line)] pr-9 ${inputBaseClass}`}
                            >
                              {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => (
                                <option key={h} value={h}>
                                  {h} {hourUnit}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#b5ada0]"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
                      <div>
                        <label htmlFor="book-flight" className={fieldLabelClass}>
                          {booking.fields.flight}
                        </label>
                        <input
                          id="book-flight"
                          name="flightNumber"
                          type="text"
                          autoComplete="off"
                          spellCheck={false}
                          maxLength={20}
                          value={flightNumber}
                          onChange={(e) => setFlightNumber(e.target.value)}
                          placeholder={booking.fields.flightPh}
                          className={`h-12 border-[var(--color-line)] ${inputBaseClass}`}
                        />
                      </div>

                      <label
                        htmlFor="book-meetgreet"
                        className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[12px] border border-[var(--color-line)] bg-[var(--color-ink-surface)] px-3.5 py-2.5 text-[13px] font-semibold text-[var(--color-ink-dark)]"
                      >
                        <input
                          id="book-meetgreet"
                          name="meetAndGreet"
                          type="checkbox"
                          checked={meetAndGreet}
                          onChange={(e) => setMeetAndGreet(e.target.checked)}
                          className="h-4 w-4 shrink-0 accent-[#c5a059]"
                        />
                        <span>{booking.fields.meetGreet}</span>
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-[var(--color-ink-elevated)] px-5 py-4 text-white">
                      <div>
                        <p className="text-xs font-bold text-[var(--color-accent)]">
                          {booking.summary.estimatedRate}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--color-ink-muted-dark)]">
                          {perVehicleBadge}
                        </p>
                      </div>
                      <p className="font-mono-tabular text-lg font-bold text-white sm:text-xl">
                        {referenceTariffText}
                      </p>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.45fr)_minmax(260px,0.85fr)]">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="book-for-guest"
                          className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[12px] border border-[var(--color-line)] bg-[var(--color-ink-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--color-ink-dark)]"
                        >
                          <input
                            id="book-for-guest"
                            name="bookingForGuest"
                            type="checkbox"
                            checked={bookingForGuest}
                            onChange={(e) => setBookingForGuest(e.target.checked)}
                            className="h-4 w-4 shrink-0 accent-[#c5a059]"
                          />
                          <span>{eaLabel}</span>
                        </label>
                      </div>

                      {bookingForGuest && (
                        <div className="sm:col-span-2">
                          <label htmlFor="book-guest-name" className={fieldLabelClass}>
                            {guestNameLabel}
                          </label>
                          <input
                            id="book-guest-name"
                            name="guestName"
                            type="text"
                            autoComplete="off"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            className={`h-12 border-[var(--color-line)] ${inputBaseClass}`}
                          />
                        </div>
                      )}

                      <div>
                        <label htmlFor="book-fullname" className={fieldLabelClass}>
                          {booking.fields.fullName} <span className="text-[#f59b9b]">*</span>
                        </label>
                        <input
                          id="book-fullname"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          aria-invalid={errorField === "fullName"}
                          aria-describedby={errorField === "fullName" ? "booking-form-error" : undefined}
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errorField === "fullName") setErrorField("");
                          }}
                          className={`h-12 ${inputBaseClass} ${
                            errorField === "fullName" ? "border-[#c2553a]" : "border-[var(--color-line)]"
                          }`}
                        />
                      </div>

                      <div>
                        <label htmlFor="book-phone" className={fieldLabelClass}>
                          {booking.fields.phone} <span className="text-[#f59b9b]">*</span>
                        </label>
                        <input
                          id="book-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          required
                          aria-invalid={errorField === "phone"}
                          aria-describedby={errorField === "phone" ? "booking-form-error" : undefined}
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errorField === "phone") setErrorField("");
                          }}
                          placeholder="+995 …"
                          className={`h-12 ${inputBaseClass} ${
                            errorField === "phone" ? "border-[#c2553a]" : "border-[var(--color-line)]"
                          }`}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="book-email" className={fieldLabelClass}>
                          {booking.fields.email}
                        </label>
                        <input
                          id="book-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          spellCheck={false}
                          aria-invalid={errorField === "email"}
                          aria-describedby={errorField === "email" ? "booking-form-error" : undefined}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errorField === "email") setErrorField("");
                          }}
                          className={`h-12 ${inputBaseClass} ${
                            errorField === "email" ? "border-[#c2553a]" : "border-[var(--color-line)]"
                          }`}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="book-notes" className={fieldLabelClass}>
                          {booking.fields.notes}
                        </label>
                        <textarea
                          id="book-notes"
                          name="notes"
                          rows={3}
                          maxLength={1000}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={booking.fields.notesPh}
                          className={`min-h-[96px] border-[var(--color-line)] py-3 ${inputBaseClass}`}
                        />
                      </div>

                      <p className="sm:col-span-2 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">
                        {locale === "ru" ? (
                          <>
                            Отправляя заявку, вы соглашаетесь с{" "}
                            <Link
                              prefetch={false}
                              href={`/${locale}/privacy`}
                              className="font-semibold text-[var(--color-accent-on-light)] underline underline-offset-2"
                            >
                              Политикой конфиденциальности
                            </Link>{" "}
                            и{" "}
                            <Link
                              prefetch={false}
                              href={`/${locale}/terms`}
                              className="font-semibold text-[var(--color-accent-on-light)] underline underline-offset-2"
                            >
                              Условиями обслуживания
                            </Link>
                            .
                          </>
                        ) : locale === "ka" ? (
                          <>
                            მოთხოვნის გაგზავნით ეთანხმებით{" "}
                            <Link
                              prefetch={false}
                              href={`/${locale}/privacy`}
                              className="font-semibold text-[var(--color-accent-on-light)] underline underline-offset-2"
                            >
                              კონფიდენციალურობის პოლიტიკას
                            </Link>{" "}
                            და{" "}
                            <Link
                              prefetch={false}
                              href={`/${locale}/terms`}
                              className="font-semibold text-[var(--color-accent-on-light)] underline underline-offset-2"
                            >
                              მომსახურების პირობებს
                            </Link>
                            .
                          </>
                        ) : (
                          <>
                            By sending a request, you acknowledge our{" "}
                            <Link
                              prefetch={false}
                              href={`/${locale}/privacy`}
                              className="font-semibold text-[var(--color-accent-on-light)] underline underline-offset-2"
                            >
                              Privacy Policy
                            </Link>{" "}
                            and{" "}
                            <Link
                              prefetch={false}
                              href={`/${locale}/terms`}
                              className="font-semibold text-[var(--color-accent-on-light)] underline underline-offset-2"
                            >
                              Terms of Service
                            </Link>
                            .
                          </>
                        )}
                      </p>
                    </div>

                    <aside
                      className="rounded-[18px] bg-[var(--color-ink-elevated)] p-6 text-white"
                      aria-label={booking.summary.title}
                    >
                      <h3 className="mb-3 text-base font-bold tracking-[-0.02em] text-white">
                        {booking.summary.title}
                      </h3>
                      <dl className="divide-y divide-[var(--color-line-dark)]">
                        <div className="py-2.5">
                          <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8e8679]">
                            {booking.summary.route}
                          </dt>
                          <dd className="mt-1 text-[13px] font-semibold text-white">
                            {pickup} → {dropoff}
                          </dd>
                        </div>
                        <div className="py-2.5">
                          <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8e8679]">
                            {booking.summary.when}
                          </dt>
                          <dd className="font-mono-tabular mt-1 text-[13px] font-semibold text-white">
                            {pickupDatetime.replace("T", " ")}
                          </dd>
                        </div>
                        <div className="py-2.5">
                          <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8e8679]">
                            {booking.summary.vehicle}
                          </dt>
                          <dd className="mt-1 text-[13px] font-semibold text-white">
                            {vehicleDisplayName}
                          </dd>
                        </div>
                        <div className="py-2.5">
                          <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8e8679]">
                            {booking.summary.party}
                          </dt>
                          <dd className="font-mono-tabular mt-1 text-[13px] font-semibold text-white">
                            {passengers} {booking.summary.paxUnit} · {luggage} {booking.summary.bagsUnit}
                          </dd>
                        </div>
                        <div className="pt-2.5">
                          <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8e8679]">
                            {booking.summary.estimatedRate}
                          </dt>
                          <dd className="font-mono-tabular mt-1 text-sm font-bold text-[var(--color-accent)]">
                            {referenceTariffText}
                          </dd>
                        </div>
                      </dl>
                    </aside>
                  </div>
                )}

                {error && (
                  <p
                    id="booking-form-error"
                    role="alert"
                    aria-live="polite"
                    className="mt-4 rounded-[12px] border border-[#c2553a]/40 bg-[#2a1414] px-4 py-3 text-sm font-semibold text-[#f59b9b]"
                  >
                    {error}
                  </p>
                )}

                {toast && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-4 rounded-[12px] border border-[var(--color-line)] bg-[var(--color-ink-surface)] px-4 py-3 text-sm font-semibold text-[var(--color-ink-dark)]"
                  >
                    {toast}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--color-line)] pt-6">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                      className="btn-outline min-h-[48px] px-5 text-[13px]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>{booking.buttons.back}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleWhatsAppBooking}
                    className="btn-outline min-h-[48px] px-5 text-[13px] sm:ml-auto"
                  >
                    <MessageCircle className="h-4 w-4 text-[var(--color-whatsapp)]" aria-hidden="true" />
                    <span>{booking.buttons.whatsapp}</span>
                  </button>

                  {step < 3 ? (
                    <button
                      key="booking-continue"
                      type="button"
                      onClick={handleContinue}
                      className="btn-dark min-h-[48px] px-6 text-[13px]"
                    >
                      <span>{booking.buttons.continue}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      key="booking-submit"
                      type="submit"
                      disabled={submitting}
                      className="btn-dark min-h-[48px] px-6 text-[13px] disabled:opacity-60"
                    >
                      <span>{submitting ? booking.buttons.sending : booking.buttons.send}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
