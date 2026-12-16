import React, { useMemo, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { SeoHead, trackClaruswayEvent } from "./SeoHead"
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  PhoneIcon,
  VideoCameraIcon,
  CalendarIcon,
  UsersIcon,
} from "./Icons"

// Online appointment booking (Beratung / application form) and the thank-you page.
// NOTE: availability is generated on the client (Mon–Fri, fixed slots) until the
// Zoho Bookings API is connected; the request itself is only tracked for now.

/* ---------------------------------------------------------------- shared */

const btnPrimary =
  "inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#e51a59] text-white text-sm font-medium shadow-sm hover:bg-[#c7154d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
const btnGhost =
  "inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border border-gray-200 bg-white text-sm font-medium text-[#1a1d2e] hover:border-[#e51a59] hover:text-[#e51a59] transition-colors"
const input =
  "w-full h-12 px-4 rounded-xl bg-[#f6f7fb] border border-gray-200 text-base sm:text-sm text-[#1a1d2e] placeholder:text-gray-400 focus:outline-none focus:border-[#e51a59] focus:ring-4 focus:ring-[#e51a59]/10"

export const THANK_YOU_PATH = {
  de: "/beratung/danke/",
  en: "/application-form/thank-you/",
}

const ADVISOR = {
  name: "Burhan Dogan",
  initials: "BD",
  phone: "+49 5331 9549998",
  tel: "tel:+4953319549998",
}
const DURATION = 40
const SLOTS = ["09:40", "10:20", "14:20", "15:00"] // Europe/Berlin
const CLOSED = ["12-25", "12-26", "01-01"]
const BOOKING_TZ = "Europe/Berlin"
const TIMEZONES = [
  "Europe/Berlin",
  "Europe/Istanbul",
  "Europe/London",
  "Europe/Kyiv",
]

export type Appointment = {
  start: string
  tz: string
  people: number
  name: string
  email: string
}
type ThankYouState = {
  name?: string
  appointment?: Appointment
  hint?: [string, string]
}

/* ------------------------------------------------------------ time utils */

// Minutes between a time zone's wall clock and UTC at a given instant
function tzOffset(at: Date, tz: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .formatToParts(at)
      .map((x) => [x.type, x.value]),
  )
  return (
    (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) -
      at.getTime()) /
    60000
  )
}

// A Berlin wall-clock slot on a given day → real instant
function slotInstant(day: Date, hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number)
  const guess = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), h, m)
  return new Date(guess - tzOffset(new Date(guess), BOOKING_TZ) * 60000)
}

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString()
const mmdd = (d: Date) =>
  `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`

function isBookable(d: Date) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const limit = new Date(today)
  limit.setDate(limit.getDate() + 30)
  const wd = d.getDay()
  return (
    d > today && d <= limit && wd !== 0 && wd !== 6 && !CLOSED.includes(mmdd(d))
  )
}

function formatDate(iso: string, isEn: boolean, tz: string) {
  return new Intl.DateTimeFormat(isEn ? "en-GB" : "de-DE", {
    timeZone: tz,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso))
}
function formatTime(iso: string, isEn: boolean, tz: string) {
  return new Intl.DateTimeFormat(isEn ? "en-GB" : "de-DE", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso))
}

function icsFile(a: Appointment, isEn: boolean) {
  const fmt = (d: Date) =>
    d.toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "")
  const start = new Date(a.start)
  const end = new Date(start.getTime() + DURATION * 60000)
  const title = isEn
    ? "Clarusway – free career consultation"
    : "Clarusway – kostenlose Karriereberatung"
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Clarusway//Booking//DE",
    "BEGIN:VEVENT",
    `UID:${fmt(start)}-${a.email}`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${title}`,
    "LOCATION:Zoom",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n")
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`
}

/* -------------------------------------------------------------- stepper */

