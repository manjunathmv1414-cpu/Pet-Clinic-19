import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  User,
  Stethoscope,
  AlertCircle,
} from 'lucide-react';
import {
  VETERINARY_SERVICES,
  VETERINARY_DOCTORS,
  BookedAppointment,
  PetProfile,
} from '../data/clinicData';
import { FriendlyPetDoodle } from './ClinicIllustrations';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialDoctorId?: string;
  portalPets: PetProfile[];
  onBookAppointment: (appointment: BookedAppointment, newPet?: PetProfile) => void;
  onOpenPortal: () => void;
}

const TIME_SLOTS = [
  { label: '09:00 AM', period: 'Morning' },
  { label: '10:30 AM', period: 'Morning' },
  { label: '11:45 AM', period: 'Morning' },
  { label: '01:30 PM', period: 'Afternoon' },
  { label: '02:45 PM', period: 'Afternoon' },
  { label: '04:15 PM', period: 'Afternoon' },
  { label: '05:30 PM', period: 'Evening' },
  { label: '06:45 PM', period: 'Evening' },
];

export function AppointmentModal({
  isOpen,
  onClose,
  initialServiceId,
  initialDoctorId,
  portalPets,
  onBookAppointment,
  onOpenPortal,
}: AppointmentModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [serviceId, setServiceId] = useState(initialServiceId || VETERINARY_SERVICES[0].id);
  const [doctorId, setDoctorId] = useState(initialDoctorId || VETERINARY_DOCTORS[0].id);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');

  const [selectedPetMode, setSelectedPetMode] = useState<string>(portalPets[0]?.id || 'new');
  const [petName, setPetName] = useState('');
  const [species, setSpecies] = useState<'Dog' | 'Cat'>('Dog');
  const [breed, setBreed] = useState('');
  const [ownerName, setOwnerName] = useState('Alex Morgan');
  const [ownerEmail, setOwnerEmail] = useState('alex.morgan@example.com');
  const [ownerPhone, setOwnerPhone] = useState('(503) 555-0142');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedBooking, setConfirmedBooking] = useState<BookedAppointment | null>(null);

  const upcomingDays = useMemo(() => {
    const days: { iso: string; dayName: string; dateNum: string; month: string }[] = [];
    const base = new Date();
    for (let i = 1; i <= 10; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      days.push({
        iso: d.toISOString().slice(0, 10),
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dateNum: d.toLocaleDateString('en-US', { day: '2-digit' }),
        month: d.toLocaleDateString('en-US', { month: 'short' }),
      });
    }
    return days;
  }, []);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setServiceId(initialServiceId || VETERINARY_SERVICES[0].id);
      setDoctorId(initialDoctorId || VETERINARY_DOCTORS[0].id);
      setSelectedDate(upcomingDays[0]?.iso || '2026-11-20');
      setSelectedTime('10:30 AM');
      setSelectedPetMode(portalPets[0]?.id || 'new');
      setErrors({});
      setConfirmedBooking(null);
    }
  }, [isOpen, initialServiceId, initialDoctorId, upcomingDays, portalPets]);

  if (!isOpen) return null;

  const chosenService =
    VETERINARY_SERVICES.find((s) => s.id === serviceId) || VETERINARY_SERVICES[0];
  const chosenDoctor =
    VETERINARY_DOCTORS.find((d) => d.id === doctorId) || VETERINARY_DOCTORS[0];

  const validateStep3 = () => {
    const nextErrors: Record<string, string> = {};
    if (selectedPetMode === 'new' && !petName.trim()) {
      nextErrors.petName = 'Please enter your pet’s name.';
    }
    if (!ownerName.trim()) {
      nextErrors.ownerName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail.trim())) {
      nextErrors.ownerEmail = 'Please enter a valid email address.';
    }
    if (ownerPhone.replace(/\D/g, '').length < 7) {
      nextErrors.ownerPhone = 'Please enter a valid phone number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    const existingPet = portalPets.find((p) => p.id === selectedPetMode);
    let createdPet: PetProfile | undefined;
    let finalPetId = existingPet?.id || '';
    let finalPetName = existingPet?.name || petName.trim();
    let finalSpecies = existingPet?.species || species;

    if (!existingPet) {
      finalPetId = `pet-${Date.now()}`;
      createdPet = {
        id: finalPetId,
        name: finalPetName,
        species: finalSpecies,
        breed: breed.trim() || (finalSpecies === 'Dog' ? 'Mixed Breed Dog' : 'Domestic Shorthair'),
        age: 'New Patient',
        weightKg: finalSpecies === 'Dog' ? 14.0 : 4.2,
        microchipId: 'Pending Registration',
        primaryVet: chosenDoctor.name,
        avatarBg: finalSpecies === 'Dog' ? '#FFF3D1' : '#FFE5D6',
        allergies: 'To be reviewed at visit',
        vaccinations: [],
        prescriptions: [],
        labResults: [],
        weightHistory: [
          {
            date: new Date().toISOString().slice(0, 10),
            weightKg: finalSpecies === 'Dog' ? 14.0 : 4.2,
            note: 'Initial online profile created',
          },
        ],
      };
    }

    const code = `CP-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: BookedAppointment = {
      id: `apt-${Date.now()}`,
      confirmationCode: code,
      petId: finalPetId,
      petName: finalPetName,
      species: finalSpecies,
      ownerName: ownerName.trim(),
      ownerEmail: ownerEmail.trim(),
      ownerPhone: ownerPhone.trim(),
      serviceId: chosenService.id,
      serviceTitle: chosenService.title,
      doctorId: chosenDoctor.id,
      doctorName: chosenDoctor.name,
      date: selectedDate,
      time: selectedTime,
      notes: notes.trim() || 'Standard visit requested online.',
      status: 'Confirmed',
    };

    onBookAppointment(newBooking, createdPet);
    setConfirmedBooking(newBooking);
    setStep(4);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#193B50]/60 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#FFF9EF] rounded-3xl shadow-2xl border border-[#193B50]/10 overflow-hidden my-auto">
        {/* Top Modal Bar */}
        <div className="bg-white px-6 py-4 border-b border-[#193B50]/10 flex items-center justify-between">
          <div>
            <h2 id="booking-modal-title" className="font-display font-bold text-lg sm:text-xl text-[#193B50]">
              Schedule a Veterinary Visit
            </h2>
            <p className="text-xs text-[#193B50]/70 mt-0.5">
              Instant slot confirmation · Syncs automatically with your Patient Portal
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#FFF9EF] hover:bg-[#FFE5D6] text-[#193B50] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close appointment scheduler"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {step < 4 && (
          <div className="px-6 py-3 bg-[#E8F5EF]/60 border-b border-[#193B50]/10 flex items-center gap-4 text-xs font-medium">
            {[
              { num: 1, label: '01. Service & Doctor' },
              { num: 2, label: '02. Date & Time' },
              { num: 3, label: '03. Pet Details' },
            ].map((item) => (
              <div
                key={item.num}
                className={`flex items-center gap-1.5 ${
                  step === item.num
                    ? 'text-[#087F8C] font-bold'
                    : step > item.num
                      ? 'text-[#64B66B]'
                      : 'text-[#193B50]/50'
                }`}
              >
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="booking-service"
                  className="block font-display font-semibold text-sm text-[#193B50] mb-2"
                >
                  Select Veterinary Service
                </label>
                <select
                  id="booking-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#193B50]/20 text-sm text-[#193B50] focus:outline-none focus:border-[#087F8C]"
                >
                  {VETERINARY_SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.title} ({svc.duration} · {svc.priceRange})
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-[#193B50]/75">{chosenService.fullDescription}</p>
              </div>

              <div>
                <span className="block font-display font-semibold text-sm text-[#193B50] mb-2.5">
                  Choose Your Veterinarian
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {VETERINARY_DOCTORS.map((doc) => {
                    const active = doctorId === doc.id;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setDoctorId(doc.id)}
                        className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#E8F5EF] border-[#087F8C] shadow-sm'
                            : 'bg-white border-[#193B50]/15 hover:border-[#087F8C]/50'
                        }`}
                      >
                        <p className="font-display font-bold text-sm text-[#193B50]">{doc.name}</p>
                        <p className="text-xs text-[#087F8C] mt-0.5">{doc.qualifications}</p>
                        <p className="text-xs text-[#193B50]/65 mt-2">Next: {doc.nextAvailable}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  Continue to Date &amp; Time
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <span className="block font-display font-semibold text-sm text-[#193B50] mb-2.5">
                  Select Appointment Date
                </span>
                <div className="grid grid-cols-5 gap-2">
                  {upcomingDays.map((day) => {
                    const active = selectedDate === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        onClick={() => setSelectedDate(day.iso)}
                        className={`py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer ${
                          active
                            ? 'bg-[#087F8C] text-white border-[#087F8C]'
                            : 'bg-white text-[#193B50] border-[#193B50]/15 hover:border-[#087F8C]'
                        }`}
                      >
                        <div className="text-[11px] opacity-80">{day.dayName}</div>
                        <div className="font-display font-bold text-base tabular-nums">
                          {day.dateNum}
                        </div>
                        <div className="text-[11px] opacity-80">{day.month}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block font-display font-semibold text-sm text-[#193B50] mb-2.5">
                  Select Available Time Slot with {chosenDoctor.name}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot.label;
                    return (
                      <button
                        key={slot.label}
                        type="button"
                        onClick={() => setSelectedTime(slot.label)}
                        className={`py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer tabular-nums ${
                          active
                            ? 'bg-[#FFC857] text-[#193B50] border-[#193B50] font-bold'
                            : 'bg-white text-[#193B50] border-[#193B50]/15 hover:border-[#087F8C]'
                        }`}
                      >
                        <div className="text-sm font-semibold">{slot.label}</div>
                        <div className="text-[11px] opacity-70">{slot.period}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#193B50]/20 bg-white text-sm font-medium text-[#193B50] hover:bg-[#E8F5EF] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  Continue to Pet Details
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <form onSubmit={handleConfirm} noValidate className="space-y-5">
              <div>
                <span className="block font-display font-semibold text-sm text-[#193B50] mb-2">
                  Which Pet Is Visiting?
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {portalPets.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPetMode(p.id)}
                      className={`px-4 py-2 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                        selectedPetMode === p.id
                          ? 'bg-[#087F8C] text-white border-[#087F8C]'
                          : 'bg-white text-[#193B50] border-[#193B50]/15 hover:border-[#087F8C]'
                      }`}
                    >
                      {p.name} · {p.species}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedPetMode('new')}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                      selectedPetMode === 'new'
                        ? 'bg-[#FFC857] text-[#193B50] border-[#193B50] font-semibold'
                        : 'bg-white text-[#193B50] border-[#193B50]/15 hover:border-[#087F8C]'
                    }`}
                  >
                    + Register Another Pet
                  </button>
                </div>
              </div>

              {selectedPetMode === 'new' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-[#193B50]/10">
                  <div>
                    <label htmlFor="pet-name" className="block text-xs font-semibold text-[#193B50] mb-1">
                      Pet Name *
                    </label>
                    <input
                      id="pet-name"
                      type="text"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      placeholder="e.g. Daisy"
                      className="w-full px-3 py-2 rounded-lg border border-[#193B50]/20 text-sm focus:outline-none focus:border-[#087F8C]"
                    />
                    {errors.petName && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.petName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="pet-species" className="block text-xs font-semibold text-[#193B50] mb-1">
                      Species
                    </label>
                    <select
                      id="pet-species"
                      value={species}
                      onChange={(e) => setSpecies(e.target.value as 'Dog' | 'Cat')}
                      className="w-full px-3 py-2 rounded-lg border border-[#193B50]/20 text-sm focus:outline-none focus:border-[#087F8C]"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pet-breed" className="block text-xs font-semibold text-[#193B50] mb-1">
                      Breed (Optional)
                    </label>
                    <input
                      id="pet-breed"
                      type="text"
                      value={breed}
                      onChange={(e) => setBreed(e.target.value)}
                      placeholder="e.g. Beagle"
                      className="w-full px-3 py-2 rounded-lg border border-[#193B50]/20 text-sm focus:outline-none focus:border-[#087F8C]"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="owner-name" className="block text-xs font-semibold text-[#193B50] mb-1">
                    Pet Parent Name *
                  </label>
                  <input
                    id="owner-name"
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#193B50]/20 text-sm focus:outline-none focus:border-[#087F8C]"
                  />
                  {errors.ownerName && (
                    <p className="text-xs text-red-600 mt-1">{errors.ownerName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="owner-email" className="block text-xs font-semibold text-[#193B50] mb-1">
                    Email *
                  </label>
                  <input
                    id="owner-email"
                    type="email"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#193B50]/20 text-sm focus:outline-none focus:border-[#087F8C]"
                  />
                  {errors.ownerEmail && (
                    <p className="text-xs text-red-600 mt-1">{errors.ownerEmail}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="owner-phone" className="block text-xs font-semibold text-[#193B50] mb-1">
                    Phone *
                  </label>
                  <input
                    id="owner-phone"
                    type="tel"
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#193B50]/20 text-sm tabular-nums focus:outline-none focus:border-[#087F8C]"
                  />
                  {errors.ownerPhone && (
                    <p className="text-xs text-red-600 mt-1">{errors.ownerPhone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="visit-notes" className="block text-xs font-semibold text-[#193B50] mb-1">
                  Symptoms or Notes for the Veterinarian
                </label>
                <textarea
                  id="visit-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share appetite changes, comfort preferences, or questions..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#193B50]/20 text-sm focus:outline-none focus:border-[#087F8C]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#193B50]/20 bg-white text-sm font-medium text-[#193B50] hover:bg-[#E8F5EF] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#64B66B] hover:bg-[#53a25a] text-white font-display font-semibold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Confirm Appointment
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Confirmation */}
          {step === 4 && confirmedBooking && (
            <div className="text-center py-4 space-y-5">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#E8F5EF] mx-auto">
                <FriendlyPetDoodle type={confirmedBooking.species === 'Cat' ? 'cat' : 'dog'} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#64B66B] tracking-wide uppercase">
                  Appointment Confirmed · {confirmedBooking.confirmationCode}
                </p>
                <h3 className="font-display font-bold text-2xl text-[#193B50] mt-1">
                  We’re Excited to See {confirmedBooking.petName}!
                </h3>
                <p className="text-sm text-[#193B50]/75 mt-1">
                  Confirmation details have been synced to your CloverPaws Patient Portal.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[#193B50]/10 p-4 text-left grid grid-cols-2 gap-3 text-sm max-w-md mx-auto">
                <div className="flex items-start gap-2">
                  <Stethoscope className="w-4 h-4 text-[#087F8C] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#193B50]/60">Service</div>
                    <div className="font-semibold text-[#193B50]">{confirmedBooking.serviceTitle}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <User className="w-4 h-4 text-[#087F8C] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#193B50]/60">Doctor</div>
                    <div className="font-semibold text-[#193B50]">{confirmedBooking.doctorName}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-[#64B66B] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#193B50]/60">Date</div>
                    <div className="font-semibold text-[#193B50] tabular-nums">{confirmedBooking.date}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#64B66B] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#193B50]/60">Time</div>
                    <div className="font-semibold text-[#193B50] tabular-nums">{confirmedBooking.time}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPortal();
                  }}
                  className="px-5 py-3 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  View in Patient Portal
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-xl border border-[#193B50]/20 bg-white text-[#193B50] font-display font-semibold text-sm hover:bg-[#E8F5EF] transition-colors cursor-pointer"
                >
                  Return to Website
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
