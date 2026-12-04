import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpDown,
  Calendar,
  Check,
  Clock,
  Copy,
  Minus,
  Phone,
  Plus,
  User,
} from 'lucide-react';
import {
  TRANSLATIONS,
  VEHICLE_OPTIONS,
  WHATSAPP_NUMBER,
  type Language,
  type TripType,
  type VehicleId,
} from '../i18n/translations';
import { VehicleIcon, WhatsAppIcon } from './VehicleIcons';

interface BookingFormProps {
  language: Language;
}

interface FormState {
  tripType: TripType;
  pickupLocation: string;
  destination: string;
  travelDate: string;
  travelTime: string;
  returnDate: string;
  passengers: number;
  vehicleType: VehicleId;
  customerName: string;
  mobileNumber: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingForm({ language }: BookingFormProps) {
  const t = TRANSLATIONS[language];
  const todayStr = useMemo(() => getTodayDateString(), []);

  const [form, setForm] = useState<FormState>({
    tripType: 'one-way',
    pickupLocation: '',
    destination: '',
    travelDate: todayStr,
    travelTime: '',
    returnDate: '',
    passengers: 1,
    vehicleType: 'sedan',
    customerName: '',
    mobileNumber: '',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const pickupRef = useRef<HTMLInputElement>(null);
  const destinationRef = useRef<HTMLInputElement>(null);
  const travelDateRef = useRef<HTMLInputElement>(null);
  const travelTimeRef = useRef<HTMLInputElement>(null);
  const returnDateRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submittedWhatsAppUrl) {
      setSubmittedWhatsAppUrl(null);
    }
  };

  const handleTripTypeChange = (type: TripType) => {
    setForm((prev) => ({
      ...prev,
      tripType: type,
      returnDate: type === 'one-way' ? '' : prev.returnDate,
    }));
    if (type === 'one-way' && errors.returnDate) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.returnDate;
        return next;
      });
    }
    if (submittedWhatsAppUrl) {
      setSubmittedWhatsAppUrl(null);
    }
  };

  const handleSwapLocations = () => {
    setForm((prev) => ({
      ...prev,
      pickupLocation: prev.destination,
      destination: prev.pickupLocation,
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.pickupLocation;
      delete next.destination;
      return next;
    });
    if (submittedWhatsAppUrl) {
      setSubmittedWhatsAppUrl(null);
    }
  };

  const handlePassengerStep = (delta: number) => {
    setForm((prev) => {
      const nextCount = Math.min(12, Math.max(1, prev.passengers + delta));
      let nextVehicle = prev.vehicleType;
      if (
        nextCount > 6 &&
        (prev.vehicleType === 'sedan' || prev.vehicleType === 'suv' || prev.vehicleType === 'executive')
      ) {
        nextVehicle = 'van';
      } else if (nextCount > 4 && (prev.vehicleType === 'sedan' || prev.vehicleType === 'executive')) {
        nextVehicle = 'suv';
      }
      return { ...prev, passengers: nextCount, vehicleType: nextVehicle };
    });
    if (submittedWhatsAppUrl) {
      setSubmittedWhatsAppUrl(null);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.pickupLocation.trim()) {
      nextErrors.pickupLocation = t.errors.pickupRequired;
    }
    if (!form.destination.trim()) {
      nextErrors.destination = t.errors.destinationRequired;
    }
    if (!form.travelDate) {
      nextErrors.travelDate = t.errors.travelDateRequired;
    }
    if (!form.travelTime) {
      nextErrors.travelTime = t.errors.travelTimeRequired;
    }
    if (form.tripType === 'round-trip') {
      if (!form.returnDate) {
        nextErrors.returnDate = t.errors.returnDateRequired;
      } else if (form.travelDate && form.returnDate < form.travelDate) {
        nextErrors.returnDate = t.errors.returnDateBeforeTravel;
      }
    }
    if (!form.customerName.trim()) {
      nextErrors.customerName = t.errors.nameRequired;
    }

    const rawPhone = form.mobileNumber.trim();
    const digitsOnly = rawPhone.replace(/\D/g, '');
    const hasInvalidChars = /[^0-9+\s()-]/.test(rawPhone);
    if (!rawPhone) {
      nextErrors.mobileNumber = t.errors.mobileRequired;
    } else if (hasInvalidChars || digitsOnly.length < 8 || digitsOnly.length > 15) {
      nextErrors.mobileNumber = t.errors.mobileInvalid;
    }

    return nextErrors;
  };

  const focusFirstError = (validationErrors: FormErrors) => {
    if (validationErrors.pickupLocation) pickupRef.current?.focus();
    else if (validationErrors.destination) destinationRef.current?.focus();
    else if (validationErrors.travelDate) travelDateRef.current?.focus();
    else if (validationErrors.travelTime) travelTimeRef.current?.focus();
    else if (validationErrors.returnDate) returnDateRef.current?.focus();
    else if (validationErrors.customerName) nameRef.current?.focus();
    else if (validationErrors.mobileNumber) mobileRef.current?.focus();
  };

  const buildWhatsAppMessage = (): string => {
    const w = t.whatsappMessage;
    const tripLabel = form.tripType === 'one-way' ? t.oneWay : t.roundTrip;
    const vehicleLabel = t.vehicles[form.vehicleType].name;
    const passengerWord = form.passengers === 1 ? t.passengerSingular : t.passengerPlural;

    const lines: string[] = [
      `*${w.header}*`,
      '',
      `• *${w.tripType}:* ${tripLabel}`,
      `• *${w.pickup}:* ${form.pickupLocation.trim()}`,
      `• *${w.destination}:* ${form.destination.trim()}`,
      `• *${w.travelDate}:* ${form.travelDate}`,
      `• *${w.travelTime}:* ${form.travelTime}`,
    ];

    if (form.tripType === 'round-trip' && form.returnDate) {
      lines.push(`• *${w.returnDate}:* ${form.returnDate}`);
    }

    lines.push(
      `• *${w.passengers}:* ${form.passengers} ${passengerWord}`,
      `• *${w.vehicle}:* ${vehicleLabel}`,
      `• *${w.name}:* ${form.customerName.trim()}`,
      `• *${w.mobile}:* ${form.mobileNumber.trim()}`
    );

    if (form.notes.trim()) {
      lines.push(`• *${w.notes}:* ${form.notes.trim()}`);
    }

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstError(validationErrors);
      return;
    }

    setErrors({});
    const message = buildWhatsAppMessage();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setPreparedMessage(message);
    setSubmittedWhatsAppUrl(url);
    setCopied(false);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'w-full rounded-xl border bg-slate-50/40 px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 transition-all duration-150 focus:bg-white focus:outline-none focus:ring-3';
  const validBorderClass =
    'border-slate-200 hover:border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/15';
  const errorBorderClass =
    'border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500/15';

  return (
    <section
      aria-labelledby="booking-form-heading"
      className="rounded-3xl border border-emerald-950/10 bg-white p-5 sm:p-8 shadow-xl shadow-emerald-950/[0.04]"
    >
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2
            id="booking-form-heading"
            className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
          >
            {t.formTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{t.formSubtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Trip Type Segmented Control */}
        <div>
          <span className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
            {t.tripTypeLabel}
          </span>
          <div
            role="radiogroup"
            aria-label={t.tripTypeLabel}
            className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100/90 p-1"
          >
            <button
              type="button"
              role="radio"
              aria-checked={form.tripType === 'one-way'}
              onClick={() => handleTripTypeChange('one-way')}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                form.tripType === 'one-way'
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-900/5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowRight
                className={`h-4 w-4 shrink-0 rtl:rotate-180 ${
                  form.tripType === 'one-way' ? 'text-emerald-700' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <span>{t.oneWay}</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={form.tripType === 'round-trip'}
              onClick={() => handleTripTypeChange('round-trip')}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                form.tripType === 'round-trip'
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-900/5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowLeftRight
                className={`h-4 w-4 shrink-0 ${
                  form.tripType === 'round-trip' ? 'text-emerald-700' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <span>{t.roundTrip}</span>
            </button>
          </div>
        </div>

        {/* Route Inputs with Connected Visual Track */}
        <div className="relative space-y-3.5">
          {/* Pickup */}
          <div>
            <label
              htmlFor="pickup-location"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              {t.pickupLabel} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 start-3.5 -translate-y-1/2 flex h-5 w-5 items-center justify-center"
              >
                <span className="h-3 w-3 rounded-full border-[2.5px] border-emerald-600 bg-white" />
              </span>
              <input
                ref={pickupRef}
                id="pickup-location"
                type="text"
                value={form.pickupLocation}
                onChange={(e) => updateField('pickupLocation', e.target.value)}
                placeholder={t.pickupPlaceholder}
                aria-invalid={Boolean(errors.pickupLocation)}
                aria-describedby={errors.pickupLocation ? 'pickup-error' : undefined}
                className={`${inputBaseClass} min-h-[48px] ps-10 pe-12 ${
                  errors.pickupLocation ? errorBorderClass : validBorderClass
                }`}
              />
              <button
                type="button"
                onClick={handleSwapLocations}
                aria-label={t.swapLocationsAria}
                title={t.swapLocationsAria}
                className="absolute top-1/2 end-2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer"
              >
                <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {errors.pickupLocation && (
              <p
                id="pickup-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.pickupLocation}</span>
              </p>
            )}
          </div>

          {/* Destination */}
          <div>
            <label
              htmlFor="destination"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              {t.destinationLabel} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 start-3.5 -translate-y-1/2 flex h-5 w-5 items-center justify-center"
              >
                <span className="h-3 w-3 rounded-[3px] bg-[#064E3B]" />
              </span>
              <input
                ref={destinationRef}
                id="destination"
                type="text"
                value={form.destination}
                onChange={(e) => updateField('destination', e.target.value)}
                placeholder={t.destinationPlaceholder}
                aria-invalid={Boolean(errors.destination)}
                aria-describedby={errors.destination ? 'destination-error' : undefined}
                className={`${inputBaseClass} min-h-[48px] ps-10 ${
                  errors.destination ? errorBorderClass : validBorderClass
                }`}
              />
            </div>
            {errors.destination && (
              <p
                id="destination-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.destination}</span>
              </p>
            )}
          </div>
        </div>

        {/* Schedule: Date & Time (+ Conditional Return Date) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="travel-date"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800"
            >
              <Calendar className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              <span>
                {t.travelDateLabel} <span className="text-red-500">*</span>
              </span>
            </label>
            <input
              ref={travelDateRef}
              id="travel-date"
              type="date"
              min={todayStr}
              value={form.travelDate}
              onChange={(e) => updateField('travelDate', e.target.value)}
              aria-invalid={Boolean(errors.travelDate)}
              aria-describedby={errors.travelDate ? 'travel-date-error' : undefined}
              className={`${inputBaseClass} tabular-nums min-h-[48px] ${
                errors.travelDate ? errorBorderClass : validBorderClass
              }`}
            />
            {errors.travelDate && (
              <p
                id="travel-date-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.travelDate}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="travel-time"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800"
            >
              <Clock className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              <span>
                {t.travelTimeLabel} <span className="text-red-500">*</span>
              </span>
            </label>
            <input
              ref={travelTimeRef}
              id="travel-time"
              type="time"
              value={form.travelTime}
              onChange={(e) => updateField('travelTime', e.target.value)}
              aria-invalid={Boolean(errors.travelTime)}
              aria-describedby={errors.travelTime ? 'travel-time-error' : undefined}
              className={`${inputBaseClass} tabular-nums min-h-[48px] ${
                errors.travelTime ? errorBorderClass : validBorderClass
              }`}
            />
            {errors.travelTime && (
              <p
                id="travel-time-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.travelTime}</span>
              </p>
            )}
          </div>
        </div>

        {/* Conditional Return Date */}
        {form.tripType === 'round-trip' && (
          <div>
            <label
              htmlFor="return-date"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800"
            >
              <Calendar className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>
                {t.returnDateLabel} <span className="text-red-500">*</span>
              </span>
            </label>
            <input
              ref={returnDateRef}
              id="return-date"
              type="date"
              min={form.travelDate || todayStr}
              value={form.returnDate}
              onChange={(e) => updateField('returnDate', e.target.value)}
              aria-invalid={Boolean(errors.returnDate)}
              aria-describedby={errors.returnDate ? 'return-date-error' : undefined}
              className={`${inputBaseClass} tabular-nums min-h-[48px] ${
                errors.returnDate ? errorBorderClass : validBorderClass
              }`}
            />
            {errors.returnDate && (
              <p
                id="return-date-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.returnDate}</span>
              </p>
            )}
          </div>
        )}

        {/* Divider */}
        <div className="border-t border-slate-100 pt-5 space-y-5">
          {/* Passengers Row (Clean inline hairline layout, no nested box) */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="block text-sm font-semibold text-slate-800">
                {t.passengersLabel} <span className="text-red-500">*</span>
              </span>
              <span className="text-xs text-slate-500 tabular-nums">
                {form.passengers}{' '}
                {form.passengers === 1 ? t.passengerSingular : t.passengerPlural}
              </span>
            </div>

            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50/50 p-1">
              <button
                type="button"
                onClick={() => handlePassengerStep(-1)}
                disabled={form.passengers <= 1}
                aria-label={t.decreasePassengersAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-700 shadow-2xs transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                className="w-11 text-center text-base font-bold text-slate-900 tabular-nums"
                aria-live="polite"
              >
                {form.passengers}
              </span>
              <button
                type="button"
                onClick={() => handlePassengerStep(1)}
                disabled={form.passengers >= 12}
                aria-label={t.increasePassengersAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-700 shadow-2xs transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Vehicle Selection */}
          <div>
            <span className="mb-2.5 block text-sm font-semibold text-slate-800">
              {t.vehicleLabel} <span className="text-red-500">*</span>
            </span>
            <div
              role="radiogroup"
              aria-label={t.vehicleLabel}
              className="grid grid-cols-2 gap-3"
            >
              {VEHICLE_OPTIONS.map((option) => {
                const selected = form.vehicleType === option.id;
                const copy = t.vehicles[option.id];
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => updateField('vehicleType', option.id)}
                    className={`relative flex flex-col items-start gap-2 rounded-xl border p-3.5 sm:p-4 text-start transition-all duration-150 cursor-pointer ${
                      selected
                        ? 'border-emerald-600 bg-emerald-50/45 text-slate-900 ring-1 ring-emerald-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-600/40 hover:bg-emerald-50/20'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <VehicleIcon
                        type={option.id}
                        className={`h-7 w-11 ${selected ? 'text-emerald-700' : 'text-slate-600'}`}
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                          selected
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3 stroke-[2.75]" />}
                      </span>
                    </div>
                    <div>
                      <span className="block text-sm font-semibold text-slate-900 leading-snug">
                        {copy.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500 tabular-nums">
                        {copy.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div className="border-t border-slate-100 pt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="customer-name"
                className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800"
              >
                <User className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span>
                  {t.customerNameLabel} <span className="text-red-500">*</span>
                </span>
              </label>
              <input
                ref={nameRef}
                id="customer-name"
                type="text"
                autoComplete="name"
                value={form.customerName}
                onChange={(e) => updateField('customerName', e.target.value)}
                placeholder={t.customerNamePlaceholder}
                aria-invalid={Boolean(errors.customerName)}
                aria-describedby={errors.customerName ? 'name-error' : undefined}
                className={`${inputBaseClass} min-h-[48px] ${
                  errors.customerName ? errorBorderClass : validBorderClass
                }`}
              />
              {errors.customerName && (
                <p
                  id="name-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.customerName}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="mobile-number"
                className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800"
              >
                <Phone className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span>
                  {t.mobileLabel} <span className="text-red-500">*</span>
                </span>
              </label>
              <input
                ref={mobileRef}
                id="mobile-number"
                type="tel"
                dir="ltr"
                autoComplete="tel"
                value={form.mobileNumber}
                onChange={(e) => updateField('mobileNumber', e.target.value)}
                placeholder={t.mobilePlaceholder}
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={errors.mobileNumber ? 'mobile-error' : undefined}
                className={`${inputBaseClass} tabular-nums min-h-[48px] ${
                  language === 'ar' ? 'text-right' : 'text-left'
                } ${errors.mobileNumber ? errorBorderClass : validBorderClass}`}
              />
              {errors.mobileNumber && (
                <p
                  id="mobile-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.mobileNumber}</span>
                </p>
              )}
            </div>
          </div>

          {/* Optional Notes */}
          <div>
            <label
              htmlFor="booking-notes"
              className="mb-1.5 flex items-baseline gap-1.5 text-sm font-semibold text-slate-800"
            >
              <span>{t.notesLabel}</span>
              <span className="text-xs font-normal text-slate-400">{t.notesOptional}</span>
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              value={form.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder={t.notesPlaceholder}
              className={`${inputBaseClass} resize-y ${validBorderClass}`}
            />
          </div>
        </div>

        {/* Primary WhatsApp CTA */}
        <div className="pt-1">
          <button
            type="submit"
            className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 py-3.5 text-base font-bold text-white shadow-md shadow-emerald-600/20 transition-all duration-150 hover:bg-[#15803D] hover:-translate-y-0.5 focus:outline-none focus:ring-3 focus:ring-emerald-600/30 active:translate-y-0 active:bg-[#166534] cursor-pointer"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span className="whitespace-nowrap">{t.submitButton}</span>
          </button>
          <p className="mt-3 text-center text-xs text-slate-400">{t.requiredHint}</p>
        </div>
      </form>

      {/* Post-submit Direct WhatsApp Fallback & Message Preview */}
      {submittedWhatsAppUrl && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
              <Check className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-bold text-slate-900">{t.confirmation.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {t.confirmation.description}
              </p>

              <div className="mt-3 rounded-xl border border-emerald-200/80 bg-white/90 p-3">
                <p className="mb-1.5 text-[11px] font-semibold text-slate-500">
                  {t.confirmation.messagePreviewLabel}
                </p>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
                  {preparedMessage}
                </pre>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                <a
                  href={submittedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15803D] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{t.confirmation.openWhatsApp}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{t.confirmation.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.confirmation.copyMessage}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSubmittedWhatsAppUrl(null)}
                  className="inline-flex min-h-[42px] items-center justify-center px-2.5 py-2 text-xs font-medium text-slate-600 underline-offset-2 hover:text-slate-900 hover:underline whitespace-nowrap cursor-pointer"
                >
                  {t.confirmation.editDetails}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
