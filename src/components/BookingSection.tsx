"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, MessageCircle } from "lucide-react";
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

  return (
    <section id="book" className="border-t border-white/10 bg-[var(--color-onyx)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-medium text-[var(--color-ink-light)] sm:text-4xl">
              {booking.title}
            </h2>
          </div>
          <p className="max-w-[58ch] text-sm leading-relaxed text-[var(--color-ink-muted-dark)] lg:col-span-5 sm:text-base">
            {booking.lede}
          </p>
        </div>

        <div className="border border-white/15 bg-[var(--color-onyx-elevated)]">
          <ol className="grid grid-cols-3 border-b border-white/15">
            {[
              { n: 1 as const, label: booking.steps.journey },
              { n: 2 as const, label: booking.steps.vehicle },
              { n: 3 as const, label: booking.steps.details },
            ].map((item) => {
              const active = step === item.n && !submittedName;
              const done = step > item.n || Boolean(submittedName);
              const canJump = item.n < step && !submittedName;
              return (
                <li key={item.n} className="border-r border-white/15 last:border-r-0">
                  <button
                    type="button"
                    disabled={!canJump}
                    aria-current={active ? "step" : undefined}
                    onClick={() => canJump && setStep(item.n)}
                    className={`flex min-h-[54px] w-full flex-col items-start justify-center gap-0.5 px-3 py-3 text-left transition-colors duration-150 sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:px-7 sm:py-4 ${
                      active
                        ? "border-b-2 border-b-[var(--color-gold)] bg-[var(--color-onyx-surface)] text-[var(--color-ink-light)]"
                        : done
                          ? "text-[var(--color-gold)] hover:bg-white/5"
                          : "text-[var(--color-ink-dim-dark)]"
                    }`}
                  >
                    <span className="font-mono-tabular text-xs font-medium">
                      {String(item.n).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-medium sm:text-sm">
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <datalist id="primecar-locations">
            {LOCATION_SUGGESTIONS.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>

          {submittedName ? (
            <div className="p-6 sm:p-12" role="status" aria-live="polite">
              <div className="mb-6 flex h-12 w-12 items-center justify-center border border-[var(--color-gold)] text-[var(--color-gold)]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium text-[var(--color-gold)]">
                {booking.success.title}
              </p>
              <h3 className="mt-2 font-display text-3xl text-[var(--color-ink-light)] sm:text-4xl">
                {booking.success.thankYou} {submittedName}.
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
                {booking.success.body}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold inline-flex h-12 items-center gap-2.5 px-7 text-sm font-medium"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {booking.buttons.continueWhatsapp}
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
                  className="inline-flex h-12 items-center border border-white/25 px-7 text-sm font-normal text-[var(--color-ink-light)] transition-colors duration-150 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                >
                  {booking.buttons.newRequest}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-10">
              {step === 1 && (
                <div className="space-y-5">
                  {hasChosenVehicle && selectedVehicle && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--color-accent-light)]/35 bg-[var(--color-onyx)] px-4 py-2.5 text-xs">
                      <span className="text-[var(--color-ink-muted-dark)]">
                        {booking.summary.vehicle}:{" "}
                        <strong className="font-medium text-[var(--color-gold)]">{vehicleDisplayName}</strong>
                      </span>
                      <span className="font-mono-tabular text-[var(--color-ink-secondary-dark)]">
                        {selectedVehicle.passengers} {paxLabel}, {selectedVehicle.luggage} {bagsLabel}
                      </span>
                    </div>
                  )}
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <label
                        htmlFor="book-service"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
                        {booking.fields.service}
                      </label>
                      <div className="relative">
                        <select
                          id="book-service"
                          name="serviceType"
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                          className="custom-select h-12 w-full appearance-none border border-white/15 bg-[var(--color-onyx)] pr-10 pl-3.5 text-sm leading-normal text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                        >
                          {serviceOptions.map((opt) => (
                            <option key={opt.key} value={opt.label}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted-dark)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="book-pickup"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
                        {booking.fields.from}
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
                        className={`h-12 w-full border bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] placeholder:text-[var(--color-ink-dim-dark)] focus:border-[var(--color-gold)] ${
                          errorField === "pickup" ? "border-[var(--color-error)]" : "border-white/15"
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="book-dropoff"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
                        {booking.fields.to}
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
                        className={`h-12 w-full border bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] placeholder:text-[var(--color-ink-dim-dark)] focus:border-[var(--color-gold)] ${
                          errorField === "dropoff" ? "border-[var(--color-error)]" : "border-white/15"
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="book-datetime"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
                        {booking.fields.date}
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
                        className={`h-12 w-full border bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] [color-scheme:dark] focus:border-[var(--color-gold)] ${
                          errorField === "date" ? "border-[var(--color-error)]" : "border-white/15"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                      <label
                        htmlFor="book-vehicle"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
                        {booking.fields.vehicle}
                      </label>
                      <div className="relative">
                        <select
                          id="book-vehicle"
                          name="vehicleId"
                          value={vehicleId}
                          onChange={(e) => {
                            setVehicleId(Number(e.target.value));
                            setHasChosenVehicle(true);
                          }}
                          className="custom-select h-12 w-full appearance-none border border-white/15 bg-[var(--color-onyx)] pr-10 pl-3.5 text-sm leading-normal text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                        >
                          {vehicles.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.year} {v.name} — {formatVehicleOptionRate(v)} ({v.passengers} {paxLabel}, {v.luggage} {bagsLabel})
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted-dark)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="book-passengers"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
                        {booking.fields.passengers}
                      </label>
                      <div className="relative">
                        <select
                          id="book-passengers"
                          name="passengers"
                          value={passengers}
                          onChange={(e) => setPassengers(Number(e.target.value))}
                          className="custom-select h-12 w-full appearance-none border border-white/15 bg-[var(--color-onyx)] pr-10 pl-3.5 text-sm leading-normal text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                        >
                          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted-dark)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="book-luggage"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
                        {booking.fields.luggage}
                      </label>
                      <div className="relative">
                        <select
                          id="book-luggage"
                          name="luggage"
                          value={luggage}
                          onChange={(e) => setLuggage(Number(e.target.value))}
                          className="custom-select h-12 w-full appearance-none border border-white/15 bg-[var(--color-onyx)] pr-10 pl-3.5 text-sm leading-normal text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                        >
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted-dark)]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-center">
                    {isHourlySelected && (
                      <div>
                        <label
                          htmlFor="book-hours"
                          className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                        >
                          {durationLabel}
                        </label>
                        <div className="relative">
                          <select
                            id="book-hours"
                            name="hours"
                            value={hours}
                            onChange={(e) => setHours(Number(e.target.value))}
                            className="custom-select h-12 w-full appearance-none border border-white/15 bg-[var(--color-onyx)] pr-10 pl-3.5 text-sm leading-normal text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                          >
                            {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => (
                              <option key={h} value={h}>
                                {h} {hourUnit}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted-dark)]"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="book-flight"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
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
                        className="h-12 w-full border border-white/15 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] placeholder:text-[var(--color-ink-dim-dark)] focus:border-[var(--color-gold)]"
                      />
                    </div>

                    <label
                      htmlFor="book-meetgreet"
                      className="mt-2 flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-[var(--color-ink-secondary-dark)] md:mt-6"
                    >
                      <input
                        id="book-meetgreet"
                        name="meetAndGreet"
                        type="checkbox"
                        checked={meetAndGreet}
                        onChange={(e) => setMeetAndGreet(e.target.checked)}
                        className="h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                      />
                      <span>{booking.fields.meetGreet}</span>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border border-[var(--color-accent-light)]/35 bg-[var(--color-onyx)] px-5 py-4">
                    <div>
                      <p className="text-xs font-medium text-[var(--color-gold)]">
                        {booking.summary.estimatedRate}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--color-ink-muted-dark)]">{perVehicleBadge}</p>
                    </div>
                    <p className="font-mono-tabular text-xl font-medium text-[var(--color-gold)] sm:text-2xl">
                      {referenceTariffText}
                    </p>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="book-for-guest"
                        className="flex min-h-[48px] cursor-pointer items-center gap-3 border border-white/10 bg-[var(--color-onyx)] px-4 py-3 text-xs text-[var(--color-ink-secondary-dark)]"
                      >
                        <input
                          id="book-for-guest"
                          name="bookingForGuest"
                          type="checkbox"
                          checked={bookingForGuest}
                          onChange={(e) => setBookingForGuest(e.target.checked)}
                          className="h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                        />
                        <span>{eaLabel}</span>
                      </label>
                    </div>

                    {bookingForGuest && (
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="book-guest-name"
                          className="mb-2 block text-xs font-medium text-[var(--color-gold)]"
                        >
                          {guestNameLabel}
                        </label>
                        <input
                          id="book-guest-name"
                          name="guestName"
                          type="text"
                          autoComplete="off"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          className="h-12 w-full border border-[var(--color-accent-light)]/40 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                        />
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="book-fullname"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
                        {booking.fields.fullName} *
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
                        className={`h-12 w-full border bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)] ${
                          errorField === "fullName" ? "border-[var(--color-error)]" : "border-white/15"
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="book-phone"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
                        {booking.fields.phone} *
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
                        className={`h-12 w-full border bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] placeholder:text-[var(--color-ink-dim-dark)] focus:border-[var(--color-gold)] ${
                          errorField === "phone" ? "border-[var(--color-error)]" : "border-white/15"
                        }`}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="book-email"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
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
                        className={`h-12 w-full border bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)] ${
                          errorField === "email" ? "border-[var(--color-error)]" : "border-white/15"
                        }`}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="book-notes"
                        className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                      >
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
                        className="w-full border border-white/15 bg-[var(--color-onyx)] p-3.5 text-sm text-[var(--color-ink-light)] placeholder:text-[var(--color-ink-dim-dark)] focus:border-[var(--color-gold)]"
                      />
                    </div>

                    <p className="sm:col-span-2 text-xs leading-relaxed text-[var(--color-ink-dim-dark)]">
                      {locale === "ru" ? (
                        <>
                          Отправляя заявку, вы соглашаетесь с{" "}
                          <Link prefetch={false} href={`/${locale}/privacy`} className="text-[var(--color-gold)] underline underline-offset-2">
                            Политикой конфиденциальности
                          </Link>{" "}
                          и{" "}
                          <Link prefetch={false} href={`/${locale}/terms`} className="text-[var(--color-gold)] underline underline-offset-2">
                            Условиями обслуживания
                          </Link>
                          .
                        </>
                      ) : locale === "ka" ? (
                        <>
                          მოთხოვნის გაგზავნით ეთანხმებით{" "}
                          <Link prefetch={false} href={`/${locale}/privacy`} className="text-[var(--color-gold)] underline underline-offset-2">
                            კონფიდენციალურობის პოლიტიკას
                          </Link>{" "}
                          და{" "}
                          <Link prefetch={false} href={`/${locale}/terms`} className="text-[var(--color-gold)] underline underline-offset-2">
                            მომსახურების პირობებს
                          </Link>
                          .
                        </>
                      ) : (
                        <>
                          By sending a request, you acknowledge our{" "}
                          <Link prefetch={false} href={`/${locale}/privacy`} className="text-[var(--color-gold)] underline underline-offset-2">
                            Privacy Policy
                          </Link>{" "}
                          and{" "}
                          <Link prefetch={false} href={`/${locale}/terms`} className="text-[var(--color-gold)] underline underline-offset-2">
                            Terms of Service
                          </Link>
                          .
                        </>
                      )}
                    </p>
                  </div>

                  <div className="border border-white/15 bg-[var(--color-onyx)] p-6 lg:col-span-5">
                    <p className="text-xs font-medium text-[var(--color-gold)]">
                      {booking.summary.title}
                    </p>
                    <dl className="mt-5 space-y-3.5 text-sm">
                      <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                        <dt className="text-[var(--color-ink-muted-dark)]">{booking.summary.route}</dt>
                        <dd className="text-right text-[var(--color-ink-light)]">
                          {pickup} → {dropoff}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                        <dt className="text-[var(--color-ink-muted-dark)]">{booking.summary.when}</dt>
                        <dd className="font-mono-tabular text-right text-[var(--color-ink-light)]">
                          {pickupDatetime.replace("T", " ")}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                        <dt className="text-[var(--color-ink-muted-dark)]">{booking.summary.vehicle}</dt>
                        <dd className="text-right text-[var(--color-ink-light)]">{vehicleDisplayName}</dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                        <dt className="text-[var(--color-ink-muted-dark)]">{booking.summary.party}</dt>
                        <dd className="font-mono-tabular text-right text-[var(--color-ink-light)]">
                          {passengers}&nbsp;{booking.summary.paxUnit}, {luggage}&nbsp;{booking.summary.bagsUnit}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 pt-1">
                        <dt className="text-[var(--color-ink-muted-dark)]">{booking.summary.estimatedRate}</dt>
                        <dd className="font-mono-tabular text-right font-medium text-[var(--color-gold)]">
                          {referenceTariffText}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              )}

              {error && (
                <p
                  id="booking-form-error"
                  role="alert"
                  aria-live="polite"
                  className="mt-5 border-l-2 border-[var(--color-error)] pl-3 text-sm text-[var(--color-error-text)]"
                >
                  {error}
                </p>
              )}

              {toast && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-5 border-l-2 border-[var(--color-gold)] pl-3 text-sm text-[var(--color-ink-secondary-dark)]"
                >
                  {toast}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="inline-flex h-12 items-center gap-2.5 border border-white/20 px-5 text-sm font-normal text-[var(--color-ink-light)] transition-colors duration-150 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] sm:px-6"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
                  {booking.buttons.whatsapp}
                </button>

                <div className="flex items-center gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                      className="inline-flex h-12 items-center border border-white/20 px-5 text-sm font-normal text-[var(--color-ink-light)] transition-colors duration-150 hover:border-white/50 sm:px-6"
                    >
                      {booking.buttons.back}
                    </button>
                  )}

                  {step < 3 ? (
                    <button
                      key="booking-continue"
                      type="button"
                      onClick={handleContinue}
                      className="btn-gold inline-flex h-12 items-center px-7 text-sm font-medium sm:px-8"
                    >
                      {booking.buttons.continue}
                    </button>
                  ) : (
                    <button
                      key="booking-submit"
                      type="submit"
                      disabled={submitting}
                      className="btn-gold inline-flex h-12 items-center px-7 text-sm font-medium disabled:opacity-60 sm:px-8"
                    >
                      {submitting ? booking.buttons.sending : booking.buttons.send}
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
