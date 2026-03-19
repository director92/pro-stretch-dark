'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface ScheduleClass {
  id: string;
  day: string;
  className: string;
  instructor: string;
  category: string;
}

interface Instructor {
  id: string;
  name: string;
  specialty: string;
}

export default function AdminDashboardPage() {
  const [schedule, setSchedule] = useState<ScheduleClass[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [bookingsThisWeek, setBookingsThisWeek] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/schedule').then((r) => r.json()),
      fetch('/api/instructors').then((r) => r.json()),
      fetch('/api/bookings').then((r) => r.json()),
    ]).then(([scheduleData, instructorData, bookingsData]) => {
      setSchedule(scheduleData);
      setInstructors(instructorData);

      const now = new Date();
      const dayOfWeek = now.getDay(); // 0=Sun
      const monday = new Date(now);
      monday.setDate(now.getDate() - ((dayOfWeek + 6) % 7));
      monday.setHours(0, 0, 0, 0);
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);
      sunday.setHours(23, 59, 59, 999);

      const count = bookingsData.filter((b: { status: string; createdAt: string }) => {
        if (b.status !== 'confirmed') return false;
        const created = new Date(b.createdAt);
        return created >= monday && created <= sunday;
      }).length;
      setBookingsThisWeek(count);

      setLoading(false);
    });
  }, []);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const classesThisWeek = schedule.length;
  const instructorCount = instructors.length;

  const categoryCount = schedule.reduce<Record<string, number>>((acc, cls) => {
    acc[cls.category] = (acc[cls.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-charcoal mb-1">Dashboard</h2>
        <p className="text-sm text-warm-gray">Welcome back. Here's an overview of your studio.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Classes This Week', value: loading ? '–' : classesThisWeek, color: 'bg-sage' },
          { label: 'Bookings This Week', value: loading ? '–' : bookingsThisWeek, color: 'bg-blue-500' },
          { label: 'Instructors', value: loading ? '–' : instructorCount, color: 'bg-rose' },
          { label: 'Pilates Classes', value: loading ? '–' : (categoryCount['pilates'] || 0), color: 'bg-green-500' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-5 border border-gray-200">
            <div className={`w-8 h-8 rounded-lg ${stat.color} mb-3`} />
            <p className="text-2xl font-bold text-charcoal mb-1">{stat.value}</p>
            <p className="text-xs text-warm-gray">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-charcoal">Schedule</h3>
            <Link
              href="/admin/schedule"
              className="text-xs text-sage font-medium hover:text-sage-dark transition-colors"
            >
              Manage â†’
            </Link>
          </div>
          <p className="text-sm text-warm-gray mb-4">
            {loading ? 'Loadingâ€¦' : `${classesThisWeek} classes scheduled across the week.`}
          </p>
          {!loading && (
            <div className="space-y-1">
              {days.slice(0, 4).map((day) => {
                const count = schedule.filter((c) => c.day === day).length;
                return (
                  <div key={day} className="flex items-center justify-between text-xs">
                    <span className="text-warm-gray">{day}</span>
                    <span className="font-medium text-charcoal">{count} {count === 1 ? 'class' : 'classes'}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-charcoal">Instructors</h3>
            <Link
              href="/admin/instructors"
              className="text-xs text-sage font-medium hover:text-sage-dark transition-colors"
            >
              Manage â†’
            </Link>
          </div>
          <p className="text-sm text-warm-gray mb-4">
            {loading ? 'Loadingâ€¦' : `${instructorCount} active instructors.`}
          </p>
          {!loading && (
            <div className="space-y-2">
              {instructors.map((ins) => (
                <div key={ins.id} className="flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-full bg-cream-dark flex items-center justify-center text-charcoal font-bold text-xs">
                    {ins.name.charAt(0)}
                  </div>
                  <div>
                    <span className="font-medium text-charcoal">{ins.name}</span>
                    <span className="text-warm-gray ml-1">â€” {ins.specialty}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

