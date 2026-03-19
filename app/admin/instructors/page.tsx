'use client';

import { useEffect, useState } from 'react';

interface Instructor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  services: string[];
  initials: string;
  colorClass: string;
}

const COLOR_OPTIONS = [
  { value: 'bg-sage text-white', label: 'Sage Green' },
  { value: 'bg-rose text-white', label: 'Rose' },
  { value: 'bg-amber-600 text-white', label: 'Amber' },
  { value: 'bg-purple-600 text-white', label: 'Purple' },
  { value: 'bg-blue-600 text-white', label: 'Blue' },
  { value: 'bg-teal-600 text-white', label: 'Teal' },
];

const SERVICE_OPTIONS = [
  'Pilates Flow',
  'Private Pilates',
  'Belly Dancing Basics',
  'Belly Dancing Flow',
  'Private Belly Dancing',
  'Stretch & Release',
  'Restorative Stretch',
  '1-on-1 Assisted Stretching',
  'Deep Tissue Massage',
  'Swedish Relaxation Massage',
];

const emptyForm = (): Omit<Instructor, 'id'> => ({
  name: '',
  specialty: '',
  bio: '',
  initials: '',
  colorClass: 'bg-sage text-white',
  services: [],
});

export default function AdminInstructorsPage() {
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Instructor, 'id'>>(emptyForm());
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    fetch('/api/instructors')
      .then((r) => r.json())
      .then((data) => {
        setInstructors(data);
        setLoading(false);
      });
  }, []);

  function openAdd() {
    setEditingId(null);
    setForm(emptyForm());
    setModalOpen(true);
  }

  function openEdit(ins: Instructor) {
    setEditingId(ins.id);
    setForm({
      name: ins.name,
      specialty: ins.specialty,
      bio: ins.bio,
      initials: ins.initials,
      colorClass: ins.colorClass,
      services: [...ins.services],
    });
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
  }

  function handleFormChange(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function toggleService(service: string) {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  }

  async function handleSave() {
    if (!form.name || !form.specialty || !form.initials) return;
    setSaving(true);
    let updated: Instructor[];
    if (editingId) {
      updated = instructors.map((ins) =>
        ins.id === editingId ? { ...form, id: editingId } : ins
      );
    } else {
      const newId = form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z-]/g, '') + '-' + Date.now();
      updated = [...instructors, { ...form, id: newId }];
    }
    await fetch('/api/instructors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    setInstructors(updated);
    setSaving(false);
    closeModal();
    flash(editingId ? 'Instructor updated.' : 'Instructor added.');
  }

  async function handleDelete(id: string) {
    setSaving(true);
    const updated = instructors.filter((ins) => ins.id !== id);
    await fetch('/api/instructors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    setInstructors(updated);
    setSaving(false);
    setDeleteConfirmId(null);
    flash('Instructor deleted.');
  }

  function flash(msg: string) {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-charcoal mb-1">Manage Instructors</h2>
          <p className="text-sm text-warm-gray">{instructors.length} instructors</p>
        </div>
        <button
          onClick={openAdd}
          className="px-4 py-2 bg-sage text-white text-sm font-medium rounded-lg hover:bg-sage-dark transition-colors"
        >
          + Add Instructor
        </button>
      </div>

      {statusMsg && (
        <div className="mb-4 px-4 py-3 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg">
          {statusMsg}
        </div>
      )}

      {loading ? (
        <div className="text-center py-16 text-warm-gray text-sm">Loading…</div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Instructor</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Specialty</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Services</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-warm-gray uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {instructors.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-warm-gray">
                    No instructors yet. Add one to get started.
                  </td>
                </tr>
              )}
              {instructors.map((ins) => (
                <tr key={ins.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${ins.colorClass} flex items-center justify-center text-xs font-bold flex-shrink-0`}>
                        {ins.initials}
                      </div>
                      <span className="font-medium text-charcoal">{ins.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-warm-gray">{ins.specialty}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {ins.services.slice(0, 3).map((s) => (
                        <span key={s} className="text-xs bg-cream-dark text-charcoal px-2 py-0.5 rounded-full">
                          {s}
                        </span>
                      ))}
                      {ins.services.length > 3 && (
                        <span className="text-xs text-warm-gray">+{ins.services.length - 3} more</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => openEdit(ins)}
                      className="text-xs text-sage hover:text-sage-dark font-medium mr-3 transition-colors"
                    >
                      Edit
                    </button>
                    {deleteConfirmId === ins.id ? (
                      <span className="inline-flex items-center gap-1">
                        <button
                          onClick={() => handleDelete(ins.id)}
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
                        onClick={() => setDeleteConfirmId(ins.id)}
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
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
              <h3 className="font-semibold text-charcoal">
                {editingId ? 'Edit Instructor' : 'Add Instructor'}
              </h3>
              <button
                onClick={closeModal}
                className="text-warm-gray hover:text-charcoal text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-charcoal mb-1.5">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => handleFormChange('name', e.target.value)}
                  placeholder="e.g. Sarah Chen"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage placeholder-gray-300"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-charcoal mb-1.5">Specialty</label>
                <input
                  type="text"
                  value={form.specialty}
                  onChange={(e) => handleFormChange('specialty', e.target.value)}
                  placeholder="e.g. Pilates & Assisted Stretching"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage placeholder-gray-300"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-charcoal mb-1.5">Bio</label>
                <textarea
                  value={form.bio}
                  onChange={(e) => handleFormChange('bio', e.target.value)}
                  rows={4}
                  placeholder="Instructor biography…"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage placeholder-gray-300 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1.5">Initials (2 chars)</label>
                  <input
                    type="text"
                    value={form.initials}
                    onChange={(e) => handleFormChange('initials', e.target.value.toUpperCase().slice(0, 2))}
                    placeholder="SC"
                    maxLength={2}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage placeholder-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1.5">Color</label>
                  <select
                    value={form.colorClass}
                    onChange={(e) => handleFormChange('colorClass', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-charcoal focus:outline-none focus:border-sage"
                  >
                    {COLOR_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Color preview */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${form.colorClass} flex items-center justify-center text-sm font-bold`}>
                  {form.initials || '?'}
                </div>
                <span className="text-xs text-warm-gray">Avatar preview</span>
              </div>

              <div>
                <label className="block text-xs font-medium text-charcoal mb-2">Services</label>
                <div className="grid grid-cols-1 gap-2">
                  {SERVICE_OPTIONS.map((service) => (
                    <label key={service} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={form.services.includes(service)}
                        onChange={() => toggleService(service)}
                        className="w-4 h-4 rounded border-gray-300 text-sage focus:ring-sage"
                      />
                      <span className="text-sm text-charcoal group-hover:text-sage transition-colors">
                        {service}
                      </span>
                    </label>
                  ))}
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
                disabled={saving || !form.name || !form.specialty || !form.initials}
                className="px-4 py-2 text-sm font-medium bg-sage text-white rounded-lg hover:bg-sage-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Add Instructor'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