function Stepper({ steps, current }: { steps: string[] current: number }) {
  return (
    <ol className="flex items-center gap-2 sm:gap-3" aria-label="Fortschritt">
      {steps.map((s, i) => {
        const done = i < current
        const active = i === current
        return (
          <li
            key={s}
            className="flex items-center gap-2 sm:gap-3 flex-1 last:flex-none min-w-0"
          >
            <span
              className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                done
                  ? "bg-[#e51a59] text-white"
                  : active
                    ? "bg-[#fde8ef] text-[#e51a59] ring-2 ring-[#e51a59]"
                    : "bg-[#f6f7fb] text-gray-400"
              }`}
            >
              {done ? <CheckCircleIcon className="w-5 h-5" /> : i + 1}
            </span>
            <span
              className={`hidden sm:block text-sm font-medium truncate ${
                active || done ? "text-[#1a1d2e]" : "text-gray-400"
              }`}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <span
                className={`flex-1 h-[2px] rounded-full min-w-4 ${
                  done ? "bg-[#e51a59]" : "bg-gray-200"
                }`}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}

/* --------------------------------------------------------- booking card */

export function AppointmentBooking({ isEn }: { isEn: boolean }) {
  const L = <T,>(de: T, en: T) => (isEn ? en : de)
  const navigate = useNavigate()
  const locale = L("de-DE", "en-GB")

  const [step, setStep] = useState(0)
  const [month, setMonth] = useState(() => {
    const d = new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const [day, setDay] = useState<Date | null>(null)
  const [slot, setSlot] = useState<string>("")
  const [tz, setTz] = useState(BOOKING_TZ)
  const [people, setPeople] = useState(1)
  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    notes: "",
    guests: "",
  })
  const [lang, setLang] = useState("")
  const [showGuests, setShowGuests] = useState(false)
  const [privacy, setPrivacy] = useState(false)
  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value })

  const weekdays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) =>
        new Intl.DateTimeFormat(locale, { weekday: "short" }).format(
          new Date(2024, 0, 1 + i),
        ),
      ),
    [locale],
  )
  const days = useMemo(() => {
    const lead = (month.getDay() + 6) % 7 // Monday first
    const total = new Date(
      month.getFullYear(),
      month.getMonth() + 1,
      0,
    ).getDate()
    const cells = Math.ceil((lead + total) / 7) * 7
    return Array.from(
      { length: cells },
      (_, i) => new Date(month.getFullYear(), month.getMonth(), i - lead + 1),
    )
  }, [month])

  const thisMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  const shiftMonth = (d: number) =>
    setMonth(new Date(month.getFullYear(), month.getMonth() + d, 1))
  const start = day && slot ? slotInstant(day, slot).toISOString() : ""

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !start ||
      !form.first.trim() ||
      !form.last.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !lang ||
      !privacy
    )
      return
    const appointment: Appointment = {
      start,
      tz,
      people,
      name: form.first.trim(),
      email: form.email.trim(),
    }
    trackClaruswayEvent("beratung_angefragt", {
      type: "booking",
      consult_lang: lang,
      lang: L("de", "en"),
    })
    navigate(L(THANK_YOU_PATH.de, THANK_YOU_PATH.en), {
      state: { name: appointment.name, appointment } satisfies ThankYouState,
    })
  }

  const iconDot =
    "relative z-10 w-9 h-9 shrink-0 rounded-full bg-white border border-gray-200 text-[#e51a59] flex items-center justify-center"
  const details: {
    icon: React.ReactNode
    label: string
    value: React.ReactNode
  }[] = [
    {
      icon: (
        <span className="w-full h-full rounded-full bg-[#fde8ef] flex items-center justify-center text-xs font-semibold">
          {ADVISOR.initials}
        </span>
      ),
      label: L("Dein Berater", "Your advisor"),
      value: ADVISOR.name,
    },
    {
      icon: <VideoCameraIcon className="w-4 h-4" />,
      label: L("Ort", "Location"),
      value: L("Videocall via Zoom", "Video call via Zoom"),
    },
    {
      icon: <ClockIcon className="w-4 h-4" />,
      label: L("Dauer", "Duration"),
      value: `${DURATION} ${L("Minuten", "minutes")}`,
    },
    {
      icon: <GlobeIcon />,
      label: L("Zeitzone", "Timezone"),
      value: (
        <select
          value={tz}
          onChange={(e) => setTz(e.target.value)}
          className="-ml-1 bg-transparent font-medium focus:outline-none cursor-pointer"
        >
          {TIMEZONES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      ),
    },
    {
      icon: <UsersIcon className="w-4 h-4" />,
      label: L("Teilnehmende", "People"),
      value: (
        <select
          value={people}
          onChange={(e) => setPeople(+e.target.value)}
          className="-ml-1 bg-transparent font-medium focus:outline-none cursor-pointer"
        >
          {[1, 2, 3].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? L("Person", "person") : L("Personen", "people")}
            </option>
          ))}
        </select>
      ),
    },
  ]

  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="hidden lg:block absolute -right-8 -top-8 -bottom-8 w-[42%] rounded-[40px] bg-[#fde8ef]"
      />
      <div className="relative rounded-3xl bg-white border border-gray-200/80 shadow-[0_24px_60px_rgba(26,29,46,0.08)] overflow-hidden">
        <div className="px-5 sm:px-8 py-5 border-b border-gray-100">
          <Stepper
            steps={L(["Datum & Uhrzeit", "Deine Angaben", "Bestätigung"], [
              "Date & time",
              "Your details",
              "Confirmation",
            ])}
            current={step}
          />
        </div>

        <div className="grid lg:grid-cols-[300px_minmax(0,1fr)]">
          {/* Meeting details — connected icon timeline */}
          <aside className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gray-100">
            <h3 className="text-lg font-semibold leading-snug mb-6">
              {L("Kostenlose Karriereberatung", "Free career consultation")}
            </h3>
            <ul className="relative space-y-5 before:absolute before:left-[18px] before:top-4 before:bottom-4 before:border-l before:border-dashed before:border-gray-300">
              {details.map((d) => (
                <li key={d.label} className="flex items-center gap-3 text-sm">
                  <span className={iconDot}>{d.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-xs text-gray-400">
                      {d.label}
                    </span>
                    <span className="block font-medium text-[#1a1d2e] truncate">
                      {d.value}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            {start && (
              <div className="mt-7 rounded-2xl bg-[#fff8f9] border border-[#fde8ef] p-4 text-sm">
                <p className="text-xs text-[#e51a59] font-medium mb-1">
                  {L("Dein Termin", "Your appointment")}
                </p>
                <p className="font-semibold">{formatDate(start, isEn, tz)}</p>
                <p className="text-gray-600">
                  {formatTime(start, isEn, tz)} {L("Uhr", "")}
                </p>
              </div>
            )}
            <a
              href={ADVISOR.tel}
              className="mt-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#e51a59]"
            >
              <PhoneIcon className="w-4 h-4 text-[#e51a59]" />
              {ADVISOR.phone}
            </a>
          </aside>

          <div className="p-6 sm:p-8 flex flex-col">
            {step === 0 ? (
              <>
                <div className="flex items-center justify-between mb-5">
                  <button
                    type="button"
                    onClick={() => shiftMonth(-1)}
                    disabled={month <= thisMonth}
                    aria-label={L("Vorheriger Monat", "Previous month")}
                    className={navBtn}
                  >
                    <ArrowRightIcon className="w-4 h-4 rotate-180" />
                  </button>
                  <p className="font-semibold capitalize">
                    {new Intl.DateTimeFormat(locale, {
                      month: "long",
                      year: "numeric",
                    }).format(month)}
                  </p>
                  <button
                    type="button"
                    onClick={() => shiftMonth(1)}
                    aria-label={L("Nächster Monat", "Next month")}
                    className={navBtn}
                  >
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-[minmax(0,1fr)_170px] gap-4">
                  <div className="rounded-2xl border border-gray-200/80 p-3 sm:p-4">
                    <div className="grid grid-cols-7 gap-y-1.5 place-items-center">
                      {weekdays.map((w) => (
                        <span
                          key={w}
                          className="text-xs font-medium text-gray-400 py-1.5"
                        >
                          {w}
                        </span>
                      ))}
                      {days.map((d) => {
                        const inMonth = d.getMonth() === month.getMonth()
                        const open = inMonth && isBookable(d)
                        const on = !!day && sameDay(d, day)
                        const today = sameDay(d, new Date())
                        return (
                          <button
                            key={d.toISOString()}
                            type="button"
                            disabled={!open}
                            onClick={() => {
                              setDay(d)
                              setSlot("")
                            }}
                            aria-pressed={on}
                            className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full text-sm transition-colors ${
                              on
                                ? "bg-[#e51a59] text-white font-semibold"
                                : open
                                  ? "bg-[#fde8ef] text-[#e51a59] font-semibold hover:bg-[#e51a59] hover:text-white"
                                  : today && inMonth
                                    ? "border border-gray-300 text-gray-500"
                                    : inMonth
                                      ? "text-gray-400 cursor-default"
                                      : "text-gray-200 cursor-default"
                            }`}
                          >
                            {d.getDate()}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-200/80 p-3 sm:p-4">
                    <p className="text-sm font-semibold mb-3">
                      {L("Uhrzeit wählen", "Select time")}
                    </p>
                    {day ? (
                      <div className="grid grid-cols-2 md:grid-cols-1 gap-2 md:max-h-[300px] md:overflow-y-auto md:pr-1">
                        {SLOTS.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSlot(s)}
                            aria-pressed={slot === s}
                            className={`h-10 rounded-xl border text-sm font-medium transition-colors ${
                              slot === s
                                ? "bg-[#e51a59] border-[#e51a59] text-white"
                                : "border-gray-200 text-[#1a1d2e] hover:border-[#e51a59] hover:text-[#e51a59]"
                            }`}
                          >
                            {formatTime(
                              slotInstant(day, s).toISOString(),
                              isEn,
                              tz,
                            )}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {L(
                          "Wähle zuerst einen markierten Tag.",
                          "Pick a highlighted day first.",
                        )}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex justify-end mt-auto pt-6">
                  <button
                    type="button"
                    disabled={!start}
                    onClick={() => setStep(1)}
                    className={btnPrimary}
                  >
                    {L("Weiter", "Next")} <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">
                    {L("Deine Angaben", "Your information")}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {formatDate(start, isEn, tz)} ·{" "}
                    {formatTime(start, isEn, tz)}
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="text-xs font-medium">
                    {L("Vorname *", "First name *")}
                    <input
                      required
                      autoComplete="given-name"
                      value={form.first}
                      onChange={set("first")}
                      className={`${input} mt-1.5`}
                    />
                  </label>
                  <label className="text-xs font-medium">
                    {L("Nachname *", "Last name *")}
                    <input
                      required
                      autoComplete="family-name"
                      value={form.last}
                      onChange={set("last")}
                      className={`${input} mt-1.5`}
                    />
                  </label>
                  <label className="text-xs font-medium">
                    {L("E-Mail *", "Email *")}
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={set("email")}
                      placeholder="name@example.com"
                      className={`${input} mt-1.5`}
                    />
                  </label>
                  <label className="text-xs font-medium">
                    {L("Telefon *", "Phone number *")}
                    <input
                      required
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      placeholder="+49 ..."
                      className={`${input} mt-1.5`}
                    />
                  </label>
                </div>
                <fieldset>
                  <legend className="text-xs font-medium mb-1.5">
                    {L(
                      "In welcher Sprache möchtest du das Gespräch führen? *",
                      "In which language would you prefer to hold the meeting? *",
                    )}
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {L(["Deutsch", "Englisch", "Türkisch"], [
                      "English",
                      "German",
                      "Turkish",
                    ]).map((l) => (
                      <label
                        key={l}
                        className={`h-11 rounded-xl border flex items-center justify-center text-sm font-medium cursor-pointer transition-colors ${
                          lang === l
                            ? "border-[#e51a59] bg-[#fff8f9] text-[#e51a59]"
                            : "border-gray-200 hover:border-[#e51a59]/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="booking-lang"
                          required
                          className="sr-only"
                          checked={lang === l}
                          onChange={() => setLang(l)}
                        />
                        {l}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="block text-xs font-medium">
                  {L("Weitere Hinweise", "Additional notes")}
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={set("notes")}
                    placeholder={L(
                      "Z. B. dein Termin bei der Agentur für Arbeit",
                      "E.g. your appointment at the Agentur für Arbeit",
                    )}
                    className={`${input} h-auto py-3 mt-1.5`}
                  />
                </label>
                {showGuests ? (
                  <label className="block text-xs font-medium">
                    {L(
                      "Gäste (E-Mail, durch Komma getrennt)",
                      "Guests (emails, comma-separated)",
                    )}
                    <input
                      value={form.guests}
                      onChange={set("guests")}
                      className={`${input} mt-1.5`}
                    />
                  </label>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowGuests(true)}
                    className="text-sm font-medium text-[#e51a59] hover:underline"
                  >
                    + {L("Gäste hinzufügen", "Add guests")}
                  </button>
                )}
                <label className="flex gap-3 text-xs text-gray-600 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={privacy}
                    onChange={(e) => setPrivacy(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#e51a59] shrink-0"
                  />
                  <span>
                    {L(
                      "Ich stimme der Verarbeitung meiner Daten gemäß der ",
                      "I agree to the processing of my data according to the ",
                    )}
                    <Link
                      to={L("/datenschutz/", "/privacy-policy/")}
                      className="text-[#e51a59] underline"
                    >
                      {L("Datenschutzerklärung", "privacy policy")}
                    </Link>
                    {L(" zu. *", ". *")}
                  </span>
                </label>
                <div className="flex justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className={btnGhost}
                  >
                    {L("Zurück", "Back")}
                  </button>
                  <button type="submit" className={btnPrimary}>
                    {L("Termin bestätigen", "Confirm appointment")}{" "}
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const navBtn =
  "w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#e51a59] hover:text-[#e51a59] disabled:opacity-30 disabled:pointer-events-none"

const GlobeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    className="w-4 h-4"
    aria-hidden="true"
  >
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
    <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
  </svg>
)

/* ----------------------------------------------------------- thank you */

export function BookingThankYou({ isEn }: { isEn: boolean }) {
  const L = <T,>(de: T, en: T) => (isEn ? en : de)
  const state = (useLocation().state ?? {}) as ThankYouState
  const a = state.appointment

  const milestones = [
    {
      t: L("Anfrage erhalten", "Request received"),
      d: L(
        "Deine Daten sind bei uns angekommen.",
        "Your details have reached us.",
      ),
    },
    a
      ? {
          t: L("Termin gebucht", "Appointment booked"),
          d: `${formatDate(a.start, isEn, a.tz)}, ${formatTime(a.start, isEn, a.tz)}`,
        }
      : {
          t: L("Rückruf innerhalb von 24 Std.", "Call back within 24 h"),
          d: L(
            "Unsere Studienberatung meldet sich telefonisch, um deinen Termin zu vereinbaren.",
            "Our advisors will call you to arrange your appointment.",
          ),
        },
    {
      t: L("Beratungsgespräch via Zoom", "Consultation via Zoom"),
      d: L(
        `${DURATION} Minuten 1:1 – wir prüfen deine Förderung und dein Ziel.`,
        `${DURATION} minutes 1-on-1 – we check your funding and your goal.`,
      ),
    },
    {
      t: L("Maßnahmeangebot in 24 Std.", "Course offer within 24 h"),
      d: L(
        "Dein offizielles Angebot mit AZAV-Maßnahmenummer für die Agentur für Arbeit oder das Jobcenter.",
        "Your official offer with AZAV course number for the Agentur für Arbeit or Jobcenter.",
      ),
    },
    {
      t: L("Kursstart", "Course start"),
      d: L(
        "Mit Bildungsgutschein oder AVGS startest du in deine IT-Karriere.",
        "With your voucher you start your IT career.",
      ),
    },
  ]
  const current = a ? 2 : 1

  return (
    <div className="bg-[#f6f7fb] text-[#1a1d2e]">
      <SeoHead
        title={L("Vielen Dank | Clarusway", "Thank you | Clarusway")}
        description={L(
          "Deine Anfrage ist bei Clarusway eingegangen.",
          "Your request has reached Clarusway.",
        )}
        path={L(THANK_YOU_PATH.de, THANK_YOU_PATH.en)}
        noindex
      />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <header className="text-center max-w-2xl mx-auto mb-12">
          <span className="w-16 h-16 rounded-full bg-[#fde8ef] text-[#e51a59] flex items-center justify-center mx-auto mb-6">
            <CheckCircleIcon className="w-8 h-8" />
          </span>
          <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] mb-4">
            {state.name
              ? L(`Danke, ${state.name}!`, `Thank you, ${state.name}!`)
              : L(
                  "Vielen Dank für deine Anfrage!",
                  "Thank you for your request!",
                )}
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            {a
              ? L(
                  "Dein Termin ist eingetragen. Den Zoom-Link schicken wir dir per E-Mail – bitte halte auch dein Telefon bereit.",
                  "Your appointment is booked. We'll email you the Zoom link – please also keep your phone at hand.",
                )
              : L(
                  "Wir melden uns innerhalb von 24 Stunden, um dein persönliches Beratungsgespräch zu vereinbaren. Bitte sei in den nächsten Stunden telefonisch erreichbar.",
                  "We'll get back to you within 24 hours to arrange your personal consultation. Please make sure you can be reached by phone over the next few hours.",
                )}
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <ol className="lg:col-span-7 rounded-3xl bg-white border border-gray-200/80 p-6 sm:p-8">
            <li className="text-xs font-medium uppercase tracking-widest text-[#e51a59] mb-6 list-none">
              {L("Dein Weg in die IT", "Your way into IT")}
            </li>
            {milestones.map((m, i) => {
              const done = i < current
              const active = i === current
              return (
                <li key={m.t} className="relative flex gap-4 pb-7 last:pb-0">
                  {i < milestones.length - 1 && (
                    <span
                      className={`absolute left-4 top-9 bottom-1 w-[2px] -translate-x-1/2 ${
                        done ? "bg-[#e51a59]" : "bg-gray-200"
                      }`}
                    />
                  )}
                  <span
                    className={`relative w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold ${
                      done
                        ? "bg-[#e51a59] text-white"
                        : active
                          ? "bg-[#fde8ef] text-[#e51a59] ring-2 ring-[#e51a59]"
                          : "bg-[#f6f7fb] text-gray-400"
                    }`}
                  >
                    {done ? <CheckCircleIcon className="w-5 h-5" /> : i + 1}
                  </span>
                  <div className="pt-1">
                    <p
                      className={`font-semibold ${
                        done || active ? "" : "text-gray-500"
                      }`}
                    >
                      {m.t}
                      {active && (
                        <span className="ml-2 align-middle text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#fde8ef] text-[#e51a59]">
                          {L("Als Nächstes", "Next up")}
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed mt-1">
                      {m.d}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className="lg:col-span-5 space-y-6">
            {a && (
              <div className="rounded-3xl bg-white border border-gray-200/80 p-6 sm:p-7">
                <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-4">
                  {L("Dein Termin", "Your appointment")}
                </p>
                <p className="text-xl font-semibold leading-snug">
                  {formatDate(a.start, isEn, a.tz)}
                </p>
                <p className="text-gray-600 mb-5">
                  {formatTime(a.start, isEn, a.tz)} · {a.tz}
                </p>
                <ul className="space-y-2.5 text-sm text-gray-700 mb-6">
                  <li className="flex items-center gap-2.5">
                    <VideoCameraIcon className="w-4 h-4 text-[#e51a59]" />
                    Online · Zoom · {DURATION} {L("Minuten", "minutes")}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <UsersIcon className="w-4 h-4 text-[#e51a59]" />
                    {ADVISOR.name}, {L("Studienberatung", "Student advisory")}
                  </li>
                </ul>
                <a
                  href={icsFile(a, isEn)}
                  download="clarusway-beratung.ics"
                  className={`${btnGhost} w-full`}
                >
                  <CalendarIcon className="w-4 h-4" />{" "}
                  {L("Zum Kalender hinzufügen", "Add to calendar")}
                </a>
              </div>
            )}
            {state.hint && (
              <div className="rounded-3xl bg-white border border-gray-200/80 p-6 sm:p-7">
                <p className="text-xs font-medium uppercase tracking-widest text-[#e51a59] mb-2">
                  {L("Dein Förder-Check", "Your funding check")}
                </p>
                <p className="font-semibold mb-1">{state.hint[0]}</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {state.hint[1]}
                </p>
              </div>
            )}
            <div className="rounded-3xl bg-white border border-gray-200/80 p-6 sm:p-7">
              <p className="font-semibold mb-1">
                {L("Fragen bis dahin?", "Questions until then?")}
              </p>
              <p className="text-sm text-gray-600 mb-4">
                {L("Ruf uns einfach an.", "Just give us a call.")}
              </p>
              <a
                href="tel:+4921317762749"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#e51a59] hover:underline"
              >
                <PhoneIcon className="w-4 h-4" />
                +49 2131 7762749
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-12">
          <Link to="/" className={btnPrimary}>
            {L("Zur Startseite", "Back to homepage")}
          </Link>
          <Link to={L("/it-kurse/", "/it-courses/")} className={btnGhost}>
            {L("Alle IT-Kurse ansehen", "View all IT courses")}
          </Link>
        </div>
      </section>
    </div>
  )
}
