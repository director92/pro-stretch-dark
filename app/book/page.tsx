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
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mb-1 transition-all ${
                i + 1 < step
                  ? 'bg-sage text-white'
                  : i + 1 === step
                  ? 'bg-charcoal text-white ring-4 ring-charcoal/20'
                  : 'bg-cream-dark text-warm-gray'
              }`}
            >
              {i + 1 < step ? 'Ã¢Å“â€œ' : i + 1}
            </div>
            <span className={`text-xs hidden sm:block ${i + 1 === step ? 'text-charcoal font-medium' : 'text-warm-gray'}`}>
              {label}
            </span>
          </div>
        ))}
      </div>
      <div className="h-2 bg-cream-dark rounded-full overflow-hidden">
        <div
          className="h-full bg-sage rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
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
        className="text-2xl md:text-3xl text-charcoal mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        Choose a Service
      </h2>
      <p className="text-warm-gray mb-8">What type of session are you looking for?</p>

      <div className="mb-6">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-warm-gray mb-3">Group Classes</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {groupClasses.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelect(s)}
              className={`text-left p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
                booking.service?.id === s.id
                  ? 'border-sage bg-cream-dark'
                  : 'border-cream-dark bg-white hover:border-sage/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl">{s.icon}</span>
                <span
                  className="font-semibold text-charcoal"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  {s.name}
                </span>
              </div>
              <div className="flex gap-4 text-xs text-warm-gray">
                <span>{s.duration} min</span>
                <span className="font-medium text-sage">${s.price}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-warm-gray mb-3">Private Sessions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {privateSessions.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelect(s)}
              className={`text-left p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
                booking.service?.id === s.id
                  ? 'border-rose bg-red-50'
                  : 'border-cream-dark bg-white hover:border-rose/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl">{s.icon}</span>
                <span
                  className="font-semibold text-charcoal"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  {s.name}
                </span>
              </div>
              <div className="flex gap-4 text-xs text-warm-gray">
                <span>{s.duration} min</span>
                <span className="font-medium text-rose">${s.price}</span>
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
        className="text-2xl md:text-3xl text-charcoal mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        Choose an Instructor
      </h2>
      <p className="text-warm-gray mb-8">
        Select who you'd like to work with for{' '}
        <strong className="text-charcoal">{booking.service?.name}</strong>.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {available.map((instructor) => (
          <button
            key={instructor.id}
            onClick={() => onSelect(instructor)}
            className={`text-left p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
              booking.instructor?.id === instructor.id
                ? 'border-sage bg-cream-dark'
                : 'border-cream-dark bg-white hover:border-sage/50'
            }`}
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
                  className="font-semibold text-charcoal"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  {instructor.name}
                </p>
                <p className="text-xs text-sage">{instructor.specialty}</p>
              </div>
            </div>
            <p className="text-xs text-warm-gray leading-relaxed line-clamp-2">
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
        className="text-2xl md:text-3xl text-charcoal mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        Pick a Date
      </h2>
      <p className="text-warm-gray mb-8">
        Choose your preferred date for the session.
      </p>
      <div className="max-w-sm">
        <label className="block text-sm font-medium text-charcoal mb-2">Session Date</label>
        <input
          type="date"
          value={booking.date}
          min={today}
          max={maxDate.toISOString().split('T')[0]}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 border-cream-dark bg-white text-charcoal focus:outline-none focus:border-sage transition-colors text-sm"
        />
        {booking.date && (
          <p className="mt-3 text-sm text-sage">
            Ã¢Å“â€œ Selected:{' '}
            {new Date(booking.date + 'T12:00:00').toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        )}
      </div>
      <div className="mt-8 p-5 rounded-xl bg-cream-dark">
        <h3 className="text-sm font-semibold text-charcoal mb-2">Good to know</h3>
        <ul className="text-sm text-warm-gray space-y-1 list-disc list-inside">
          <li>Sessions are available MonÃ¢â‚¬â€œFri 7 AMÃ¢â‚¬â€œ8 PM, SatÃ¢â‚¬â€œSun 8 AMÃ¢â‚¬â€œ5 PM</li>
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
        className="text-2xl md:text-3xl text-charcoal mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        Pick a Time
      </h2>
      <p className="text-warm-gray mb-8">
        Available slots for{' '}
        <strong className="text-charcoal">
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
              className={`py-3 px-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                isUnavailable
                  ? 'bg-cream-dark text-gray-300 cursor-not-allowed line-through'
                  : isSelected
                  ? 'bg-sage text-white shadow-md'
                  : 'bg-white border-2 border-cream-dark text-charcoal hover:border-sage hover:text-sage'
              }`}
            >
              {time}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-warm-gray">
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

  return (
    <div>
      <h2
        className="text-2xl md:text-3xl text-charcoal mb-2"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        Confirm Your Booking
      </h2>
      <p className="text-warm-gray mb-8">Enter your details to complete your reservation.</p>

      {/* Booking summary */}
      <div className="bg-cream-dark rounded-2xl p-6 mb-8 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gray mb-4">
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
            <span className="text-warm-gray">{label}</span>
            <span className="font-medium text-charcoal">{value}</span>
          </div>
        ))}
      </div>

      {/* Contact form */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">
            Full Name <span className="text-rose">*</span>
          </label>
          <input
            type="text"
            value={booking.name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Jane Smith"
            className="w-full px-4 py-3 rounded-xl border-2 border-cream-dark bg-white text-charcoal placeholder-gray-300 focus:outline-none focus:border-sage transition-colors text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">
            Email Address <span className="text-rose">*</span>
          </label>
          <input
            type="email"
            value={booking.email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="jane@example.com"
            className="w-full px-4 py-3 rounded-xl border-2 border-cream-dark bg-white text-charcoal placeholder-gray-300 focus:outline-none focus:border-sage transition-colors text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">
            Phone Number <span className="text-warm-gray text-xs font-normal">(optional)</span>
          </label>
          <input
            type="tel"
            value={booking.phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder="(438) 828-1829"
            className="w-full px-4 py-3 rounded-xl border-2 border-cream-dark bg-white text-charcoal placeholder-gray-300 focus:outline-none focus:border-sage transition-colors text-sm"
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
      <div className="w-20 h-20 rounded-full bg-sage flex items-center justify-center text-white text-3xl mx-auto mb-6 shadow-lg">
        Ã¢Å“â€œ
      </div>
      <h2
        className="text-3xl md:text-4xl text-charcoal mb-3"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        You're all set!
      </h2>
      <p className="text-warm-gray mb-2 text-lg">
        Thank you, <strong className="text-charcoal">{booking.name}</strong>!
      </p>
      <p className="text-warm-gray mb-8">
        A confirmation has been sent to{' '}
        <strong className="text-charcoal">{booking.email}</strong>.
      </p>

      <div className="bg-cream-dark rounded-2xl p-6 max-w-sm mx-auto mb-8 text-left space-y-3">
        {[
          { label: 'Service', value: booking.service?.name },
          { label: 'Instructor', value: booking.instructor?.name },
          { label: 'Date', value: dateStr },
          { label: 'Time', value: booking.time },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between text-sm">
            <span className="text-warm-gray">{label}</span>
            <span className="font-medium text-charcoal">{value}</span>
          </div>
        ))}
      </div>

      <p className="text-sm text-warm-gray mb-6">
        Please arrive 5Ã¢â‚¬â€œ10 minutes early. Wear comfortable clothing.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="/"
          className="inline-flex items-center justify-center bg-sage text-white px-8 py-3 rounded-full font-medium hover:bg-sage-dark transition-colors"
        >
          Back to Home
        </a>
        <a
          href="/schedule"
          className="inline-flex items-center justify-center border-2 border-sage text-sage px-8 py-3 rounded-full font-medium hover:bg-sage hover:text-white transition-all"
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

      <div className="bg-white rounded-2xl shadow-sm border border-cream-dark p-6 md:p-10">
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
          <div className="mt-10 pt-6 border-t border-cream-dark">
            {submitError && (
              <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                {submitError}
              </div>
            )}
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                disabled={step === 1 || isSubmitting}
                className="px-6 py-2.5 rounded-full text-sm font-medium text-warm-gray border-2 border-cream-dark hover:border-charcoal hover:text-charcoal transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                â† Back
              </button>
              <button
                onClick={handleNext}
                disabled={!canAdvance() || isSubmitting}
                className="px-8 py-2.5 rounded-full text-sm font-medium bg-sage text-white hover:bg-sage-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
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
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-cream-dark py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Reserve Your Spot
          </p>
          <h1
            className="text-4xl md:text-5xl text-charcoal mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Book a Session
          </h1>
          <p className="text-warm-gray text-lg max-w-md mx-auto">
            Follow the steps below to reserve your class or private session.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="py-20 text-center text-warm-gray">Loading...</div>}>
        <BookForm />
      </Suspense>
    </div>
  );
}


