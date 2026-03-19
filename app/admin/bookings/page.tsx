'use client';

import { useEffect, useState } from 'react';

interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  instructor: string;
  date: string;
  time: string;
  createdAt: string;
  status: 'confirmed' | 'cancelled';
}

interface ScheduleClass {
  id: string;
  day: string;
  time: string;
  className: string;
  instructor: string;
  category: string;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function StatusBadge({ status }: { status: string }) {
  if (status === 'confirmed') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
        Confirmed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-600">
      Cancelled
    </span>
  );
}

export default function AdminBookingsPage() {
  const [tab, setTab] = useState<'week' | 'all'>('week');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [schedule, setSchedule] = useState<ScheduleClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [flash, setFlash] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'cancelled'>('all');

  useEffect(() => {
    Promise.all([
      fetch('/api/bookings').then((r) => r.json()),
      fetch('/api/schedule').then((r) => r.json()),
    ]).then(([b, s]) => {
      setBookings(b);
      setSchedule(s);
      setLoading(false);
    });
  }, []);

  async function handleCancel(id: string) {
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'cancel', id }),
    });
    if (res.ok) {
      const updated: Booking = await res.json();
      setBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
      setFlash('Booking cancelled.');
      setTimeout(() => setFlash(''), 3000);
    }
  }

  function bookingsForClass(cls: ScheduleClass) {
    return bookings.filter(
      (b) => b.service.toLowerCase() === cls.className.toLowerCase()
    );
  }

  const filteredBookings =
    statusFilter === 'all' ? bookings : bookings.filter((b) => b.status === statusFilter);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-charcoal mb-1">Bookings</h2>
        <p className="text-sm text-warm-gray">Manage client bookings and cancellations.</p>
      </div>

      {flash && (
        <div className="mb-4 px-4 py-3 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg">
          {flash}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(['week', 'all'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t
                ? 'bg-sage text-white'
                : 'bg-white text-warm-gray border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {t === 'week' ? 'This Week' : 'All Bookings'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-sm text-warm-gray">Loading…</div>
      ) : tab === 'week' ? (
        <WeekView
          schedule={schedule}
          bookingsForClass={bookingsForClass}
          onCancel={handleCancel}
        />
      ) : (
        <AllBookingsView
          bookings={filteredBookings}
          statusFilter={statusFilter}
          onStatusFilter={setStatusFilter}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

function WeekView({
  schedule,
  bookingsForClass,
  onCancel,
}: {
  schedule: ScheduleClass[];
  bookingsForClass: (cls: ScheduleClass) => Booking[];
  onCancel: (id: string) => void;
}) {
  const classesByDay = DAYS.reduce<Record<string, ScheduleClass[]>>((acc, day) => {
    acc[day] = schedule.filter((c) => c.day === day);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {DAYS.map((day) => {
        const classes = classesByDay[day];
        if (classes.length === 0) return null;
        return (
          <div key={day} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
              <h3 className="font-semibold text-charcoal text-sm">{day}</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {classes.map((cls) => {
                const classBookings = bookingsForClass(cls);
                return (
                  <div key={cls.id} className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-medium text-charcoal text-sm">{cls.className}</p>
                        <p className="text-xs text-warm-gray mt-0.5">
                          {cls.time} · {cls.instructor}
                        </p>
                      </div>
                      <span className="text-xs text-warm-gray">
                        {classBookings.filter((b) => b.status === 'confirmed').length} booked
                      </span>
                    </div>

                    {classBookings.length === 0 ? (
                      <p className="text-xs text-gray-400">No bookings yet</p>
                    ) : (
                      <div className="space-y-2">
                        {classBookings.map((b) => (
                          <div
                            key={b.id}
                            className={`flex items-center justify-between rounded-lg px-4 py-3 border ${
                              b.status === 'cancelled'
                                ? 'border-gray-100 bg-gray-50'
                                : 'border-gray-200 bg-white'
                            }`}
                          >
                            <div className={b.status === 'cancelled' ? 'line-through text-gray-400' : ''}>
                              <p className="text-sm font-medium text-charcoal">{b.name}</p>
                              <p className="text-xs text-warm-gray">{b.email}</p>
                              {b.phone && <p className="text-xs text-warm-gray">{b.phone}</p>}
                              <p className="text-xs text-warm-gray mt-0.5">
                                Booked {new Date(b.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                              {b.status === 'cancelled' ? (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-600">
                                  Cancelled
                                </span>
                              ) : (
                                <button
                                  onClick={() => onCancel(b.id)}
                                  className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
                                >
                                  Cancel
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AllBookingsView({
  bookings,
  statusFilter,
  onStatusFilter,
  onCancel,
}: {
  bookings: Booking[];
  statusFilter: 'all' | 'confirmed' | 'cancelled';
  onStatusFilter: (f: 'all' | 'confirmed' | 'cancelled') => void;
  onCancel: (id: string) => void;
}) {
  return (
    <div>
      {/* Filter */}
      <div className="flex gap-2 mb-4">
        {(['all', 'confirmed', 'cancelled'] as const).map((f) => (
          <button
            key={f}
            onClick={() => onStatusFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
              statusFilter === f
                ? 'bg-sage text-white'
                : 'bg-white text-warm-gray border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray whitespace-nowrap">Date Booked</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray whitespace-nowrap">Client Name</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray whitespace-nowrap">Email</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray whitespace-nowrap">Phone</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray whitespace-nowrap">Service</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray whitespace-nowrap">Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray whitespace-nowrap">Time</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray whitespace-nowrap">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-sm text-warm-gray">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-xs text-warm-gray whitespace-nowrap">
                      {new Date(b.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 font-medium text-charcoal whitespace-nowrap">{b.name}</td>
                    <td className="px-4 py-3 text-warm-gray">{b.email}</td>
                    <td className="px-4 py-3 text-warm-gray whitespace-nowrap">{b.phone || '—'}</td>
                    <td className="px-4 py-3 text-charcoal whitespace-nowrap">{b.service}</td>
                    <td className="px-4 py-3 text-warm-gray whitespace-nowrap">{b.date}</td>
                    <td className="px-4 py-3 text-warm-gray whitespace-nowrap">{b.time}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="px-4 py-3">
                      {b.status === 'confirmed' && (
                        <button
                          onClick={() => onCancel(b.id)}
                          className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
