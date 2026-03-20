'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { services, Service } from '@/data/services';
import { instructors, Instructor } from '@/data/instructors';

const TOTAL_STEPS = 5;

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM',
];

// Simulate some slots being unavailable
const unavailableSlots = ['9:00 AM', '1:00 PM', '5:00 PM'];

interface BookingState {
  service: Service | null;
  instructor: Instructor | null;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
}

function ProgressBar({ step }: { step: number }) {
  const pct = Math.min((step / TOTAL_STEPS) * 100, 100);
  const stepLabels = ['Service', 'Instructor', 'Date', 'Time', 'Confirm'];
  return (
    <div className="mb-10">
      <div className="flex justify-between mb-2">
        {stepLabels.map((label, i) => (
          <div key={label} className="flex flex-col items-center flex-1">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mb-1 transition-all"
              style={
                i + 1 < step
                  ? { backgroundColor: '#c9a35d', color: '#0d0804' }
                  : i + 1 === step
                  ? {
                      backgroundColor: '#f5f0e8',
                      color: '#1c1008',
                      boxShadow: '0 0 0 4px rgba(201,163,93,0.25)',
                    }
                  : {
                      backgroundColor: 'rgba(201,163,93,0.12)',
                      color: 'rgba(245,240,232,0.55)',
                    }
              }
            >
              {i + 1 < step ? '✓' : i + 1}
            </div>
            <span
              className="text-xs hidden sm:block"
              style={
                i + 1 === step
                  ? { color: '#f5f0e8', fontWeight: 500 }
                  : { color: 'rgba(245,240,232,0.55)' }
              }
            >
              {label}
            </span>
          </div>
        ))}
      </div>
      <div
        className="h-2 rounded-full overflow-hidden"
        style={{ backgroundColor: 'rgba(201,163,93,0.15)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: '#c9a35d' }}
        />
      </div>
    </div>
  );
}

function Step1({ booking, onSelect }: { booking: BookingState; onSelect: (s: Service) => void }) {
  const groupClasses = services.filter((s) => s.category === 'group');
  const privateSessions = services.filter((s) => s.category === 'private');

  return (
    <div>
      <h2
        className="text-2xl md:text-3xl mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
      >
        Choose a Service
      </h2>
      <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
        What type of session are you looking for?
      </p>

      <div className="mb-6">
        <h3
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: 'rgba(245,240,232,0.55)' }}
        >
          Group Classes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {groupClasses.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelect(s)}
              className="text-left p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md"
              style={
                booking.service?.id === s.id
                  ? { borderColor: '#c9a35d', backgroundColor: 'rgba(201,163,93,0.1)' }
                  : {
                      borderColor: 'rgba(201,163,93,0.2)',
                      backgroundColor: '#1c1008',
                    }
              }
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl">{s.icon}</span>
                <span
                  className="font-semibold"
                  style={{
                    fontFamily: 'var(--font-playfair), Georgia, serif',
                    color: '#f5f0e8',
                  }}
                >
                  {s.name}
                </span>
              </div>
              <div className="flex gap-4 text-xs" style={{ color: 'rgba(245,240,232,0.55)' }}>
                <span>{s.duration} min</span>
                <span className="font-medium" style={{ color: '#c9a35d' }}>
                  ${s.price}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: 'rgba(245,240,232,0.55)' }}
        >
          Private Sessions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {privateSessions.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelect(s)}
              className="text-left p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md"
              style={
                booking.service?.id === s.id
                  ? { borderColor: '#c9a35d', backgroundColor: 'rgba(201,163,93,0.1)' }
                  : {
                      borderColor: 'rgba(201,163,93,0.2)',
                      backgroundColor: '#1c1008',
                    }
              }
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl">{s.icon}</span>
                <span
                  className="font-semibold"
                  style={{
                    fontFamily: 'var(--font-playfair), Georgia, serif',
                    color: '#f5f0e8',
                  }}
                >
                  {s.name}
                </span>
              </div>
              <div className="flex gap-4 text-xs" style={{ color: 'rgba(245,240,232,0.55)' }}>
                <span>{s.duration} min</span>
                <span className="font-medium" style={{ color: '#c9a35d' }}>
                  ${s.price}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step2({ booking, onSelect }: { booking: BookingState; onSelect: (i: Instructor) => void }) {
  const available = booking.service
    ? instructors.filter((i) => booking.service!.instructors.includes(i.id))
    : instructors;

  return (
    <div>
      <h2
        className="text-2xl md:text-3xl mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
      >
        Choose an Instructor
      </h2>
      <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
        Select who you&apos;d like to work with for{' '}
        <strong style={{ color: '#f5f0e8' }}>{booking.service?.name}</strong>.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {available.map((instructor) => (
          <button
            key={instructor.id}
            onClick={() => onSelect(instructor)}
            className="text-left p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md"
            style={
              booking.instructor?.id === instructor.id
                ? { borderColor: '#c9a35d', backgroundColor: 'rgba(201,163,93,0.1)' }
                : {
                    borderColor: 'rgba(201,163,93,0.2)',
                    backgroundColor: '#1c1008',
                  }
            }
          >
            <div className="flex items-center gap-4 mb-3">
              <div
                className={`w-14 h-14 rounded-full ${instructor.colorClass} flex items-center justify-center text-lg font-bold flex-shrink-0`}
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                {instructor.initials}
              </div>
              <div>
                <p
                  className="font-semibold"
                  style={{
                    fontFamily: 'var(--font-playfair), Georgia, serif',
                    color: '#f5f0e8',
                  }}
                >
                  {instructor.name}
                </p>
                <p className="text-xs" style={{ color: '#c9a35d' }}>
                  {instructor.specialty}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'rgba(245,240,232,0.6)' }}>
              {instructor.bio.substring(0, 100)}...
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function Step3({ booking, onChange }: { booking: BookingState; onChange: (date: string) => void }) {
  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);

  return (
    <div>
      <h2
        className="text-2xl md:text-3xl mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
      >
        Pick a Date
      </h2>
      <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
        Choose your preferred date for the session.
      </p>
      <div className="max-w-sm">
        <label
          className="block text-sm font-medium mb-2"
          style={{ color: 'rgba(245,240,232,0.85)' }}
        >
          Session Date
        </label>
        <input
          type="date"
          value={booking.date}
          min={today}
          max={maxDate.toISOString().split('T')[0]}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 text-sm transition-colors focus:outline-none"
          style={{
            backgroundColor: '#241608',
            borderColor: 'rgba(201,163,93,0.3)',
            color: '#f5f0e8',
          }}
        />
        {booking.date && (
          <p className="mt-3 text-sm" style={{ color: '#c9a35d' }}>
            ✓ Selected:{' '}
            {new Date(booking.date + 'T12:00:00').toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        )}
      </div>
      <div
        className="mt-8 p-5 rounded-xl"
        style={{ backgroundColor: 'rgba(201,163,93,0.08)', border: '1px solid rgba(201,163,93,0.15)' }}
      >
        <h3 className="text-sm font-semibold mb-2" style={{ color: '#f5f0e8' }}>
          Good to know
        </h3>
        <ul className="text-sm space-y-1 list-disc list-inside" style={{ color: 'rgba(245,240,232,0.65)' }}>
          <li>Sessions are available Mon–Fri 7 AM–8 PM, Sat–Sun 8 AM–5 PM</li>
          <li>You'll receive a confirmation email within 24 hours</li>
          <li>Free cancellation up to 12 hours before your session</li>
        </ul>
      </div>
    </div>
  );
}

function Step4({ booking, onChange }: { booking: BookingState; onChange: (time: string) => void }) {
  return (
    <div>
      <h2
        className="text-2xl md:text-3xl mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
      >
        Pick a Time
      </h2>
      <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
        Available slots for{' '}
        <strong style={{ color: '#f5f0e8' }}>
          {booking.date
            ? new Date(booking.date + 'T12:00:00').toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })
            : 'your date'}
        </strong>
        .
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {timeSlots.map((time) => {
          const isUnavailable = unavailableSlots.includes(time);
          const isSelected = booking.time === time;
          return (
            <button
              key={time}
              disabled={isUnavailable}
              onClick={() => !isUnavailable && onChange(time)}
              className="py-3 px-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={
                isUnavailable
                  ? {
                      backgroundColor: 'rgba(201,163,93,0.05)',
                      color: 'rgba(245,240,232,0.25)',
                      cursor: 'not-allowed',
                      textDecoration: 'line-through',
                    }
                  : isSelected
                  ? { backgroundColor: '#c9a35d', color: '#0d0804' }
                  : {
                      backgroundColor: '#241608',
                      border: '2px solid rgba(201,163,93,0.25)',
                      color: '#f5f0e8',
                    }
              }
            >
              {time}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-xs" style={{ color: 'rgba(245,240,232,0.45)' }}>
        Crossed-out slots are already booked.
      </p>
    </div>
  );
}

function Step5({
  booking,
  onNameChange,
  onEmailChange,
  onPhoneChange,
}: {
  booking: BookingState;
  onNameChange: (v: string) => void;
  onEmailChange: (v: string) => void;
  onPhoneChange: (v: string) => void;
}) {
  const dateStr = booking.date
    ? new Date(booking.date + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  const inputStyle = {
    backgroundColor: '#241608',
    borderColor: 'rgba(201,163,93,0.3)',
    color: '#f5f0e8',
  };

  return (
    <div>
      <h2
        className="text-2xl md:text-3xl mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
      >
        Confirm Your Booking
      </h2>
      <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
        Enter your details to complete your reservation.
      </p>

      {/* Booking summary */}
      <div
        className="rounded-2xl p-6 mb-8 space-y-3"
        style={{ backgroundColor: 'rgba(201,163,93,0.08)', border: '1px solid rgba(201,163,93,0.18)' }}
      >
        <h3
          className="text-xs font-semibold uppercase tracking-wider mb-4"
          style={{ color: 'rgba(245,240,232,0.55)' }}
        >
          Booking Summary
        </h3>
        {[
          { label: 'Service', value: booking.service?.name },
          { label: 'Instructor', value: booking.instructor?.name },
          { label: 'Date', value: dateStr },
          { label: 'Time', value: booking.time },
          { label: 'Duration', value: booking.service ? `${booking.service.duration} min` : '' },
          { label: 'Price', value: booking.service ? `$${booking.service.price}` : '' },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between text-sm">
            <span style={{ color: 'rgba(245,240,232,0.55)' }}>{label}</span>
            <span className="font-medium" style={{ color: '#f5f0e8' }}>{value}</span>
          </div>
        ))}
      </div>

      {/* Contact form */}
      <div className="space-y-4">
        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'rgba(245,240,232,0.85)' }}
          >
            Full Name <span style={{ color: '#e8d5a8' }}>*</span>
          </label>
          <input
            type="text"
            value={booking.name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Jane Smith"
            className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-colors"
            style={{ ...inputStyle, '--tw-placeholder-color': 'rgba(245,240,232,0.3)' } as React.CSSProperties}
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'rgba(245,240,232,0.85)' }}
          >
            Email Address <span style={{ color: '#e8d5a8' }}>*</span>
          </label>
          <input
            type="email"
            value={booking.email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="jane@example.com"
            className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-colors"
            style={inputStyle}
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'rgba(245,240,232,0.85)' }}
          >
            Phone Number{' '}
            <span className="text-xs font-normal" style={{ color: 'rgba(245,240,232,0.45)' }}>
              (optional)
            </span>
          </label>
          <input
            type="tel"
            value={booking.phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder="(438) 828-1829"
            className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-colors"
            style={inputStyle}
          />
        </div>
      </div>
    </div>
  );
}

function Step6({ booking }: { booking: BookingState }) {
  const dateStr = booking.date
    ? new Date(booking.date + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <div className="text-center py-8">
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto mb-6 shadow-lg"
        style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
      >
        ✓
      </div>
      <h2
        className="text-3xl md:text-4xl mb-3"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
      >
        You&apos;re all set!
      </h2>
      <p className="mb-2 text-lg" style={{ color: 'rgba(245,240,232,0.7)' }}>
        Thank you, <strong style={{ color: '#f5f0e8' }}>{booking.name}</strong>!
      </p>
      <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
        A confirmation has been sent to{' '}
        <strong style={{ color: '#f5f0e8' }}>{booking.email}</strong>.
      </p>

      <div
        className="rounded-2xl p-6 max-w-sm mx-auto mb-8 text-left space-y-3"
        style={{
          backgroundColor: 'rgba(201,163,93,0.08)',
          border: '1px solid rgba(201,163,93,0.18)',
        }}
      >
        {[
          { label: 'Service', value: booking.service?.name },
          { label: 'Instructor', value: booking.instructor?.name },
          { label: 'Date', value: dateStr },
          { label: 'Time', value: booking.time },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between text-sm">
            <span style={{ color: 'rgba(245,240,232,0.55)' }}>{label}</span>
            <span className="font-medium" style={{ color: '#f5f0e8' }}>{value}</span>
          </div>
        ))}
      </div>

      <p className="text-sm mb-6" style={{ color: 'rgba(245,240,232,0.55)' }}>
        Please arrive 5–10 minutes early. Wear comfortable clothing.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="/"
          className="inline-flex items-center justify-center px-8 py-3 rounded-full font-medium transition-colors"
          style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
        >
          Back to Home
        </a>
        <a
          href="/schedule"
          className="inline-flex items-center justify-center border-2 px-8 py-3 rounded-full font-medium transition-all"
          style={{ borderColor: '#c9a35d', color: '#c9a35d' }}
        >
          View Schedule
        </a>
      </div>
    </div>
  );
}

