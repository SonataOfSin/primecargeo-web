"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Car, LogOut, Pencil, Plus, RefreshCw, Save, Settings, Trash2, Upload } from "lucide-react";
import type {
  BookingRecord,
  ContactMessageRecord,
  CorporateEnquiryRecord,
  FleetVehicle,
  RequestStatus,
  SiteSettings,
} from "@/lib/db";

const STATUSES: RequestStatus[] = ["new", "contacted", "confirmed", "completed", "cancelled"];

interface AdminData {
  bookings: BookingRecord[];
  corporate: CorporateEnquiryRecord[];
  contacts: ContactMessageRecord[];
  fleet: FleetVehicle[];
  settings: SiteSettings | null;
}

const EMPTY_CAR_FORM = {
  name: "",
  year: 2026,
  category_en: "Executive",
  category_ru: "Представительский",
  category_ka: "აღმასრულებელი",
  passengers: 3,
  luggage: 3,
  airport_gel: 500,
  hourly_gel: 200,
  day_gel: 1500,
  extra_hour_gel: 150,
  image_url: "/images/fleet-sclass.jpg",
  description_en: "",
  description_ru: "",
  description_ka: "",
  highlights_en: "",
  sort_order: 10,
};

export function AdminClient({ initialAuthenticated }: { initialAuthenticated: boolean }) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState<"bookings" | "corporate" | "contacts" | "fleet" | "settings">("bookings");
  const [data, setData] = useState<AdminData>({
    bookings: [],
    corporate: [],
    contacts: [],
    fleet: [],
    settings: null,
  });
  const [loading, setLoading] = useState(false);

  const [showCarForm, setShowCarForm] = useState(false);
  const [editingVehicleId, setEditingVehicleId] = useState<number | null>(null);
  const [carForm, setCarForm] = useState(EMPTY_CAR_FORM);
  const [uploading, setUploading] = useState(false);
  const [fleetMessage, setFleetMessage] = useState("");

  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);
  const [settingsMessage, setSettingsMessage] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/requests");
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (res.ok) {
        const json = (await res.json()) as AdminData;
        setData(json);
        if (json.settings) setSettingsForm(json.settings);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchData();
    }
  }, [authenticated, fetchData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      setLoginError("Invalid email or password.");
      return;
    }
    setAuthenticated(true);
    setPassword("");
  }

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
  }

  async function updateStatus(type: "booking" | "corporate" | "contact", id: number, status: RequestStatus) {
    await fetch("/api/admin/requests", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id, status }),
    });
    await fetchData();
  }

  async function deleteBookingRow(id: number) {
    if (!window.confirm(`Permanently delete booking #${id}?`)) return;
    await fetch(`/api/admin/requests?id=${id}`, { method: "DELETE" });
    await fetchData();
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setFleetMessage("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || "Upload failed");
      setCarForm((prev) => ({ ...prev, image_url: json.url! }));
      setFleetMessage("Image uploaded successfully.");
    } catch (err) {
      setFleetMessage(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  function startAddCar() {
    setEditingVehicleId(null);
    setCarForm(EMPTY_CAR_FORM);
    setShowCarForm(true);
    setFleetMessage("");
  }

  function startEditCar(v: FleetVehicle) {
    setEditingVehicleId(v.id);
    setCarForm({
      name: v.name,
      year: v.year,
      category_en: v.category_en,
      category_ru: v.category_ru,
      category_ka: v.category_ka,
      passengers: v.passengers,
      luggage: v.luggage,
      airport_gel: v.airport_gel,
      hourly_gel: v.hourly_gel,
      day_gel: v.day_gel,
      extra_hour_gel: v.extra_hour_gel,
      image_url: v.image_url,
      description_en: v.description_en,
      description_ru: v.description_ru,
      description_ka: v.description_ka,
      highlights_en: v.highlights_en.join(", "),
      sort_order: v.sort_order,
    });
    setShowCarForm(true);
    setFleetMessage("");
  }

  async function handleSaveVehicle(e: React.FormEvent) {
    e.preventDefault();
    setFleetMessage("");

    const isEditing = editingVehicleId !== null;
    const url = isEditing ? `/api/fleet/${editingVehicleId}` : "/api/fleet";
    const method = isEditing ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(carForm),
    });

    if (!res.ok) {
      const d = (await res.json()) as { error?: string };
      setFleetMessage(d.error || "Could not save vehicle.");
      return;
    }

    setCarForm(EMPTY_CAR_FORM);
    setEditingVehicleId(null);
    setShowCarForm(false);
    setFleetMessage(isEditing ? "Vehicle updated in the live showroom." : "Vehicle added to the live showroom.");
    await fetchData();
  }

  async function toggleVehicleActive(v: FleetVehicle) {
    setFleetMessage("");
    const res = await fetch(`/api/fleet/${v.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !v.is_active }),
    });
    if (!res.ok) {
      const d = (await res.json()) as { error?: string };
      setFleetMessage(d.error || "Could not update vehicle.");
      return;
    }
    await fetchData();
  }

  async function removeVehicle(id: number) {
    if (!window.confirm(`Permanently delete vehicle #${id} from the showroom?`)) return;
    await fetch(`/api/fleet/${id}`, { method: "DELETE" });
    await fetchData();
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settingsForm) return;
    setSavingSettings(true);
    setSettingsMessage("");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsForm),
      });
      if (!res.ok) throw new Error("Failed to update settings");
      setSettingsMessage("Site settings saved — live across all languages immediately.");
      await fetchData();
    } catch (err) {
      setSettingsMessage(err instanceof Error ? err.message : "Failed to save settings");
    } finally {
      setSavingSettings(false);
    }
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--color-ink)] px-5 text-[var(--color-ink-light)]">
        <form onSubmit={handleLogin} className="w-full max-w-md border border-white/15 bg-[var(--color-ink-elevated)] p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <span className="pcg-brand-mark" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-accent)]">
                Staff access only
              </p>
              <h1 className="mt-1 font-display text-3xl text-[var(--color-ink-light)]">PrimeCarGeo Operations</h1>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted-dark)]">
                Email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="username"
                spellCheck={false}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-accent)]"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted-dark)]">
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-accent)]"
              />
            </div>
          </div>

          {loginError && (
            <p className="mt-4 border-l-2 border-[var(--color-error)] pl-3 text-sm text-[var(--color-error-text)]">
              {loginError}
            </p>
          )}

          <button
            type="submit"
            className="btn-gold mt-6 h-11 w-full text-[11px] font-medium uppercase tracking-[0.2em]"
          >
            Sign in
          </button>

          <Link
            href="/en"
            className="mt-5 block text-center text-xs text-[var(--color-ink-muted-dark)] hover:text-[var(--color-accent)]"
          >
            Return to website
          </Link>
        </form>
      </div>
    );
  }

  const newBookingsCount = data.bookings.filter((b) => b.status === "new").length;
  const confirmedCount = data.bookings.filter((b) => b.status === "confirmed").length;

  return (
    <div className="min-h-screen bg-[var(--color-ink)] px-5 py-8 text-[var(--color-ink-light)] sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
          <div className="flex items-center gap-3.5">
            <span className="pcg-brand-mark" aria-hidden="true" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
                PrimeCarGeo Operations
              </p>
              <h1 className="mt-1 font-display text-3xl text-[var(--color-ink-light)]">Dispatch, Fleet & Site Control</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/en"
              className="border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-secondary-dark)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={fetchData}
              className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-light)] hover:border-[var(--color-accent)]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)] hover:border-[var(--color-error)] hover:text-[var(--color-error-text)]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </header>

        {/* Dashboard Counters */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="border border-white/15 bg-[var(--color-ink-elevated)] p-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted-dark)]">Total Bookings</p>
            <p className="mt-2 font-display text-4xl text-[var(--color-ink-light)]">{data.bookings.length}</p>
          </div>
          <div className="border border-white/15 bg-[var(--color-ink-elevated)] p-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">New Requests</p>
            <p className="mt-2 font-display text-4xl text-[var(--color-accent)]">{newBookingsCount}</p>
          </div>
          <div className="border border-white/15 bg-[var(--color-ink-elevated)] p-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted-dark)]">Confirmed</p>
            <p className="mt-2 font-display text-4xl text-[var(--color-ink-light)]">{confirmedCount}</p>
          </div>
          <div className="border border-white/15 bg-[var(--color-ink-elevated)] p-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted-dark)]">Active Fleet</p>
            <p className="mt-2 font-display text-4xl text-[var(--color-ink-light)]">
              {data.fleet.filter((v) => v.is_active).length} / {data.fleet.length}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-white/15 pb-4">
          {[
            { id: "bookings" as const, label: `Bookings (${data.bookings.length})` },
            { id: "corporate" as const, label: `Corporate (${data.corporate.length})` },
            { id: "contacts" as const, label: `Concierge (${data.contacts.length})` },
            { id: "fleet" as const, label: `Fleet Manager (${data.fleet.length})` },
            { id: "settings" as const, label: "Site Settings" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                tab === item.id
                  ? "bg-[var(--color-accent)] text-[var(--color-ink)]"
                  : "border border-white/15 bg-[var(--color-ink-elevated)] text-[var(--color-ink-secondary-dark)] hover:border-[var(--color-accent)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Bookings Tab */}
        {tab === "bookings" && (
          <div className="mt-6 overflow-x-auto border border-white/15 bg-[var(--color-ink-elevated)]">
            {data.bookings.length === 0 ? (
              <p className="p-8 text-sm text-[var(--color-ink-muted-dark)]">No reservation requests yet.</p>
            ) : (
              <table className="w-full min-w-[960px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    <th className="px-4 py-3.5 font-medium">Received</th>
                    <th className="px-4 py-3.5 font-medium">Customer</th>
                    <th className="px-4 py-3.5 font-medium">Journey</th>
                    <th className="px-4 py-3.5 font-medium">Vehicle & Party</th>
                    <th className="px-4 py-3.5 font-medium">Status</th>
                    <th className="px-4 py-3.5 text-right font-medium">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {data.bookings.map((b) => (
                    <tr key={b.id} className="align-top">
                      <td className="px-4 py-4 text-xs text-[var(--color-ink-muted-dark)]">
                        #{b.id}
                        <br />
                        {b.created_at}
                        <br />
                        <span className="uppercase text-[var(--color-accent)]">
                          {b.locale} · {b.currency}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-[var(--color-ink-light)]">{b.full_name}</p>
                        <p className="text-xs text-[var(--color-ink-secondary-dark)]">{b.phone}</p>
                        {b.email && <p className="text-xs text-[var(--color-ink-muted-dark)]">{b.email}</p>}
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-xs uppercase tracking-wider text-[var(--color-accent)]">{b.service_type}</p>
                        <p className="mt-1 text-[var(--color-ink-light)]">
                          {b.pickup} → {b.dropoff}
                        </p>
                        <p className="text-xs text-[var(--color-ink-muted-dark)]">
                          {b.pickup_datetime.replace("T", " ")} {b.flight_number ? `· Flight ${b.flight_number}` : ""}
                        </p>
                        {b.notes && <p className="mt-1 text-xs text-[var(--color-ink-secondary-dark)]">{b.notes}</p>}
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-[var(--color-ink-light)]">{b.vehicle_name}</p>
                        <p className="text-xs text-[var(--color-ink-muted-dark)]">
                          {b.passengers} pax · {b.luggage} bags
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <select
                          value={b.status}
                          onChange={(e) => updateStatus("booking", b.id, e.target.value as RequestStatus)}
                          className="border border-white/20 bg-[var(--color-ink)] px-2.5 py-1.5 text-xs uppercase tracking-wider text-[var(--color-ink-light)]"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => deleteBookingRow(b.id)}
                          aria-label={`Delete booking ${b.id}`}
                          className="p-2 text-[var(--color-ink-muted-dark)] hover:text-[var(--color-error-text)]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Corporate Tab */}
        {tab === "corporate" && (
          <div className="mt-6 overflow-x-auto border border-white/15 bg-[var(--color-ink-elevated)]">
            {data.corporate.length === 0 ? (
              <p className="p-8 text-sm text-[var(--color-ink-muted-dark)]">No corporate enquiries yet.</p>
            ) : (
              <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    <th className="px-4 py-3.5 font-medium">Received</th>
                    <th className="px-4 py-3.5 font-medium">Company</th>
                    <th className="px-4 py-3.5 font-medium">Contact</th>
                    <th className="px-4 py-3.5 font-medium">Volume & Notes</th>
                    <th className="px-4 py-3.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {data.corporate.map((c) => (
                    <tr key={c.id}>
                      <td className="px-4 py-4 text-xs text-[var(--color-ink-muted-dark)]">{c.created_at}</td>
                      <td className="px-4 py-4 font-medium text-[var(--color-ink-light)]">{c.company}</td>
                      <td className="px-4 py-4">
                        <p>{c.contact_name}</p>
                        <p className="text-xs text-[var(--color-ink-muted-dark)]">{c.work_email}</p>
                        {c.phone && <p className="text-xs text-[var(--color-ink-muted-dark)]">{c.phone}</p>}
                      </td>
                      <td className="px-4 py-4 text-xs text-[var(--color-ink-secondary-dark)]">
                        <p>{c.monthly_rides || "-"} rides/mo</p>
                        {c.requirements && <p className="mt-1">{c.requirements}</p>}
                      </td>
                      <td className="px-4 py-4">
                        <select
                          value={c.status}
                          onChange={(e) => updateStatus("corporate", c.id, e.target.value as RequestStatus)}
                          className="border border-white/20 bg-[var(--color-ink)] px-2.5 py-1.5 text-xs uppercase text-[var(--color-ink-light)]"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Concierge Contacts Tab */}
        {tab === "contacts" && (
          <div className="mt-6 overflow-x-auto border border-white/15 bg-[var(--color-ink-elevated)]">
            {data.contacts.length === 0 ? (
              <p className="p-8 text-sm text-[var(--color-ink-muted-dark)]">No concierge messages yet.</p>
            ) : (
              <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    <th className="px-4 py-3.5 font-medium">Received</th>
                    <th className="px-4 py-3.5 font-medium">Sender</th>
                    <th className="px-4 py-3.5 font-medium">Message</th>
                    <th className="px-4 py-3.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {data.contacts.map((m) => (
                    <tr key={m.id}>
                      <td className="px-4 py-4 text-xs text-[var(--color-ink-muted-dark)]">{m.created_at}</td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-[var(--color-ink-light)]">{m.full_name}</p>
                        <p className="text-xs text-[var(--color-ink-muted-dark)]">{m.email}</p>
                        {m.phone && <p className="text-xs text-[var(--color-ink-muted-dark)]">{m.phone}</p>}
                      </td>
                      <td className="px-4 py-4 text-xs text-[var(--color-ink-secondary-dark)]">{m.journey}</td>
                      <td className="px-4 py-4">
                        <select
                          value={m.status}
                          onChange={(e) => updateStatus("contact", m.id, e.target.value as RequestStatus)}
                          className="border border-white/20 bg-[var(--color-ink)] px-2.5 py-1.5 text-xs uppercase text-[var(--color-ink-light)]"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Fleet Manager Tab */}
        {tab === "fleet" && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[var(--color-ink-muted-dark)]">
                Add new cars, edit prices, upload real photos, or hide/show models. Changes publish immediately.
              </p>
              <button
                type="button"
                onClick={() => (showCarForm ? setShowCarForm(false) : startAddCar())}
                className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em]"
              >
                <Plus className="h-4 w-4" />
                {showCarForm ? "Close Form" : "Add New Car"}
              </button>
            </div>

            {fleetMessage && (
              <p className="border-l-2 border-[var(--color-accent)] pl-3 text-sm text-[var(--color-ink-secondary-dark)]">{fleetMessage}</p>
            )}

            {showCarForm && (
              <form
                onSubmit={handleSaveVehicle}
                className="grid gap-4 border border-[var(--color-accent)]/40 bg-[var(--color-ink-elevated)] p-6 sm:grid-cols-2 lg:grid-cols-4"
              >
                <div className="sm:col-span-2 lg:col-span-4 border-b border-white/10 pb-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    {editingVehicleId ? `Editing Vehicle #${editingVehicleId}` : "Add New Vehicle"}
                  </p>
                </div>

                <div className="lg:col-span-2">
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Model Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Mercedes-Benz GLS 600"
                    value={carForm.name}
                    onChange={(e) => setCarForm({ ...carForm, name: e.target.value })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Year *
                  </label>
                  <input
                    type="number"
                    required
                    value={carForm.year}
                    onChange={(e) => setCarForm({ ...carForm, year: Number(e.target.value) })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={carForm.sort_order}
                    onChange={(e) => setCarForm({ ...carForm, sort_order: Number(e.target.value) })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Category (EN)
                  </label>
                  <input
                    type="text"
                    value={carForm.category_en}
                    onChange={(e) => setCarForm({ ...carForm, category_en: e.target.value })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Category (RU)
                  </label>
                  <input
                    type="text"
                    value={carForm.category_ru}
                    onChange={(e) => setCarForm({ ...carForm, category_ru: e.target.value })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Category (KA)
                  </label>
                  <input
                    type="text"
                    value={carForm.category_ka}
                    onChange={(e) => setCarForm({ ...carForm, category_ka: e.target.value })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                      Guests
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={carForm.passengers}
                      onChange={(e) => setCarForm({ ...carForm, passengers: Number(e.target.value) })}
                      className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                      Bags
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={carForm.luggage}
                      onChange={(e) => setCarForm({ ...carForm, luggage: Number(e.target.value) })}
                      className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    TBS Airport (GEL)
                  </label>
                  <input
                    type="number"
                    value={carForm.airport_gel}
                    onChange={(e) => setCarForm({ ...carForm, airport_gel: Number(e.target.value) })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Hourly (GEL)
                  </label>
                  <input
                    type="number"
                    value={carForm.hourly_gel}
                    onChange={(e) => setCarForm({ ...carForm, hourly_gel: Number(e.target.value) })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Full Day (GEL)
                  </label>
                  <input
                    type="number"
                    value={carForm.day_gel}
                    onChange={(e) => setCarForm({ ...carForm, day_gel: Number(e.target.value) })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Extra Hour (GEL)
                  </label>
                  <input
                    type="number"
                    value={carForm.extra_hour_gel}
                    onChange={(e) => setCarForm({ ...carForm, extra_hour_gel: Number(e.target.value) })}
                    className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-4">
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Photo URL or Upload
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={carForm.image_url}
                      onChange={(e) => setCarForm({ ...carForm, image_url: e.target.value })}
                      className="h-11 flex-1 border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                    />
                    <label className="inline-flex h-11 cursor-pointer items-center gap-2 border border-[var(--color-accent)]/50 px-4 text-xs uppercase tracking-wider text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-ink)]">
                      <Upload className="h-3.5 w-3.5" />
                      {uploading ? "…" : "Upload"}
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  </div>
                </div>

                <div className="sm:col-span-2 lg:col-span-4">
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Description (English)
                  </label>
                  <textarea
                    rows={2}
                    value={carForm.description_en}
                    onChange={(e) => setCarForm({ ...carForm, description_en: e.target.value })}
                    className="w-full border border-white/15 bg-[var(--color-ink)] p-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Description (Russian)
                  </label>
                  <textarea
                    rows={2}
                    value={carForm.description_ru}
                    onChange={(e) => setCarForm({ ...carForm, description_ru: e.target.value })}
                    className="w-full border border-white/15 bg-[var(--color-ink)] p-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                    Description (Georgian)
                  </label>
                  <textarea
                    rows={2}
                    value={carForm.description_ka}
                    onChange={(e) => setCarForm({ ...carForm, description_ka: e.target.value })}
                    className="w-full border border-white/15 bg-[var(--color-ink)] p-3 text-sm text-[var(--color-ink-light)]"
                  />
                </div>

                <div className="flex flex-wrap gap-3 sm:col-span-2 lg:col-span-4">
                  <button
                    type="submit"
                    className="btn-gold inline-flex h-11 items-center gap-2 px-8 text-[11px] font-medium uppercase tracking-[0.2em]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {editingVehicleId ? "Update Vehicle" : "Save Vehicle to Showroom"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCarForm(false);
                      setEditingVehicleId(null);
                    }}
                    className="h-11 border border-white/20 px-6 text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted-dark)] hover:text-[var(--color-ink-light)]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {data.fleet.map((v) => (
                <div key={v.id} className="flex flex-col border border-white/15 bg-[var(--color-ink-elevated)]">
                  <div className="relative aspect-[16/9] bg-[var(--color-ink)]">
                    {v.image_url ? (
                      <img src={v.image_url} alt={v.name} className="h-full w-full object-cover" />
                    ) : (
                      <span className="grid h-full place-items-center text-xs text-[var(--color-ink-muted-dark)]">
                        No photo yet
                      </span>
                    )}
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest ${
                        v.is_active ? "bg-[var(--color-accent)] text-[var(--color-ink)]" : "bg-[var(--color-ink)]/90 text-[var(--color-ink-muted-dark)]"
                      }`}
                    >
                      {v.is_active ? "Active" : "Hidden"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[var(--color-accent)]">{v.year}</span>
                        <span className="text-xs text-[var(--color-ink-muted-dark)]">
                          {v.passengers} pax · {v.luggage} bags
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-2xl text-[var(--color-ink-light)]">{v.name}</h3>
                      <p className="mt-2 text-xs text-[var(--color-ink-muted-dark)]">
                        Airport {v.airport_gel} ₾ · Hour {v.hourly_gel} ₾ · Day {v.day_gel} ₾ · Extra {v.extra_hour_gel} ₾
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEditCar(v)}
                          className="inline-flex items-center gap-1.5 border border-[var(--color-accent)]/50 px-3 py-1.5 text-[10px] uppercase tracking-wider text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-ink)]"
                        >
                          <Pencil className="h-3 w-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleVehicleActive(v)}
                          className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[10px] uppercase tracking-wider text-[var(--color-ink-light)] hover:border-[var(--color-accent)]"
                        >
                          <Car className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                          {v.is_active ? "Hide" : "Show"}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeVehicle(v.id)}
                        className="inline-flex items-center gap-1 text-xs text-[var(--color-ink-muted-dark)] hover:text-[var(--color-error-text)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Site Settings Tab */}
        {tab === "settings" && settingsForm && (
          <form
            onSubmit={handleSaveSettings}
            className="mt-6 grid gap-6 border border-white/15 bg-[var(--color-ink-elevated)] p-6 sm:grid-cols-2 sm:p-8"
          >
            <div className="sm:col-span-2 flex items-center gap-3 border-b border-white/10 pb-4">
              <Settings className="h-4 w-4 text-[var(--color-accent)]" />
              <div>
                <h2 className="font-display text-2xl text-[var(--color-ink-light)]">Live Site Configuration</h2>
                <p className="text-xs text-[var(--color-ink-muted-dark)]">
                  Update contact channels, social links, booking policies, or a top announcement without editing code.
                </p>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                Public Phone Display
              </label>
              <input
                type="text"
                value={settingsForm.phone_display}
                onChange={(e) => setSettingsForm({ ...settingsForm, phone_display: e.target.value })}
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                WhatsApp Number (digits only)
              </label>
              <input
                type="text"
                value={settingsForm.whatsapp_number}
                onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp_number: e.target.value })}
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                Public Contact & Notification Email
              </label>
              <input
                type="email"
                value={settingsForm.contact_email}
                onChange={(e) => setSettingsForm({ ...settingsForm, contact_email: e.target.value })}
                placeholder="booking@primecargeo.com"
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                Instagram URL (optional)
              </label>
              <input
                type="url"
                value={settingsForm.instagram_url}
                onChange={(e) => setSettingsForm({ ...settingsForm, instagram_url: e.target.value })}
                placeholder="https://instagram.com/primecargeo"
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                TikTok URL (optional)
              </label>
              <input
                type="url"
                value={settingsForm.tiktok_url}
                onChange={(e) => setSettingsForm({ ...settingsForm, tiktok_url: e.target.value })}
                placeholder="https://tiktok.com/@primecargeo"
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                Facebook URL (optional)
              </label>
              <input
                type="url"
                value={settingsForm.facebook_url}
                onChange={(e) => setSettingsForm({ ...settingsForm, facebook_url: e.target.value })}
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                Free Cancellation Window (hours before pickup)
              </label>
              <input
                type="text"
                value={settingsForm.cancellation_hours}
                onChange={(e) => setSettingsForm({ ...settingsForm, cancellation_hours: e.target.value })}
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted-dark)]">
                Accepted Payment Methods
              </label>
              <input
                type="text"
                value={settingsForm.payment_methods}
                onChange={(e) => setSettingsForm({ ...settingsForm, payment_methods: e.target.value })}
                className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
              />
            </div>

            <div className="sm:col-span-2 border-t border-white/10 pt-5">
              <label className="flex cursor-pointer items-center gap-3 text-sm text-[var(--color-ink-light)]">
                <input
                  type="checkbox"
                  checked={settingsForm.announcement_enabled}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, announcement_enabled: e.target.checked })
                  }
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Show top announcement notice (e.g., winter Gudauri availability or holiday dispatch)</span>
              </label>

              {settingsForm.announcement_enabled && (
                <input
                  type="text"
                  value={settingsForm.announcement_text}
                  onChange={(e) => setSettingsForm({ ...settingsForm, announcement_text: e.target.value })}
                  placeholder="Gudauri & Kazbegi winter transfers open 24/7 — book in advance."
                  className="mt-3 h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)]"
                />
              )}
            </div>

            {settingsMessage && (
              <p className="sm:col-span-2 border-l-2 border-[var(--color-accent)] pl-3 text-sm text-[var(--color-ink-secondary-dark)]">
                {settingsMessage}
              </p>
            )}

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={savingSettings}
                className="btn-gold inline-flex h-11 items-center gap-2 px-8 text-[11px] font-medium uppercase tracking-[0.2em] disabled:opacity-60"
              >
                <Save className="h-3.5 w-3.5" />
                {savingSettings ? "Saving…" : "Save Site Settings"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
