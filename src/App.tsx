/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  BookedAppointment,
  INITIAL_APPOINTMENTS,
  INITIAL_PORTAL_PETS,
  PetProfile,
} from './data/clinicData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MedicalShowcaseSections } from './components/MedicalShowcaseSections';
import { CommunityAndContactSections } from './components/CommunityAndContactSections';
import { AppointmentModal } from './components/AppointmentModal';
import { PatientPortalModal } from './components/PatientPortalModal';

const STORAGE_PETS_KEY = 'cloverpaws_portal_pets_v1';
const STORAGE_APTS_KEY = 'cloverpaws_appointments_v1';

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const [portalPets, setPortalPets] = useState<PetProfile[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PETS_KEY);
      if (saved) return JSON.parse(saved) as PetProfile[];
    } catch {
      // Fallback to initial pets
    }
    return INITIAL_PORTAL_PETS;
  });

  const [appointments, setAppointments] = useState<BookedAppointment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_APTS_KEY);
      if (saved) return JSON.parse(saved) as BookedAppointment[];
    } catch {
      // Fallback to initial appointments
    }
    return INITIAL_APPOINTMENTS;
  });

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined);
  const [bookingDoctorId, setBookingDoctorId] = useState<string | undefined>(undefined);
  const [portalOpen, setPortalOpen] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PETS_KEY, JSON.stringify(portalPets));
    } catch {
      // Ignore storage quota errors
    }
  }, [portalPets]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_APTS_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota errors
    }
  }, [appointments]);

  const openBooking = (opts?: { serviceId?: string; doctorId?: string }) => {
    setBookingServiceId(opts?.serviceId);
    setBookingDoctorId(opts?.doctorId);
    setBookingOpen(true);
  };

  const handleBookAppointment = (newAppointment: BookedAppointment, newPet?: PetProfile) => {
    if (newPet) {
      setPortalPets((prev) => [...prev, newPet]);
    }
    setAppointments((prev) => [newAppointment, ...prev]);
  };

  const handleCancelAppointment = (appointmentId: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === appointmentId ? { ...apt, status: 'Cancelled' } : apt))
    );
  };

  const handleRequestRefill = (petId: string, rxId: string) => {
    setPortalPets((prev) =>
      prev.map((pet) => {
        if (pet.id !== petId) return pet;
        return {
          ...pet,
          prescriptions: pet.prescriptions.map((rx) =>
            rx.id === rxId
              ? {
                  ...rx,
                  refillRequested: true,
                  refillsLeft: Math.max(0, rx.refillsLeft - 1),
                }
              : rx
          ),
        };
      })
    );
  };

  const handleAddWeightEntry = (petId: string, weightKg: number, note: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setPortalPets((prev) =>
      prev.map((pet) => {
        if (pet.id !== petId) return pet;
        return {
          ...pet,
          weightKg,
          weightHistory: [{ date: today, weightKg, note }, ...pet.weightHistory],
        };
      })
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#193B50]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        onOpenBooking={() => openBooking()}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onOpenBooking={() => openBooking()}
          onOpenPortal={() => setPortalOpen(true)}
        />

        <MedicalShowcaseSections
          onBookService={(serviceId) => openBooking({ serviceId })}
          onBookDoctor={(doctorId) => openBooking({ doctorId })}
        />

        <CommunityAndContactSections
          onOpenBooking={() => openBooking()}
          onOpenPortal={() => setPortalOpen(true)}
        />
      </main>

      <AppointmentModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialServiceId={bookingServiceId}
        initialDoctorId={bookingDoctorId}
        portalPets={portalPets}
        onBookAppointment={handleBookAppointment}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <PatientPortalModal
        isOpen={portalOpen}
        onClose={() => setPortalOpen(false)}
        pets={portalPets}
        appointments={appointments}
        onBookNewForPet={() => openBooking()}
        onCancelAppointment={handleCancelAppointment}
        onRequestRefill={handleRequestRefill}
        onAddWeightEntry={handleAddWeightEntry}
      />
    </div>
  );
}
