import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Maximize2,
} from 'lucide-react';
import {
  WHY_CHOOSE_FEATURES,
  VETERINARY_SERVICES,
  VETERINARY_DOCTORS,
  CLINIC_FACILITIES,
  HOW_IT_WORKS_STEPS,
  ServiceCategory,
  VetService,
  FacilityItem,
} from '../data/clinicData';
import {
  FeatureIllustration,
  ServiceVectorIcon,
  WaveDivider,
  PawPrintPattern,
} from './ClinicIllustrations';
import { ClinicImage } from './ClinicImage';

interface MedicalShowcaseProps {
  onBookService: (serviceId?: string) => void;
  onBookDoctor: (doctorId: string) => void;
}

const CATEGORIES: ServiceCategory[] = ['All', 'Preventive', 'Medical & Surgical', 'Wellness & Spa'];

export function MedicalShowcaseSections({
  onBookService,
  onBookDoctor,
}: MedicalShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [activeService, setActiveService] = useState<VetService | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredServices =
    selectedCategory === 'All'
      ? VETERINARY_SERVICES
      : VETERINARY_SERVICES.filter((s) => s.category === selectedCategory);

  const activeFacility: FacilityItem | null =
    lightboxIndex !== null ? CLINIC_FACILITIES[lightboxIndex] : null;

  return (
    <>
      {/* SECTION 3: WHY CHOOSE OUR PET CLINIC */}
      <section id="why-choose-us" className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087F8C] mb-2">
              Why Families Trust CloverPaws
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#193B50] tracking-tight">
              Your Pet&apos;s Health Is Our Priority
            </h2>
            <p className="mt-3 text-base text-[#193B50]/75 leading-relaxed">
              Every detail of our hospital is engineered to lower pet stress while delivering
              transparent, modern veterinary medicine.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_FEATURES.map((item) => (
              <div
                key={item.id}
                className="group bg-[#FFF9EF] rounded-3xl p-6 border border-[#193B50]/10 transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-5 transition-transform duration-200 group-hover:scale-105 origin-left">
                    <FeatureIllustration type={item.illustration} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#193B50] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#193B50]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#193B50]/10 text-xs font-semibold text-[#087F8C]">
                  {item.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: VETERINARY SERVICES */}
      <section id="services" className="relative bg-[#E8F5EF]/55 pt-4 pb-20">
        <WaveDivider fillColor="#FFFFFF" flip />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#087F8C] mb-2">
                Full-Spectrum Clinical Care
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#193B50] tracking-tight">
                Complete Veterinary Care Under One Roof
              </h2>
            </div>

            {/* Interactive Category Segmented Filter */}
            <div
              role="tablist"
              aria-label="Filter veterinary services"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-[#193B50]/10 w-fit"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-display font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#087F8C] text-white'
                        : 'text-[#193B50]/75 hover:text-[#193B50] hover:bg-[#FFF9EF]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 10 Services Responsive Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((svc, idx) => (
              <article
                key={svc.id}
                className="group bg-white rounded-3xl border border-[#193B50]/10 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 shadow-sm"
              >
                <div>
                  {svc.image && (idx === 0 || selectedCategory !== 'All') ? (
                    <div className="h-44 w-full overflow-hidden bg-[#E8F5EF]">
                      <ClinicImage
                        src={svc.image}
                        alt={svc.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        fallbackTitle={svc.title}
                        fallbackIconId={svc.illustrationId}
                      />
                    </div>
                  ) : null}

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <ServiceVectorIcon id={svc.illustrationId} className="w-12 h-12 shrink-0" />
                      <span className="text-xs text-[#193B50]/65 tabular-nums pt-1">
                        {svc.duration} · {svc.priceRange}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display font-bold text-lg text-[#193B50]">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#193B50]/75 leading-relaxed">
                      {svc.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#193B50]/8 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveService(svc)}
                    className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#087F8C] hover:text-[#193B50] transition-colors cursor-pointer"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookService(svc.id)}
                    className="text-xs font-semibold text-[#193B50]/75 hover:text-[#087F8C] transition-colors cursor-pointer"
                  >
                    Book Visit
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: MEET OUR VETERINARY EXPERTS */}
      <section id="doctors" className="bg-[#FFF9EF] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#087F8C] mb-2">
                Our Medical Leadership
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#193B50] tracking-tight">
                Expert Hands. Compassionate Hearts.
              </h2>
            </div>
            <p className="text-sm text-[#193B50]/75 max-w-sm">
              Every clinician on our roster holds Fear-Free handling certification and ongoing
              specialty training.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {VETERINARY_DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="bg-white rounded-3xl border border-[#193B50]/10 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[3/4] max-h-[360px] w-full overflow-hidden bg-[#E8F5EF]">
                    <ClinicImage
                      src={doc.portrait}
                      alt={`${doc.name}, ${doc.qualifications}`}
                      className="w-full h-full object-cover object-top"
                      fallbackTitle={doc.name}
                      fallbackIconId="consultation"
                    />
                  </div>

                  <div className="p-6">
                    <div className="text-xs text-[#193B50]/65 tabular-nums">
                      {doc.qualifications} · {doc.experienceYears} Years Experience
                    </div>
                    <h3 className="mt-1.5 font-display font-bold text-xl text-[#193B50]">
                      {doc.name}
                    </h3>
                    <p className="text-sm font-medium text-[#087F8C] mt-1">{doc.specialization}</p>
                    <p className="mt-3 text-sm text-[#193B50]/75 leading-relaxed">{doc.bio}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#193B50]/10 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#193B50]/70">
                    <span>Next Slot: <strong className="text-[#193B50]">{doc.nextAvailable}</strong></span>
                    <span>{doc.languages.join(' · ')}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onBookDoctor(doc.id)}
                    className="w-full py-3 px-4 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Consultation
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR CLINIC FACILITIES (GALLERY + LIGHTBOX) */}
      <section id="facilities" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087F8C] mb-2">
              Tour Our Hospital
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#193B50] tracking-tight">
              Modern Facilities for Better Pet Healthcare
            </h2>
            <p className="mt-3 text-base text-[#193B50]/75">
              Select any suite below to inspect our clinical equipment and calming recovery spaces.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLINIC_FACILITIES.map((facility, idx) => (
              <button
                key={facility.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative text-left rounded-3xl overflow-hidden border border-[#193B50]/10 bg-[#FFF9EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F8C] cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <ClinicImage
                    src={facility.image}
                    alt={`${facility.title} — ${facility.subtitle}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    fallbackTitle={facility.title}
                    fallbackIconId="diagnostics"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#193B50]/85 via-[#193B50]/30 to-transparent" />
                  <span
                    className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-white/90 text-[#193B50] flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                  <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                    <p className="text-xs text-[#FFC857] font-medium">{facility.subtitle}</p>
                    <h3 className="font-display font-bold text-lg mt-0.5">{facility.title}</h3>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-[#193B50]/80 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: HOW IT WORKS */}
      <section className="relative bg-[#FFE5D6]/55 py-20 overflow-hidden">
        <div className="pointer-events-none absolute top-10 right-10 text-[#087F8C]/10" aria-hidden="true">
          <PawPrintPattern className="w-24 h-24 rotate-12" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087F8C] mb-2">
              Simple 4-Step Visit Flow
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#193B50] tracking-tight">
              From Online Booking to Ongoing Wellness
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-3xl p-6 border border-[#193B50]/10 shadow-sm relative flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#087F8C] text-white font-display font-bold text-base flex items-center justify-center tabular-nums">
                    {item.step}
                  </div>
                  <h3 className="mt-5 font-display font-bold text-lg text-[#193B50]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#193B50]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE DETAIL MODAL */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#193B50]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-detail-title"
        >
          <div className="w-full max-w-lg bg-[#FFF9EF] rounded-3xl shadow-2xl border border-[#193B50]/10 overflow-hidden">
            <div className="bg-white px-6 py-4 border-b border-[#193B50]/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ServiceVectorIcon id={activeService.illustrationId} className="w-10 h-10" />
                <div>
                  <h3 id="service-detail-title" className="font-display font-bold text-lg text-[#193B50]">
                    {activeService.title}
                  </h3>
                  <p className="text-xs text-[#193B50]/65 tabular-nums">
                    {activeService.category} · {activeService.duration} · {activeService.priceRange}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="w-9 h-9 rounded-xl bg-[#FFF9EF] hover:bg-[#FFE5D6] flex items-center justify-center text-[#193B50] cursor-pointer"
                aria-label="Close service details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-[#193B50]/85 leading-relaxed">
                {activeService.fullDescription}
              </p>
              <div>
                <h4 className="font-display font-semibold text-sm text-[#193B50] mb-2.5">
                  Included in This Visit
                </h4>
                <ul className="space-y-2">
                  {activeService.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-[#193B50]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#64B66B] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="px-4 py-2.5 rounded-xl border border-[#193B50]/20 bg-white text-sm font-semibold text-[#193B50] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = activeService.id;
                    setActiveService(null);
                    onBookService(id);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-sm cursor-pointer"
                >
                  Book This Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FACILITY GALLERY LIGHTBOX */}
      {activeFacility && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#193B50]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeFacility.title}
        >
          <div className="w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <div className="relative aspect-[16/10] bg-[#E8F5EF]">
              <ClinicImage
                src={activeFacility.image}
                alt={activeFacility.title}
                className="w-full h-full object-cover"
                fallbackTitle={activeFacility.title}
                fallbackIconId="diagnostics"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/95 text-[#193B50] flex items-center justify-center shadow cursor-pointer"
                aria-label="Close gallery lightbox"
              >
                <X className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + CLINIC_FACILITIES.length) % CLINIC_FACILITIES.length
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-white/95 text-[#193B50] flex items-center justify-center shadow cursor-pointer"
                aria-label="Previous facility"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % CLINIC_FACILITIES.length)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-white/95 text-[#193B50] flex items-center justify-center shadow cursor-pointer"
                aria-label="Next facility"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#087F8C]">{activeFacility.subtitle}</p>
                <h3 className="font-display font-bold text-xl text-[#193B50] mt-0.5">
                  {activeFacility.title}
                </h3>
                <p className="text-sm text-[#193B50]/75 mt-1.5">{activeFacility.description}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#193B50]/70">
                  {activeFacility.equipment.map((eq) => (
                    <span key={eq} className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#64B66B]" />
                      {eq}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-xs text-[#193B50]/60 tabular-nums shrink-0">
                {lightboxIndex + 1} / {CLINIC_FACILITIES.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