function BookForm() {
  const searchParams = useSearchParams();
  const preselectedServiceId = searchParams.get('service');

  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<BookingState>({
    service: preselectedServiceId
      ? services.find((s) => s.id === preselectedServiceId) ?? null
      : null,
    instructor: null,
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const canAdvance = () => {
    if (step === 1) return booking.service !== null;
    if (step === 2) return booking.instructor !== null;
    if (step === 3) return booking.date !== '';
    if (step === 4) return booking.time !== '';
    if (step === 5) return booking.name.trim() !== '' && booking.email.trim() !== '';
    return false;
  };

  const handleConfirmBooking = async () => {
    if (!canAdvance()) return;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const dateStr = booking.date
        ? new Date(booking.date + 'T12:00:00').toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
        : booking.date;

      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: booking.name,
          email: booking.email,
          phone: booking.phone || undefined,
          service: booking.service?.name ?? '',
          instructor: booking.instructor?.name ?? '',
          date: dateStr,
          time: booking.time,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error ?? 'Something went wrong. Please try again.');
      }

      setStep((s) => s + 1);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (step === TOTAL_STEPS) {
      handleConfirmBooking();
    } else if (canAdvance()) {
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  // If service was preselected and we're on step 1, auto-advance
  useEffect(() => {
    if (preselectedServiceId && booking.service && step === 1) {
      setStep(2);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {step <= TOTAL_STEPS && <ProgressBar step={step} />}

      <div
        className="rounded-2xl p-6 md:p-10"
        style={{
          backgroundColor: '#241608',
          border: '1px solid rgba(201,163,93,0.18)',
        }}
      >
        {step === 1 && (
          <Step1 booking={booking} onSelect={(s) => setBooking({ ...booking, service: s, instructor: null })} />
        )}
        {step === 2 && (
          <Step2 booking={booking} onSelect={(i) => setBooking({ ...booking, instructor: i })} />
        )}
        {step === 3 && (
          <Step3 booking={booking} onChange={(date) => setBooking({ ...booking, date, time: '' })} />
        )}
        {step === 4 && (
          <Step4 booking={booking} onChange={(time) => setBooking({ ...booking, time })} />
        )}
        {step === 5 && (
          <Step5
            booking={booking}
            onNameChange={(name) => setBooking({ ...booking, name })}
            onEmailChange={(email) => setBooking({ ...booking, email })}
            onPhoneChange={(phone) => setBooking({ ...booking, phone })}
          />
        )}
        {step === 6 && <Step6 booking={booking} />}

        {step <= TOTAL_STEPS && (
          <div
            className="mt-10 pt-6"
            style={{ borderTop: '1px solid rgba(201,163,93,0.15)' }}
          >
            {submitError && (
              <div
                className="mb-4 px-4 py-3 rounded-xl text-sm"
                style={{
                  backgroundColor: 'rgba(220,38,38,0.12)',
                  border: '1px solid rgba(220,38,38,0.3)',
                  color: '#fca5a5',
                }}
              >
                {submitError}
              </div>
            )}
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                disabled={step === 1 || isSubmitting}
                className="px-6 py-2.5 rounded-full text-sm font-medium border-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  borderColor: 'rgba(201,163,93,0.3)',
                  color: 'rgba(245,240,232,0.65)',
                }}
              >
                ← Back
              </button>
              <button
                onClick={handleNext}
                disabled={!canAdvance() || isSubmitting}
                className="px-8 py-2.5 rounded-full text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
              >
                {step === TOTAL_STEPS
                  ? isSubmitting
                    ? 'Sending confirmation...'
                    : 'Confirm Booking'
                  : 'Next →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#1c1008' }}>
      {/* Header */}
      <section className="py-14 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#150e06' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#c9a35d' }}
          >
            Reserve Your Spot
          </p>
          <h1
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
          >
            Book a Session
          </h1>
          <p className="text-lg max-w-md mx-auto" style={{ color: 'rgba(245,240,232,0.7)' }}>
            Follow the steps below to reserve your class or private session.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="py-20 text-center" style={{ color: 'rgba(245,240,232,0.55)' }}>
            Loading...
          </div>
        }
      >
        <BookForm />
      </Suspense>
    </div>
  );
}
