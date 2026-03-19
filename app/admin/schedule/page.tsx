'use client';

import { useEffect, useState } from 'react';

interface ScheduleClass {
  id: string;
  day: string;
  time: string;
  className: string;
  instructor: string;
  instructorId: string;
  category: string;
  duration: number;
  spotsLeft: number;
  serviceId: string;
}

interface Instructor {
  id: string;
  name: string;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const CATEGORIES = [
  { value: 'pilates', label: 'Pilates' },
  { value: 'belly-dancing', label: 'Belly Dance' },
  { value: 'stretching', label: 'Stretch' },
  { value: 'massage', label: 'Massage' },
];

const DEFAULT_SERVICE_IDS: Record<string, string> = {
  pilates: 'pilates-flow',
  'belly-dancing': 'belly-dancing-basics',
  stretching: 'stretch-release',
  massage: 'assisted-stretching',
};

const CATEGORY_BADGE: Record<string, string> = {
  pilates: 'bg-green-100 text-green-700',
  'belly-dancing': 'bg-red-100 text-red-700',
  stretching: 'bg-amber-100 text-amber-700',
  massage: 'bg-purple-100 text-purple-700',
};

const CATEGORY_LABELS: Record<string, string> = {
  pilates: 'Pilates',
  'belly-dancing': 'Belly Dance',
  stretching: 'Stretch',
  massage: 'Massage',
};

const emptyForm = (): Omit<ScheduleClass, 'id'> => ({
  day: 'Monday',
  time: '',
  className: '',
  instructor: '',
  instructorId: '',
  category: 'pilates',
  duration: 55,
  spotsLeft: 10,
  serviceId: 'pilates-flow',
});

export default function AdminSchedulePage() {
  const [schedule, setSchedule] = useState<ScheduleClass[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<ScheduleClass, 'id'>>(emptyForm());
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/schedule').then((r) => r.json()),
      fetch('/api/instructors').then((r) => r.json()),
    ]).then(([schedData, insData]) => {
      setSchedule(schedData);
      setInstructors(insData);
      setLoading(false);
    });
  }, []);

  function openAdd() {
    setEditingId(null);
    setForm(emptyForm());
    setModalOpen(true);
  }

  function openEdit(cls: ScheduleClass) {
    setEditingId(cls.id);
    setForm({
      day: cls.day,
      time: cls.time,
      className: cls.className,
      instructor: cls.instructor,
      instructorId: cls.instructorId,
      category: cls.category,
      duration: cls.duration,
      spotsLeft: cls.spotsLeft,
      serviceId: cls.serviceId,
    });
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
  }

  function handleFormChange(field: keyof typeof form, value: string | number) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      // Auto-update serviceId when category changes (only for new entries)
      if (field === 'category' && !editingId) {
        next.serviceId = DEFAULT_SERVICE_IDS[value as string] || '';
      }
      // Auto-update instructor name when instructorId changes
      if (field === 'instructorId') {
        const ins = instructors.find((i) => i.id === value);
        if (ins) next.instructor = ins.name;
      }
      return next;
    });
  }

  async function handleSave() {
    if (!form.day || !form.time || !form.className || !form.instructorId || !form.category) {
      return;
    }
    setSaving(true);
    let updated: ScheduleClass[];
    if (editingId) {
      updated = schedule.map((c) =>
        c.id === editingId ? { ...form, id: editingId } : c
      );
    } else {
      const newId = `${form.day.toLowerCase().slice(0, 3)}-${Date.now()}`;
      updated = [...schedule, { ...form, id: newId }];
    }
    await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    setSchedule(updated);
    setSaving(false);
    closeModal();
    flash(editingId ? 'Class updated.' : 'Class added.');
  }

  async function handleDelete(id: string) {
    setSaving(true);
    const updated = schedule.filter((c) => c.id !== id);
    await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    setSchedule(updated);
    setSaving(false);
    setDeleteConfirmId(null);
    flash('Class deleted.');
  }

  function flash(msg: string) {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-charcoal mb-1">Manage Schedule</h2>
          <p className="text-sm text-warm-gray">{schedule.length} classes scheduled</p>
        </div>
        <button
          onClick={openAdd}
          className="px-4 py-2 bg-sage text-white text-sm font-medium rounded-lg hover:bg-sage-dark transition-colors"
        >
          + Add Class
        </button>
      </div>

      {statusMsg && (
        <div className="mb-4 px-4 py-3 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg">
          {statusMsg}
        </div>
      )}

      {loading ? (
        <div className="text-center py-16 text-warm-gray text-sm">Loadingâ€¦</div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Day</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Time</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Class</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Instructor</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Category</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {schedule.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-warm-gray">
                    No classes yet. Add one to get started.
                  </td>
                </tr>
              )}
              {schedule.map((cls) => (
                <tr key={cls.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-charcoal">{cls.day}</td>
                  <td className="px-4 py-3 text-warm-gray">{cls.time}</td>
                  <td className="px-4 py-3 font-medium text-charcoal">{cls.className}</td>
                  <td className="px-4 py-3 text-warm-gray">{cls.instructor}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${CATEGORY_BADGE[cls.category] || 'bg-gray-100 text-gray-600'}`}>
                      {CATEGORY_LABELS[cls.category] || cls.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => openEdit(cls)}
                      className="text-xs text-sage hover:text-sage-dark font-medium mr-3 transition-colors"
                    >
                      Edit
                    </button>
                    {deleteConfirmId === cls.id ? (
                      <span className="inline-flex items-center gap-1">
                        <button
                          onClick={() => handleDelete(cls.id)}
                          disabled={saving}
                          className="text-xs text-red-600 font-medium hover:text-red-700 transition-colors"
                        >
                          Confirm
                        </button>
                        <span className="text-gray-300">|</span>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="text-xs text-warm-gray hover:text-charcoal transition-colors"
                        >
                          Cancel
                        </button>
                      </span>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirmId(cls.id)}
                        className="text-xs text-warm-gray hover:text-red-600 transition-colors"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
              <h3 className="font-semibold text-charcoal">
                {editingId ? 'Edit Class' : 'Add Class'}
              </h3>
              <button
                onClick={closeModal}
                className="text-warm-gray hover:text-charcoal text-xl leading-none"
              >
                Ã—
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1.5">Day</label>
                  <select
                    value={form.day}
                    onChange={(e) => handleFormChange('day', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage"
                  >
                    {DAYS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1.5">Time</label>
                  <input
                    type="text"
                    value={form.time}
                    onChange={(e) => handleFormChange('time', e.target.value)}
                    placeholder="e.g. 6:00 PM"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage placeholder-gray-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-charcoal mb-1.5">Class Name</label>
                <input
                  type="text"
                  value={form.className}
                  onChange={(e) => handleFormChange('className', e.target.value)}
                  placeholder="e.g. Pilates Flow"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage placeholder-gray-300"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-charcoal mb-1.5">Instructor</label>
                <select
                  value={form.instructorId}
                  onChange={(e) => handleFormChange('instructorId', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage"
                >
                  <option value="">Select instructorâ€¦</option>
                  {instructors.map((ins) => (
                    <option key={ins.id} value={ins.id}>{ins.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-charcoal mb-1.5">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => handleFormChange('category', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1.5">Duration (min)</label>
                  <input
                    type="number"
                    value={form.duration}
                    onChange={(e) => handleFormChange('duration', parseInt(e.target.value) || 0)}
                    min={15}
                    max={180}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1.5">Spots Available</label>
                  <input
                    type="number"
                    value={form.spotsLeft}
                    onChange={(e) => handleFormChange('spotsLeft', parseInt(e.target.value) || 0)}
                    min={0}
                    max={100}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="px-4 py-2 text-sm font-medium text-warm-gray border border-gray-200 rounded-lg hover:border-charcoal hover:text-charcoal transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !form.className || !form.time || !form.instructorId}
                className="px-4 py-2 text-sm font-medium bg-sage text-white rounded-lg hover:bg-sage-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Savingâ€¦' : editingId ? 'Save Changes' : 'Add Class'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

