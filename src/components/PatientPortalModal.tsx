import React, { useState } from 'react';
import {
  X,
  Calendar,
  FileText,
  Pill,
  Scale,
  CheckCircle2,
  Clock,
  Download,
  Plus,
  XCircle,
} from 'lucide-react';
import { BookedAppointment, PetProfile } from '../data/clinicData';
import { FriendlyPetDoodle } from './ClinicIllustrations';

interface PatientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  pets: PetProfile[];
  appointments: BookedAppointment[];
  onBookNewForPet: () => void;
  onCancelAppointment: (appointmentId: string) => void;
  onRequestRefill: (petId: string, rxId: string) => void;
  onAddWeightEntry: (petId: string, weightKg: number, note: string) => void;
}

type PortalTab = 'appointments' | 'vaccinations' | 'labs-rx' | 'wellness';

export function PatientPortalModal({
  isOpen,
  onClose,
  pets,
  appointments,
  onBookNewForPet,
  onCancelAppointment,
  onRequestRefill,
  onAddWeightEntry,
}: PatientPortalModalProps) {
  const [selectedPetId, setSelectedPetId] = useState(pets[0]?.id || '');
  const [activeTab, setActiveTab] = useState<PortalTab>('appointments');
  const [newWeight, setNewWeight] = useState('');
  const [newNote, setNewNote] = useState('');
  const [downloadNotice, setDownloadNotice] = useState('');

  if (!isOpen) return null;

  const activePet = pets.find((p) => p.id === selectedPetId) || pets[0];
  const petAppointments = appointments.filter((a) => a.petId === activePet?.id);

  const handleDownloadCertificate = () => {
    if (!activePet) return;
    const lines = [
      `CLOVERPAWS VETERINARY CLINIC — IMMUNIZATION SUMMARY`,
      `Patient: ${activePet.name} (${activePet.species} · ${activePet.breed})`,
      `Microchip: ${activePet.microchipId}`,
      `Primary Veterinarian: ${activePet.primaryVet}`,
      `------------------------------------------------------------`,
      ...activePet.vaccinations.map(
        (v) => `${v.name} | Given: ${v.administeredDate} | Next Due: ${v.dueDate} | Status: ${v.status}`
      ),
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activePet.name.toLowerCase()}-vaccination-record.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadNotice(`Downloaded certificate for ${activePet.name}.`);
    window.setTimeout(() => setDownloadNotice(''), 3500);
  };

  const handleWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePet) return;
    const parsed = parseFloat(newWeight);
    if (isNaN(parsed) || parsed <= 0 || parsed > 120) return;
    onAddWeightEntry(activePet.id, parsed, newNote.trim() || 'Home wellness weigh-in');
    setNewWeight('');
    setNewNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#193B50]/60 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
    >
      <div className="relative w-full max-w-4xl bg-[#FFF9EF] rounded-3xl shadow-2xl border border-[#193B50]/10 overflow-hidden my-auto">
        {/* Portal Header */}
        <div className="bg-white px-6 py-4 border-b border-[#193B50]/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E8F5EF] flex items-center justify-center">
              <FriendlyPetDoodle type={activePet?.species === 'Cat' ? 'cat' : 'dog'} />
            </div>
            <div>
              <h2 id="portal-modal-title" className="font-display font-bold text-lg sm:text-xl text-[#193B50]">
                CloverPaws Patient Portal
              </h2>
              <p className="text-xs text-[#193B50]/70">
                Pet Parent Account: Alex Morgan · Digital Records &amp; Visits
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookNewForPet();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Book Visit
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-[#FFF9EF] hover:bg-[#FFE5D6] text-[#193B50] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close patient portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Pet Selector & Summary Strip */}
        {activePet && (
          <div className="bg-[#E8F5EF]/60 px-6 py-4 border-b border-[#193B50]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {pets.map((pet) => {
                const selected = pet.id === activePet.id;
                return (
                  <button
                    key={pet.id}
                    type="button"
                    onClick={() => setSelectedPetId(pet.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-display font-semibold transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#087F8C] text-white shadow-sm'
                        : 'bg-white text-[#193B50] border border-[#193B50]/15 hover:border-[#087F8C]'
                    }`}
                  >
                    {pet.name} ({pet.species})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#193B50]/80 tabular-nums">
              <span>Breed: <strong className="text-[#193B50]">{activePet.breed}</strong></span>
              <span>Age: <strong className="text-[#193B50]">{activePet.age}</strong></span>
              <span>Weight: <strong className="text-[#193B50]">{activePet.weightKg} kg</strong></span>
              <span>Microchip: <strong className="text-[#193B50]">{activePet.microchipId}</strong></span>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="px-6 pt-4 bg-white border-b border-[#193B50]/10 flex items-center gap-2 overflow-x-auto">
          {[
            { id: 'appointments' as const, label: 'Appointments', icon: Calendar },
            { id: 'vaccinations' as const, label: 'Vaccinations', icon: CheckCircle2 },
            { id: 'labs-rx' as const, label: 'Labs & Prescriptions', icon: Pill },
            { id: 'wellness' as const, label: 'Weight & Notes', icon: Scale },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#087F8C] text-[#087F8C] font-semibold'
                    : 'border-transparent text-[#193B50]/70 hover:text-[#193B50]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="p-6 max-h-[58vh] overflow-y-auto space-y-5">
          {activeTab === 'appointments' && (
            <div className="space-y-3">
              {petAppointments.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#193B50]/10 p-8 text-center">
                  <p className="font-display font-semibold text-[#193B50]">
                    No upcoming appointments for {activePet?.name}.
                  </p>
                  <p className="text-sm text-[#193B50]/70 mt-1">
                    Schedule a routine wellness check, vaccination, or grooming session anytime.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookNewForPet();
                    }}
                    className="mt-4 px-5 py-2.5 rounded-xl bg-[#087F8C] text-white text-sm font-semibold cursor-pointer"
                  >
                    Book an Appointment
                  </button>
                </div>
              ) : (
                petAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="bg-white rounded-2xl border border-[#193B50]/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#193B50]/65 tabular-nums">
                        <span className="font-semibold text-[#087F8C]">{apt.confirmationCode}</span>
                        <span aria-hidden="true">·</span>
                        <span>{apt.date} at {apt.time}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#193B50]">
                          {apt.status === 'Confirmed' ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#64B66B]" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-[#193B50]/50" />
                          )}
                          {apt.status}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-base text-[#193B50] mt-1">
                        {apt.serviceTitle} with {apt.doctorName}
                      </h4>
                      <p className="text-sm text-[#193B50]/75 mt-1">{apt.notes}</p>
                    </div>

                    {apt.status === 'Confirmed' && (
                      <button
                        type="button"
                        onClick={() => onCancelAppointment(apt.id)}
                        className="px-4 py-2 rounded-xl border border-[#193B50]/15 text-xs font-semibold text-[#193B50]/80 hover:bg-[#FFE5D6] hover:text-[#193B50] transition-colors shrink-0 cursor-pointer"
                      >
                        Cancel Visit
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'vaccinations' && activePet && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#193B50]/75">
                  Primary Veterinarian: <strong className="text-[#193B50]">{activePet.primaryVet}</strong> · Allergies: <strong className="text-[#193B50]">{activePet.allergies}</strong>
                </p>
                <button
                  type="button"
                  onClick={handleDownloadCertificate}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#193B50]/15 hover:border-[#087F8C] text-xs font-semibold text-[#087F8C] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Certificate
                </button>
              </div>

              {downloadNotice && (
                <div className="px-4 py-2.5 rounded-xl bg-[#E8F5EF] text-[#193B50] text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#64B66B]" />
                  {downloadNotice}
                </div>
              )}

              {activePet.vaccinations.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#193B50]/10 p-6 text-sm text-[#193B50]/75">
                  No immunization records recorded yet for {activePet.name}. Records appear automatically after your first clinic visit.
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-[#193B50]/10 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FFF9EF] border-b border-[#193B50]/10 text-xs text-[#193B50]/70">
                      <tr>
                        <th className="py-3 px-4 font-semibold">Immunization</th>
                        <th className="py-3 px-4 font-semibold">Given Date</th>
                        <th className="py-3 px-4 font-semibold">Next Due</th>
                        <th className="py-3 px-4 font-semibold">Clinician</th>
                        <th className="py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#193B50]/10 tabular-nums">
                      {activePet.vaccinations.map((v) => (
                        <tr key={v.id}>
                          <td className="py-3.5 px-4 font-semibold text-[#193B50]">{v.name}</td>
                          <td className="py-3.5 px-4 text-[#193B50]/80">{v.administeredDate}</td>
                          <td className="py-3.5 px-4 text-[#193B50]/80">{v.dueDate}</td>
                          <td className="py-3.5 px-4 text-[#193B50]/80">{v.vetName}</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-xs text-[#193B50]">
                              {v.status === 'Up to Date' ? (
                                <CheckCircle2 className="w-4 h-4 text-[#64B66B]" />
                              ) : (
                                <Clock className="w-4 h-4 text-[#FFC857]" />
                              )}
                              {v.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'labs-rx' && activePet && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-3">
                <h3 className="font-display font-bold text-base text-[#193B50] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#087F8C]" />
                  Recent Lab Panels
                </h3>
                {activePet.labResults.length === 0 ? (
                  <p className="text-sm text-[#193B50]/70 bg-white rounded-2xl p-4 border border-[#193B50]/10">
                    No lab reports on file yet.
                  </p>
                ) : (
                  activePet.labResults.map((lab) => (
                    <div key={lab.id} className="bg-white rounded-2xl border border-[#193B50]/10 p-4">
                      <div className="flex items-center justify-between text-xs text-[#193B50]/65 tabular-nums">
                        <span>{lab.date}</span>
                        <span className="font-semibold text-[#64B66B]">{lab.resultStatus}</span>
                      </div>
                      <h4 className="font-display font-bold text-sm text-[#193B50] mt-1">
                        {lab.panelName}
                      </h4>
                      <p className="text-xs text-[#193B50]/80 mt-2 leading-relaxed">{lab.summary}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-3">
                <h3 className="font-display font-bold text-base text-[#193B50] flex items-center gap-2">
                  <Pill className="w-4 h-4 text-[#64B66B]" />
                  Active Prescriptions
                </h3>
                {activePet.prescriptions.length === 0 ? (
                  <p className="text-sm text-[#193B50]/70 bg-white rounded-2xl p-4 border border-[#193B50]/10">
                    No active prescriptions on file.
                  </p>
                ) : (
                  activePet.prescriptions.map((rx) => (
                    <div key={rx.id} className="bg-white rounded-2xl border border-[#193B50]/10 p-4">
                      <h4 className="font-display font-bold text-sm text-[#193B50]">
                        {rx.medication}
                      </h4>
                      <p className="text-xs text-[#193B50]/75 mt-1">{rx.dosage}</p>
                      <div className="mt-3 pt-3 border-t border-[#193B50]/10 flex items-center justify-between gap-2">
                        <span className="text-xs text-[#193B50]/65 tabular-nums">
                          {rx.refillsLeft} refills remaining · {rx.prescribedBy}
                        </span>
                        {rx.refillRequested ? (
                          <span className="text-xs font-semibold text-[#64B66B] inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Refill Requested
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onRequestRefill(activePet.id, rx.id)}
                            className="px-3 py-1.5 rounded-lg bg-[#E8F5EF] hover:bg-[#087F8C] text-[#087F8C] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Request Refill
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'wellness' && activePet && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-7 space-y-2.5">
                <h3 className="font-display font-bold text-base text-[#193B50]">
                  Weight &amp; Wellness History
                </h3>
                {activePet.weightHistory.map((entry, idx) => (
                  <div
                    key={`${entry.date}-${idx}`}
                    className="bg-white rounded-2xl border border-[#193B50]/10 p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs text-[#193B50]/60 tabular-nums">{entry.date}</div>
                      <div className="text-sm text-[#193B50] mt-0.5">{entry.note}</div>
                    </div>
                    <div className="font-display font-bold text-base text-[#087F8C] tabular-nums shrink-0">
                      {entry.weightKg.toFixed(1)} kg
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleWeightSubmit}
                className="md:col-span-5 bg-white rounded-2xl border border-[#193B50]/10 p-4 space-y-3 h-fit"
              >
                <h4 className="font-display font-bold text-sm text-[#193B50]">
                  Log Home Weight Check-In
                </h4>
                <div>
                  <label htmlFor="portal-weight" className="block text-xs font-medium text-[#193B50]/80 mb-1">
                    Weight (kg)
                  </label>
                  <input
                    id="portal-weight"
                    type="number"
                    step="0.1"
                    min="0.5"
                    max="110"
                    required
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    placeholder={`e.g. ${activePet.weightKg}`}
                    className="w-full px-3 py-2 rounded-xl border border-[#193B50]/20 text-sm tabular-nums focus:outline-none focus:border-[#087F8C]"
                  />
                </div>
                <div>
                  <label htmlFor="portal-note" className="block text-xs font-medium text-[#193B50]/80 mb-1">
                    Wellness Note
                  </label>
                  <input
                    id="portal-note"
                    type="text"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Appetite, energy, or coat note"
                    className="w-full px-3 py-2 rounded-xl border border-[#193B50]/20 text-sm focus:outline-none focus:border-[#087F8C]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  Save Entry
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
