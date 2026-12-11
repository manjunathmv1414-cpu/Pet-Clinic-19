import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  Calendar,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  TESTIMONIALS,
  FAQ_ITEMS,
  CLINIC_INFO,
  HERO_IMAGE,
  BlogArticle,
} from '../data/clinicData';
import {
  CloverPawsMark,
  FriendlyPetDoodle,
  WaveDivider,
} from './ClinicIllustrations';
import { ClinicImage } from './ClinicImage';
import { ClinicMap } from './ClinicMap';

interface CommunityAndContactProps {
  onOpenBooking: () => void;
  onOpenPortal: () => void;
}

export function CommunityAndContactSections({
  onOpenBooking,
  onOpenPortal,
}: CommunityAndContactProps) {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  // Contact Enquiry Form state
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryEmail, setEnquiryEmail] = useState('');
  const [enquiryPhone, setEnquiryPhone] = useState('');
  const [enquiryPet, setEnquiryPet] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [enquiryErrors, setEnquiryErrors] = useState<Record<string, string>>({});
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello CloverPaws Veterinary Clinic! I would like to ask about an appointment for my pet.'
  )}`;

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!enquiryName.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiryEmail.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (enquiryPhone.replace(/\D/g, '').length < 7) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!enquiryMessage.trim()) errs.message = 'Please share how our care team can help.';

    setEnquiryErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setEnquirySubmitted(true);
    setEnquiryName('');
    setEnquiryEmail('');
    setEnquiryPhone('');
    setEnquiryPet('');
    setEnquiryMessage('');
  };

  const visibleTestimonials = [
    TESTIMONIALS[testimonialIdx % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIdx + 1) % TESTIMONIALS.length],
  ];

  return (
    <>
      {/* SECTION 8: PET CARE EDUCATIONAL SECTION */}
      <section id="pet-tips" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#087F8C] mb-2">
                Veterinary Knowledge Hub
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#193B50] tracking-tight">
                Learn How to Keep Your Pets Healthy
              </h2>
            </div>
            <p className="text-sm text-[#193B50]/75 max-w-sm">
              Practical, evidence-based guides authored directly by our CloverPaws veterinarians.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group bg-[#FFF9EF] rounded-3xl border border-[#193B50]/10 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8F5EF]">
                    <ClinicImage
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      fallbackTitle={article.title}
                      fallbackIconId="preventive"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-xs text-[#193B50]/65 flex items-center gap-2">
                      <span className="font-semibold text-[#087F8C]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-display font-bold text-lg text-[#193B50] leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#193B50]/75 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#193B50]/10 flex items-center justify-between">
                  <span className="text-xs text-[#193B50]/65">{article.author}</span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#087F8C] hover:text-[#193B50] transition-colors cursor-pointer"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER TESTIMONIALS & GOOGLE REVIEW AREA */}
      <section className="bg-[#E8F5EF]/60 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#087F8C] mb-2">
                Verified Pet Parent Stories
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#193B50] tracking-tight">
                Happy Pets. Happier Pet Parents.
              </h2>
            </div>

            {/* Google Reviews Integration Summary + Carousel Controls */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="bg-white rounded-2xl border border-[#193B50]/10 px-4 py-2.5 flex items-center gap-3">
                <div className="flex items-center gap-0.5 text-[#FFC857]" aria-label="4.9 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FFC857]" />
                  ))}
                </div>
                <div className="text-xs text-[#193B50] tabular-nums">
                  <strong className="font-display font-bold text-sm">4.9 / 5.0</strong>{' '}
                  <span className="text-[#193B50]/70">· Google Reviews (1,240+)</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  className="w-10 h-10 rounded-xl bg-white border border-[#193B50]/15 hover:border-[#087F8C] flex items-center justify-center text-[#193B50] cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                  className="w-10 h-10 rounded-xl bg-white border border-[#193B50]/15 hover:border-[#087F8C] flex items-center justify-center text-[#193B50] cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visibleTestimonials.map((rev) => (
              <article
                key={rev.id}
                className="bg-white rounded-3xl p-7 border border-[#193B50]/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1 text-[#FFC857]" aria-label={`${rev.rating} stars`}>
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#FFC857]" />
                      ))}
                    </div>
                    <span className="text-xs text-[#193B50]/65">{rev.dateLabel}</span>
                  </div>

                  <p className="mt-4 text-base text-[#193B50]/85 leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#087F8C]">
                    Outcome: {rev.outcome}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#193B50]/10 flex items-center gap-3.5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: rev.avatarColor }}
                  >
                    <FriendlyPetDoodle type={rev.petType} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[#193B50]">
                      {rev.ownerName}
                    </div>
                    <div className="text-xs text-[#193B50]/70">
                      {rev.petDetails} · {rev.visitType}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="bg-[#FFF9EF] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-[#087F8C] mb-2">
              Common Questions
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#193B50] tracking-tight">
              Helpful Answers Before Your Visit
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#193B50]/10 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-display font-semibold text-base text-[#193B50] hover:text-[#087F8C] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#087F8C]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#193B50]/80 leading-relaxed border-t border-[#193B50]/8 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: APPOINTMENT BOOKING CTA */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[2.25rem] bg-[#087F8C] text-white overflow-hidden shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight max-w-xl">
                  Your Pet Deserves the Best Care. Let&apos;s Get Started!
                </h2>
                <p className="mt-4 text-base text-white/90 leading-relaxed max-w-lg">
                  Schedule a veterinary consultation today and give your furry friend the care they
                  deserve.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FFC857] hover:bg-[#f5bc44] text-[#193B50] font-display font-bold text-sm sm:text-base transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    Book an Appointment
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#64B66B] hover:bg-[#55a45c] text-white font-display font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[260px]">
                <ClinicImage
                  src={HERO_IMAGE}
                  alt="Happy golden retriever and tabby cat at CloverPaws Veterinary Clinic"
                  className="w-full h-full object-cover"
                  fallbackTitle="Book Your Pet's Visit"
                  fallbackIconId="puppy"
                />
                <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#087F8C] to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: CONTACT & LOCATION + GOOGLE MAPS */}
      <section id="contact" className="bg-[#FFF9EF] pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087F8C] mb-2">
              Visit or Reach Out
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#193B50] tracking-tight">
              Find CloverPaws Veterinary Clinic
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Contact Details + Google Map */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-3xl border border-[#193B50]/10 p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#087F8C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#193B50]">Clinic Address</h3>
                    <p className="text-sm text-[#193B50]/75 mt-1">{CLINIC_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#087F8C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#193B50]">
                      Phone &amp; WhatsApp
                    </h3>
                    <p className="text-sm text-[#193B50]/75 mt-1 tabular-nums">
                      Clinic: {CLINIC_INFO.phone}
                    </p>
                    <p className="text-sm text-[#193B50]/75 tabular-nums">
                      Urgent: {CLINIC_INFO.emergencyPhone}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#64B66B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#193B50]">Email</h3>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="text-sm text-[#087F8C] hover:underline mt-1 block"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#64B66B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#193B50]">Opening Hours</h3>
                    <ul className="text-xs text-[#193B50]/75 mt-1 space-y-0.5 tabular-nums">
                      {CLINIC_INFO.hours.map((h) => (
                        <li key={h.day}>
                          <strong>{h.day}:</strong> {h.time}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <ClinicMap />
            </div>

            {/* Right: Appointment Enquiry Form */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-[#193B50]/10 p-7 sm:p-8 shadow-sm">
              <h3 className="font-display font-bold text-2xl text-[#193B50]">
                Send an Appointment Enquiry
              </h3>
              <p className="text-sm text-[#193B50]/75 mt-1">
                Have a question about dental estimates, senior care, or surgical referrals? Our care
                coordinators respond within 2 business hours.
              </p>

              {enquirySubmitted ? (
                <div className="mt-6 p-6 rounded-2xl bg-[#E8F5EF] border border-[#64B66B]/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#64B66B] mx-auto" />
                  <h4 className="font-display font-bold text-lg text-[#193B50]">
                    Enquiry Received!
                  </h4>
                  <p className="text-sm text-[#193B50]/80">
                    Thank you for contacting CloverPaws Veterinary Clinic. A veterinary care
                    coordinator will call or email you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEnquirySubmitted(false)}
                    className="px-5 py-2.5 rounded-xl bg-[#087F8C] text-white text-sm font-semibold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enq-name"
                        className="block text-xs font-semibold text-[#193B50] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        value={enquiryName}
                        onChange={(e) => setEnquiryName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF9EF] border border-[#193B50]/15 text-sm focus:outline-none focus:border-[#087F8C]"
                      />
                      {enquiryErrors.name && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {enquiryErrors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="enq-email"
                        className="block text-xs font-semibold text-[#193B50] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        value={enquiryEmail}
                        onChange={(e) => setEnquiryEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF9EF] border border-[#193B50]/15 text-sm focus:outline-none focus:border-[#087F8C]"
                      />
                      {enquiryErrors.email && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {enquiryErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enq-phone"
                        className="block text-xs font-semibold text-[#193B50] mb-1.5"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        value={enquiryPhone}
                        onChange={(e) => setEnquiryPhone(e.target.value)}
                        placeholder="(503) 555-0199"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF9EF] border border-[#193B50]/15 text-sm tabular-nums focus:outline-none focus:border-[#087F8C]"
                      />
                      {enquiryErrors.phone && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {enquiryErrors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="enq-pet"
                        className="block text-xs font-semibold text-[#193B50] mb-1.5"
                      >
                        Pet Name &amp; Species
                      </label>
                      <input
                        id="enq-pet"
                        type="text"
                        value={enquiryPet}
                        onChange={(e) => setEnquiryPet(e.target.value)}
                        placeholder="e.g. Cooper (Dog)"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF9EF] border border-[#193B50]/15 text-sm focus:outline-none focus:border-[#087F8C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-message"
                      className="block text-xs font-semibold text-[#193B50] mb-1.5"
                    >
                      How Can We Help Your Pet? *
                    </label>
                    <textarea
                      id="enq-message"
                      rows={4}
                      value={enquiryMessage}
                      onChange={(e) => setEnquiryMessage(e.target.value)}
                      placeholder="Tell us about your pet's care needs or preferred appointment dates..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FFF9EF] border border-[#193B50]/15 text-sm focus:outline-none focus:border-[#087F8C]"
                    />
                    {enquiryErrors.message && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {enquiryErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-sm sm:text-base transition-colors cursor-pointer"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: FOOTER */}
      <footer className="bg-[#193B50] text-white relative">
        <WaveDivider fillColor="#FFF9EF" flip />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-2.5">
                <CloverPawsMark className="w-9 h-9" />
                <span className="font-display font-bold text-xl">CloverPaws</span>
              </div>
              <p className="mt-4 text-sm text-white/75 leading-relaxed">
                {CLINIC_INFO.tagline}
              </p>
              <div className="mt-5 flex items-center gap-3 text-xs text-white/75">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFC857] underline underline-offset-4"
                >
                  Google Maps Location
                </a>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="hover:text-[#FFC857] underline underline-offset-4 cursor-pointer"
                >
                  Patient Portal
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm text-[#FFC857] mb-4">Quick Links</h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li><a href="#home" className="hover:text-white">Home</a></li>
                <li><a href="#why-choose-us" className="hover:text-white">About Us</a></li>
                <li><a href="#doctors" className="hover:text-white">Our Doctors</a></li>
                <li><a href="#facilities" className="hover:text-white">Clinic Gallery</a></li>
                <li><a href="#pet-tips" className="hover:text-white">Pet Care Tips</a></li>
                <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm text-[#FFC857] mb-4">
                Veterinary Services
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li><a href="#services" className="hover:text-white">General Consultation</a></li>
                <li><a href="#services" className="hover:text-white">Pet Vaccination</a></li>
                <li><a href="#services" className="hover:text-white">Surgery &amp; Dental Care</a></li>
                <li><a href="#services" className="hover:text-white">Diagnostic Laboratory</a></li>
                <li><a href="#services" className="hover:text-white">Grooming &amp; Nutrition</a></li>
                <li><a href="#services" className="hover:text-white">Emergency Triage</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm text-[#FFC857] mb-4">
                Contact Information
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80 tabular-nums">
                <li>{CLINIC_INFO.address}</li>
                <li>Phone: {CLINIC_INFO.phone}</li>
                <li>Urgent Care: {CLINIC_INFO.emergencyPhone}</li>
                <li>Email: {CLINIC_INFO.email}</li>
              </ul>
              <div className="mt-5 flex items-center gap-3 text-xs text-white/75">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFC857]">
                  Instagram
                </a>
                <span aria-hidden="true">·</span>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFC857]">
                  Facebook
                </a>
                <span aria-hidden="true">·</span>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FFC857]">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>© {new Date().getFullYear()} CloverPaws Veterinary Clinic. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP COMMUNICATION BUTTON */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with CloverPaws on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#64B66B] hover:bg-[#53a35a] text-white font-display font-semibold text-sm shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193B50]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">Chat on WhatsApp</span>
      </a>

      {/* ARTICLE READER MODAL */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#193B50]/60 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
        >
          <div className="w-full max-w-2xl bg-[#FFF9EF] rounded-3xl shadow-2xl border border-[#193B50]/10 overflow-hidden my-auto">
            <div className="bg-white px-6 py-4 border-b border-[#193B50]/10 flex items-center justify-between">
              <div className="text-xs text-[#193B50]/70">
                <span className="font-semibold text-[#087F8C]">{activeArticle.category}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{activeArticle.publishedDate}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="w-9 h-9 rounded-xl bg-[#FFF9EF] hover:bg-[#FFE5D6] flex items-center justify-center text-[#193B50] cursor-pointer"
                aria-label="Close article reader"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 max-h-[76vh] overflow-y-auto space-y-5">
              <h3 id="article-reader-title" className="font-display font-bold text-2xl text-[#193B50]">
                {activeArticle.title}
              </h3>
              <p className="text-xs font-medium text-[#193B50]/70">
                Written by {activeArticle.author}
              </p>

              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#E8F5EF]">
                <ClinicImage
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={activeArticle.title}
                  fallbackIconId="preventive"
                />
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#193B50]/85 leading-relaxed">
                {activeArticle.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="bg-white rounded-2xl border border-[#193B50]/10 p-5">
                <h4 className="font-display font-bold text-sm text-[#087F8C] mb-2.5">
                  Key Veterinary Takeaways
                </h4>
                <ul className="space-y-2">
                  {activeArticle.keyTakeaways.map((tip) => (
                    <li key={tip} className="flex items-start gap-2 text-sm text-[#193B50]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#64B66B] shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2.5 rounded-xl border border-[#193B50]/20 bg-white text-sm font-semibold text-[#193B50] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onOpenBooking();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white font-display font-semibold text-sm cursor-pointer"
                >
                  Schedule Checkup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRIVACY / TERMS MODAL */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#193B50]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#193B50]/10 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 id="legal-modal-title" className="font-display font-bold text-lg text-[#193B50]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="w-9 h-9 rounded-xl bg-[#FFF9EF] flex items-center justify-center text-[#193B50] cursor-pointer"
                aria-label="Close legal notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#193B50]/80 leading-relaxed">
              {legalModal === 'privacy'
                ? 'CloverPaws Veterinary Clinic protects pet parent contact details and patient medical records under strict veterinary confidentiality standards. Appointment forms and Patient Portal data are used solely for scheduling, clinical care, and immunization reminders.'
                : 'Online appointment reservations represent confirmed clinical windows subject to emergency triage priority. Please provide at least 12 hours notice for rescheduling or cancellations. Clinic map services integrate Google Maps Platform subject to Google Maps End User Terms.'}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2.5 rounded-xl bg-[#087F8C] text-white text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
