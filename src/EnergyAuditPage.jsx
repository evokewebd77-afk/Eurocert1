'use client'

import { useState, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import TopBar from '@/components/TopBar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { sendToSheet } from '@/utils/sendToSheet'
import { pushDataLayer } from '@/lib/pushDataLayer'

/**
 * Google Tag Manager: container is injected in `app/layout.jsx` (see `app/gtmConstants.js`).
 * This page fires Custom Event / dataLayer pushes for GTM triggers — no personal data in payloads.
 */
const ENERGY_AUDIT_PAGE_PATH = '/energy-audit/'

/** In `next dev`, ease load on very large hero assets (same pattern as Electrical Safety Audit). */
const IS_DEV = process.env.NODE_ENV === 'development'

/** Hero + video assets in `public/` */
export const ENERGY_IMG_HERO_BG = '/e2.png'
export const ENERGY_IMG_HERO_SIDE = '/e1.webp'
export const ENERGY_VIDEO_MP4 = '/ee1.mp4'
/** Video poster / first frame hint */
export const ENERGY_VIDEO_POSTER = '/e1.webp'
/** Right column after hero — “What is an Energy Audit?” visual (`e4.png`) */
export const ENERGY_IMG_INFOGRAPHIC = '/e4.png'
/** “Why Energy Audit is Important” — right column image (`public/EO.png`) */
export const ENERGY_IMG_WHY_IMPORTANT = '/EO.png'

const methodologyPhases = [
  {
    title: 'Preliminary assessment',
    icon: 'fa-chart-line',
    desc: 'Historical bills, major loads, and benchmarking against industry norms.',
  },
  {
    title: 'Detailed site survey',
    icon: 'fa-building',
    desc: 'Distribution, HVAC, motors, thermal systems, and operating practices.',
  },
  {
    title: 'Instrumentation & measurements',
    icon: 'fa-wave-square',
    desc: 'Power quality, load analysis, thermography, and leak detection where applicable.',
  },
  {
    title: 'Energy performance analysis',
    icon: 'fa-bolt',
    desc: 'Demand profiling, power factor, efficiency metrics, and peak penalties.',
  },
  {
    title: 'Energy conservation opportunities',
    icon: 'fa-leaf',
    desc: 'ECOs ranked by feasibility, investment, payback, and implementation risk.',
  },
  {
    title: 'Reporting & action plan',
    icon: 'fa-file-contract',
    desc: 'Quantified savings, priorities, and a practical implementation roadmap.',
  },
]

const scopeItems = [
  'Electrical systems (transformers, panels, distribution)',
  'Motors, drives, and machinery',
  'HVAC systems',
  'Lighting systems',
  'Compressed air systems',
  'Thermal systems (boilers, furnaces)',
]

const auditTypes = [
  {
    title: 'Preliminary audit',
    desc: 'High-level analysis to identify major inefficiencies and quick savings opportunities.',
  },
  {
    title: 'Detailed audit',
    desc: 'Comprehensive evaluation with measurements, engineering analysis, and financial assessment.',
  },
  {
    title: 'Investment-grade audit',
    desc: 'Advanced audit with bankable data, ROI projections, and implementation strategy for stakeholders.',
  },
]

const deliverables = [
  'Detailed energy audit report',
  'Energy balance diagram',
  'Identified energy loss points',
  'Cost-saving opportunities',
  'ROI & payback analysis',
  'Implementation strategy',
]

const caseStudies = [
  {
    title: 'Case Study 1 — Manufacturing facility',
    clientType: 'Industrial production',
    problem: 'Rising electricity costs and frequent motor failures',
    findings: ['Low power factor', 'Oversized motors at low efficiency', 'High idle energy consumption'],
    solution: ['Power factor correction', 'Motor right-sizing', 'Load scheduling'],
    results: ['22% reduction in energy costs', 'Improved equipment efficiency', 'Reduced maintenance issues'],
  },
  {
    title: 'Case Study 2 — Commercial infrastructure',
    clientType: 'Multi-use commercial complex',
    problem: 'Excessive HVAC energy consumption',
    findings: ['Inefficient cooling cycles', 'Poor insulation', 'Outdated lighting systems'],
    solution: ['HVAC optimization', 'LED retrofitting', 'Insulation improvements'],
    results: ['28% reduction in energy consumption', 'Improved occupant comfort', 'Lower operational costs'],
  },
]

const complianceItems = [
  { label: 'Energy Conservation Act (India)', icon: 'fa-scale-balanced' },
  { label: 'ISO 50001 — Energy management systems', icon: 'fa-certificate' },
  { label: 'Bureau of Energy Efficiency (BEE) guidelines', icon: 'fa-clipboard-list' },
]

const whyChoose = [
  'Certified and experienced energy auditors',
  'Advanced diagnostic and measurement tools',
  'Data-driven analysis and reporting',
  'Industry-specific expertise',
  'Focus on measurable outcomes and ROI',
]

const faqs = [
  {
    q: 'What is an Energy Audit and why is it important?',
    a: 'An Energy Audit is a systematic evaluation of energy consumption within a facility to identify inefficiencies and reduce costs. It helps improve operational performance, enhance equipment efficiency, and ensure compliance with energy regulations.',
  },
  {
    q: 'How much cost savings can an Energy Audit deliver?',
    a: 'Most organizations achieve 10% to 30% reduction in energy costs, depending on current inefficiencies and implementation of recommended measures.',
  },
  {
    q: 'What deliverables will we receive after the audit?',
    a: 'You will receive a detailed Energy Audit Report including energy analysis, identified losses, cost-saving recommendations, ROI/payback evaluation, and a clear implementation roadmap.',
  },
  {
    q: 'How long does an Energy Audit take?',
    a: 'The duration depends on facility size:\n\nSmall facilities: 3–5 days\nMedium facilities: 1–2 weeks\nLarge facilities: 2–4 weeks',
  },
]

const energyTestimonials = [
  {
    quote:
      'The audit provided clear insights into our energy inefficiencies. The ROI analysis helped us prioritize investments effectively.',
    attribution: 'Operations Head, Industrial Facility',
    rating: 5,
  },
  {
    quote:
      'Highly structured and professional approach. The implementation of their recommendations resulted in immediate cost savings.',
    attribution: 'Facility Manager, Commercial Complex',
    rating: 5,
  },
]

const industriesWeServe = [
  {
    name: 'Manufacturing & Industrial Units',
    src: '/y1.webp',
    alt: 'Manufacturing and industrial plant floors, motors, and process energy loads.',
  },
  {
    name: 'Commercial Buildings',
    src: '/y7.png',
    alt: 'Office towers and commercial building HVAC, lighting, and base building systems.',
  },
  {
    name: 'Hospitals',
    src: '/ee2.webp',
    alt: 'Modern hospital campus — emergency services, clinical buildings, and energy-intensive medical infrastructure.',
  },
  {
    name: 'Data Centers',
    src: '/y5.webp',
    alt: 'Data center halls and supporting electrical and cooling infrastructure.',
  },
  {
    name: 'Hotels & Malls',
    src: '/ee3.webp',
    alt: 'Hotel and shopping mall complex — hospitality, retail, food service, and high evening peak loads.',
  },
  {
    name: 'Educational Institutions',
    src: '/ee4.webp',
    alt: 'University and school campuses — classrooms, labs, student facilities, and multi-building energy use.',
  },
]

const emptyLeadForm = { name: '', phone: '', companyName: '', message: '' }

export default function EnergyAuditPage() {
  const [activeFaq, setActiveFaq] = useState(null)
  const [leadModalOpen, setLeadModalOpen] = useState(false)
  const [leadSubmitted, setLeadSubmitted] = useState(false)
  const [leadSubmitting, setLeadSubmitting] = useState(false)
  const [leadForm, setLeadForm] = useState(emptyLeadForm)

  const trackConsultationClick = useCallback((ctaLocation) => {
    try {
      pushDataLayer({
        event: 'energy_audit_consultation_click',
        page_path: ENERGY_AUDIT_PAGE_PATH,
        cta_location: ctaLocation,
      })
    } catch {
      /* non-blocking */
    }
  }, [])

  const trackPhoneClick = useCallback(() => {
    try {
      pushDataLayer({
        event: 'energy_audit_phone_click',
        page_path: ENERGY_AUDIT_PAGE_PATH,
        cta_location: 'footer',
      })
    } catch {
      /* non-blocking */
    }
  }, [])

  const trackEmailClick = useCallback(() => {
    try {
      pushDataLayer({
        event: 'energy_audit_email_click',
        page_path: ENERGY_AUDIT_PAGE_PATH,
        cta_location: 'footer',
      })
    } catch {
      /* non-blocking */
    }
  }, [])

  const openLeadModal = useCallback((ctaLocation = 'hero') => {
    setLeadForm(emptyLeadForm)
    setLeadSubmitted(false)
    setLeadSubmitting(false)
    setLeadModalOpen(true)
    try {
      pushDataLayer({
        event: 'energy_audit_modal_open',
        page_path: ENERGY_AUDIT_PAGE_PATH,
        cta_location: typeof ctaLocation === 'string' ? ctaLocation : 'hero',
      })
    } catch {
      /* GTM must not block opening the form */
    }
  }, [])

  const closeLeadModal = useCallback(() => {
    setLeadModalOpen(false)
    setLeadSubmitted(false)
    setLeadSubmitting(false)
    setLeadForm(emptyLeadForm)
    try {
      pushDataLayer({ event: 'energy_audit_modal_close', page_path: ENERGY_AUDIT_PAGE_PATH })
    } catch {
      /* non-blocking */
    }
  }, [])

  const handleLeadChange = (e) => {
    const { name, value } = e.target
    setLeadForm((p) => ({ ...p, [name]: value }))
  }

  const handleLeadSubmit = async (e) => {
    e.preventDefault()
    setLeadSubmitting(true)
    try {
      await sendToSheet('EnergyAuditRequest', {
        name: leadForm.name,
        phone: leadForm.phone,
        companyName: leadForm.companyName,
        message: leadForm.message,
        formSource: 'Energy Audit page',
      })
      try {
        pushDataLayer({
          event: 'energy_audit_form_submit',
          page_path: ENERGY_AUDIT_PAGE_PATH,
          form_name: 'EnergyAuditRequest',
        })
      } catch {
        /* non-blocking */
      }
      setLeadSubmitted(true)
      setLeadForm(emptyLeadForm)
    } catch (err) {
      console.error(err)
      alert('Something went wrong. Please try again or use the Contact page.')
    } finally {
      setLeadSubmitting(false)
    }
  }

  useEffect(() => {
    try {
      pushDataLayer({
        event: 'energy_audit_page_view',
        page_path: ENERGY_AUDIT_PAGE_PATH,
        page_title: typeof document !== 'undefined' ? document.title : 'Energy Audit Services',
        page_location: typeof window !== 'undefined' ? window.location.href : undefined,
        service: 'energy_audit',
      })
    } catch {
      /* non-blocking */
    }
  }, [])

  useEffect(() => {
    if (!leadModalOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [leadModalOpen])

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <TopBar />
      <Navbar />

      <section className="relative min-h-[56vh] pt-12 pb-24 lg:pt-20 overflow-x-hidden">
        <img
          src={ENERGY_IMG_HERO_BG}
          alt="Energy audit services background"
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
          fetchPriority={IS_DEV ? 'low' : 'high'}
          loading={IS_DEV ? 'lazy' : 'eager'}
        />
        <div className="absolute inset-0 bg-[#030a16]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,168,67,0.18),transparent_55%)]" />
        <div className="relative z-10 container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full border border-eurogold-400/30 bg-eurogold-400/10 text-eurogold-400 text-xs heading-font font-bold mb-6 uppercase tracking-[0.2em]">
              <i className="fas fa-industry" aria-hidden />
              <span className="hidden sm:inline">Industrial & commercial</span>
              <span className="sm:hidden">Industry & commerce</span>
              <span className="text-white/40">·</span>
              <i className="fas fa-chart-line" aria-hidden />
              <span>Consumption insight</span>
            </div>
            <h1 className="heading-font text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-white leading-[1.08] mb-5 tracking-tight">
              <span className="block">
                Energy Audit <span className="text-eurogold-400">Services</span>
              </span>
              <span className="block mt-3 text-xl sm:text-2xl md:text-3xl xl:text-[2.25rem] text-white/95 font-semibold tracking-tight">
                Optimize Energy, Reduce Costs &amp; Improve Efficiency
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/75 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
              Identify energy losses, improve efficiency, and reduce operational costs with our expert energy audit
              solutions for industries and commercial facilities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/contact/"
                onClick={() => trackConsultationClick('hero')}
                className="w-full sm:w-auto px-10 py-5 bg-eurogold-400 text-[#031022] rounded-2xl heading-font font-bold text-sm uppercase tracking-[0.15em] hover:bg-eurogold-300 transition-all inline-flex items-center justify-center gap-3"
              >
                Get Free Consultation <i className="fas fa-arrow-right" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => openLeadModal('hero')}
                className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-white/25 text-white rounded-2xl heading-font font-bold text-sm uppercase tracking-[0.15em] hover:bg-white/10 transition-all"
              >
                Request Audit Now
              </button>
            </div>
          </div>

          <div className="w-full aspect-square bg-white/10 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white/20 relative isolate">
            <img
              src={ENERGY_IMG_HERO_SIDE}
              alt="Industrial facility and energy monitoring — plant systems and consumption dashboards"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-linear-to-tr from-slate-900/50 via-transparent to-transparent" />
            <div className="ea-hero-flow-sheen" aria-hidden />
            <div className="absolute bottom-0 inset-x-0 bg-linear-to-t from-black/85 via-black/40 to-transparent pt-20 pb-5 px-5 sm:px-8">
              <p className="text-center text-[11px] sm:text-xs heading-font font-semibold uppercase tracking-[0.12em] text-eurogold-400/95 mb-1">
                Plant · metering · dashboards
              </p>
              <p className="text-center text-xs sm:text-sm text-white/80 leading-snug">
                Industrial operations, energy-flow visibility, and consumption insight — from the shop floor to
                decision-ready reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white border-b border-slate-100" aria-labelledby="ea-what-is-heading">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <h2
              id="ea-what-is-heading"
              className="heading-font text-3xl md:text-4xl font-bold text-slate-900 mb-5 tracking-tight"
            >
              What is an Energy Audit?
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              An Energy Audit is a systematic inspection, monitoring, and analysis of energy consumption within a facility
              to identify inefficiencies and recommend improvements for cost savings and performance optimization.
            </p>
            <p className="heading-font text-xs uppercase tracking-[0.2em] text-euro-700 font-bold mb-4">
              It helps organizations understand:
            </p>
            <div className="space-y-3">
              {[
                'Where energy is being used',
                'Where energy is being wasted',
                'How to reduce consumption without affecting output',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3">
                  <i className="fas fa-check-circle text-euro-600" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:col-span-7">
            <div className="rounded-[2.5rem] overflow-hidden border border-slate-200 bg-slate-50 shadow-xl shadow-slate-200/60">
              <img
                src={ENERGY_IMG_INFOGRAPHIC}
                alt="Energy audit overview — benefits and process at a glance"
                className="block w-full h-auto"
                sizes="(max-width: 1024px) 100vw, 58vw"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 mt-14 md:mt-16 max-w-5xl border-t border-slate-200 pt-12 md:pt-14">
          <h3
            id="ea-compliance-standards-heading"
            className="heading-font text-2xl md:text-3xl font-bold text-center text-slate-900 mb-8 md:mb-10"
          >
            Compliance &amp; standards
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {complianceItems.map((c) => (
              <div key={c.label} className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 text-center">
                <i className={`fas ${c.icon} text-2xl text-euro-600 mb-3`} aria-hidden />
                <p className="text-slate-800 font-semibold text-sm leading-snug">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#030a16] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.12)_0%,transparent_60%)]" />
        <div className="container mx-auto px-6">
          <div className="relative z-10 text-center max-w-4xl mx-auto mb-10">
            <h2 className="heading-font text-4xl font-bold text-white tracking-tight mb-4">Why Energy Audits Are Critical</h2>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto mb-10">
            <div className="rounded-3xl border-4 border-eurogold-400 shadow-[0_0_0_2px_rgba(212,168,67,0.25),0_0_40px_rgba(212,168,67,0.2)] overflow-hidden bg-[#030a16]">
              <video
                className="w-full aspect-video block bg-black"
                autoPlay
                loop
                muted
                playsInline
                controls
                preload="metadata"
                poster={ENERGY_VIDEO_POSTER}
              >
                <source src={ENERGY_VIDEO_MP4} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-8">
              <h3 className="heading-font text-xl font-bold text-red-600 mb-5">
                Unchecked energy inefficiencies often lead to:
              </h3>
              <div className="space-y-3">
                {[
                  'Excessive electricity and fuel costs',
                  'Overloaded and underperforming equipment',
                  'Poor power quality and system instability',
                  'Increased carbon emissions',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-white/85">
                    <i className="fas fa-triangle-exclamation text-red-500" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-green-500/30 bg-green-500/10 p-8">
              <h3 className="heading-font text-xl font-bold text-green-400 mb-5">
                A professionally conducted energy audit enables organizations to:
              </h3>
              <div className="space-y-3">
                {[
                  'Reduce energy costs by 10–30%',
                  'Improve operational reliability',
                  'Enhance asset life cycle',
                  'Achieve regulatory and sustainability targets',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-white/85">
                    <i className="fas fa-check-circle text-green-600" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100" aria-labelledby="ea-why-important-heading">
        <div className="container mx-auto px-6 max-w-6xl grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <h2
              id="ea-why-important-heading"
              className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-6 text-center lg:text-left"
            >
              Why Energy Audit is Important
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-5 text-center lg:text-left">
              Energy is one of the largest operational expenses for industries and commercial buildings. Without proper
              monitoring, a significant portion of energy is wasted due to inefficiencies.
            </p>
            <p className="heading-font text-xs uppercase tracking-[0.2em] text-euro-700 font-bold mb-4 text-center lg:text-left">
              An energy audit helps:
            </p>
            <ul className="space-y-3">
              {[
                'Identify energy-saving opportunities',
                'Reduce electricity and fuel costs',
                'Improve system performance',
                'Lower carbon footprint',
                'Enhance sustainability goals',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-700 font-medium"
                >
                  <i className="fas fa-check-circle text-euro-600 shrink-0" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full lg:col-span-7">
            {ENERGY_IMG_WHY_IMPORTANT ? (
              <div className="rounded-[2.5rem] overflow-hidden border border-slate-200 bg-slate-50 shadow-lg shadow-slate-200/50">
                <img
                  src={ENERGY_IMG_WHY_IMPORTANT}
                  alt="Why an energy audit is important — energy use, savings, and sustainability context"
                  className="block w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : (
              <div
                className="flex min-h-[280px] w-full flex-col items-center justify-center gap-4 rounded-[2.5rem] border-2 border-dashed border-slate-300 bg-linear-to-br from-slate-50 to-slate-100 px-8 py-14 text-center"
                role="img"
                aria-label="Image placeholder — add a file to public and set ENERGY_IMG_WHY_IMPORTANT in EnergyAuditPage.jsx"
              >
                <i className="fas fa-image text-5xl text-slate-300" aria-hidden />
                <p className="heading-font text-sm font-bold uppercase tracking-[0.15em] text-slate-400">Image placeholder</p>
                <p className="max-w-sm text-sm text-slate-500 leading-relaxed">
                  Drop your image into <span className="font-mono text-xs">public/</span>, then set{' '}
                  <span className="font-mono text-xs">ENERGY_IMG_WHY_IMPORTANT</span> to its path (e.g.{' '}
                  <span className="font-mono text-xs">/e1.webp</span>).
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="case-studies"
        className="scroll-mt-24 border-t-4 border-eurogold-400/40 py-24 md:py-28 bg-[#020812] text-white relative overflow-hidden isolate"
      >
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 80% 50% at 20% 0%, rgba(212,168,67,0.14), transparent 50%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 70% 45% at 80% 100%, rgba(212,168,67,0.08), transparent 45%)',
            }}
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(3,10,22,0.4)_0%,transparent_35%,rgba(0,0,0,0.35)_100%)]"
          aria-hidden
        />
        <div className="relative z-10 container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-14 md:mb-16">
            <p className="inline-flex items-center gap-2 text-eurogold-400 heading-font text-xs font-bold uppercase tracking-[0.25em] mb-4">
              <i className="fas fa-gem text-[10px]" aria-hidden />
              Case Studies
            </p>
            <h2 className="heading-font text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight max-w-4xl mx-auto leading-tight">
              Real Results from Our Energy Audits
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {caseStudies.map((cs, idx) => (
              <article
                key={`ea-case-${idx}`}
                className="rounded-[2rem] border border-eurogold-400/25 bg-[#0a1628] p-8 md:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] hover:border-eurogold-400/45 transition-colors"
              >
                <div className="flex items-start gap-3 mb-6">
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-eurogold-400/15 border border-eurogold-400/35 text-eurogold-400" aria-hidden>
                    <i className="fas fa-thumbtack text-sm" />
                  </span>
                  <div>
                    <h3 className="heading-font text-xl md:text-2xl font-bold text-white leading-snug">{cs.title}</h3>
                    <p className="mt-2 text-sm text-eurogold-400/95 font-semibold">
                      Client Type: <span className="text-white/90 font-medium">{cs.clientType}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-6 text-sm md:text-[15px] leading-relaxed">
                  <div>
                    <h4 className="heading-font text-[11px] uppercase tracking-[0.2em] text-white/45 font-bold mb-2">Problem</h4>
                    <p className="text-white/85">{cs.problem}</p>
                  </div>

                  <div>
                    <h4 className="heading-font text-[11px] uppercase tracking-[0.2em] text-white/45 font-bold mb-2">Key findings</h4>
                    <ul className="space-y-2 text-white/80">
                      {cs.findings.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="text-eurogold-400 shrink-0">▸</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="heading-font text-[11px] uppercase tracking-[0.2em] text-white/45 font-bold mb-2">Solution provided</h4>
                    <ul className="space-y-2 text-white/80">
                      {cs.solution.map((s) => (
                        <li key={s} className="flex gap-2">
                          <i className="fas fa-wrench text-eurogold-400/80 text-xs mt-1 shrink-0" aria-hidden />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-green-500/25 bg-green-500/10 px-5 py-4">
                    <h4 className="heading-font text-[11px] uppercase tracking-[0.2em] text-green-400/90 font-bold mb-3">Result</h4>
                    <ul className="space-y-2.5">
                      {cs.results.map((r) => (
                        <li key={r} className="flex items-start gap-2.5 text-white/90 font-medium">
                          <i className="fas fa-check-circle text-green-500 mt-0.5 shrink-0" aria-hidden />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f8fafc] border-t border-slate-200/80">
        <div className="container mx-auto px-6 text-center mb-12">
          <h2 className="heading-font text-4xl font-bold text-slate-900">Our Energy Audit Methodology</h2>
        </div>
        <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {methodologyPhases.map((step, idx) => (
            <div key={step.title} className="bg-white p-8 rounded-[2.5rem] border border-slate-100">
              <div className="w-16 h-16 bg-[#030a16] text-eurogold-400 rounded-2xl flex items-center justify-center mb-6">
                <i className={`fas ${step.icon} text-2xl`} />
              </div>
              <div className="text-4xl heading-font font-bold text-slate-100 mb-2">{String(idx + 1).padStart(2, '0')}</div>
              <h3 className="text-xl heading-font font-bold mb-3">{step.title}</h3>
              <p className="text-slate-500 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 bg-eurogold-400 p-12 rounded-[3rem] text-[#031022]">
            <h2 className="text-3xl heading-font font-bold mb-8">Scope Covered</h2>
            <ul className="space-y-3">
              {scopeItems.map((area) => (
                <li key={area} className="font-bold">
                  • {area}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
            {auditTypes.map((a) => (
              <div key={a.title} className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100">
                <h3 className="text-xl heading-font font-bold mb-3">{a.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
            <div className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 md:col-span-2">
              <h3 className="text-xl heading-font font-bold mb-3">Key deliverables</h3>
              <div className="grid sm:grid-cols-2 gap-3 text-slate-700 text-sm font-medium">
                {deliverables.map((d) => (
                  <div key={d} className="flex items-center gap-2">
                    <i className="fas fa-file-alt text-euro-600 shrink-0" />
                    {d}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#030a16] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,67,0.12)_0%,transparent_60%)]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-14">
            <h2 className="heading-font text-4xl md:text-5xl font-bold text-white tracking-tight">Industries We Serve</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesWeServe.map(({ name, src, alt }) => (
              <div
                key={name}
                className="rounded-3xl border border-eurogold-400/50 bg-white/5 p-5 hover:bg-white/8 hover:border-eurogold-400 transition-all"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-eurogold-400/35 bg-[#071224] mb-4 shadow-lg shadow-black/40">
                  <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </div>
                <p className="heading-font text-sm uppercase tracking-[0.1em] font-bold text-white text-center">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-font text-4xl font-bold text-slate-900 tracking-tight mb-8">
              Why Choose Us
            </h2>
            <div className="space-y-4">
              {whyChoose.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3">
                  <i className="fas fa-check-circle text-euro-600" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-slate-200 bg-slate-100 shadow-xl shadow-slate-200/80">
            <img
              src="/a1.png"
              alt="Eurocert headquarters — replace with your image in public if desired"
              className="h-full w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f8fafc]" aria-labelledby="ea-faq-heading">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 id="ea-faq-heading" className="text-3xl sm:text-4xl heading-font font-bold text-slate-900">
              <span className="mr-2" aria-hidden>
                ❓
              </span>
              Frequently Asked Questions (FAQs)
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left gap-4"
                >
                  <span className="text-lg heading-font font-bold text-slate-900 pr-2">{faq.q}</span>
                  <i className={`fas fa-chevron-down shrink-0 text-slate-400 transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                {activeFaq === i && (
                  <div className="px-8 pb-8 text-slate-600 leading-relaxed whitespace-pre-line">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative py-24 md:py-28 bg-[#030a16] text-white overflow-hidden"
        aria-labelledby="ea-testimonials-heading"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,168,67,0.12),transparent_55%)]" aria-hidden />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
            <div className="flex justify-center gap-1.5 mb-4" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <i key={i} className="fas fa-star text-eurogold-400 text-base sm:text-lg" />
              ))}
            </div>
            <p className="heading-font text-eurogold-400 text-[11px] font-bold uppercase tracking-[0.35em] mb-3">Testimonials</p>
            <h2 id="ea-testimonials-heading" className="heading-font text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {energyTestimonials.map((t, i) => (
              <blockquote
                key={i}
                className="rounded-[2rem] border border-eurogold-400/25 bg-[#0a1628] p-8 md:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.35)] flex flex-col relative group hover:border-eurogold-400/40 transition-colors"
              >
                <div className="absolute top-6 right-7 opacity-40 group-hover:opacity-60 transition-opacity" aria-hidden>
                  <i className="fas fa-quote-right text-3xl text-eurogold-400/30" />
                </div>
                <div className="flex gap-1 mb-5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }, (_, s) => (
                    <i key={s} className="fas fa-star text-eurogold-400 text-xs sm:text-sm" />
                  ))}
                </div>
                <p className="text-white/85 text-[15px] md:text-base leading-relaxed mb-8 flex-1 pr-4 italic relative z-10">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="pt-6 border-t border-white/10 relative z-10">
                  <cite className="not-italic text-sm md:text-[15px] text-eurogold-400/95 font-semibold heading-font tracking-wide">
                    &mdash; {t.attribution}
                  </cite>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-[#030a16] rounded-[4rem] p-12 md:p-24 text-center text-white">
            <h2 className="text-5xl md:text-7xl heading-font font-bold mb-8 tracking-tight">Optimize Energy. Cut Waste.</h2>
            <p className="text-xl md:text-2xl mb-12 text-slate-400 max-w-2xl mx-auto">
              Every day of inefficiency is a direct financial loss—act on data, not guesswork.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6">
              <Link
                href="/contact/"
                onClick={() => trackConsultationClick('footer')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 sm:px-12 sm:py-6 bg-eurogold-400 text-[#031022] rounded-2xl heading-font font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-eurogold-300 transition-colors gap-2"
              >
                Get Free Consultation <i className="fas fa-arrow-right text-xs" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => openLeadModal('footer')}
                className="w-full sm:w-auto px-10 py-5 sm:px-12 sm:py-6 bg-transparent border-2 border-white/25 text-white rounded-2xl heading-font font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-white/10 transition-colors"
              >
                Request Your Audit Now
              </button>
              <a
                href="tel:+917009007527"
                onClick={trackPhoneClick}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-5 bg-white/5 rounded-2xl border border-white/10 heading-font font-bold text-[11px] uppercase tracking-[0.2em]"
              >
                <i className="fas fa-phone text-eurogold-400 mr-2" aria-hidden />
                +91 7009007527
              </a>
              <a
                href="mailto:bdm@eurocert.in"
                onClick={trackEmailClick}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-5 bg-white/5 rounded-2xl border border-white/10 heading-font font-bold text-[11px] uppercase tracking-[0.2em] break-all sm:break-normal"
              >
                <i className="fas fa-envelope text-eurogold-400 mr-2 shrink-0" aria-hidden />
                bdm@eurocert.in
              </a>
            </div>
          </div>
        </div>
      </section>

      {leadModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 flex items-center justify-center p-4 sm:p-6"
            style={{ zIndex: 10000 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-[#030a16]/75 backdrop-blur-sm"
              aria-label="Close dialog"
              onClick={closeLeadModal}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="energy-lead-title"
              className="relative z-10 w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl shadow-black/25"
              onClick={(e) => e.stopPropagation()}
            >
            <button
              type="button"
              onClick={closeLeadModal}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors"
              aria-label="Close"
            >
              <i className="fas fa-times" />
            </button>

            {leadSubmitted ? (
              <div className="pt-4 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                  <i className="fas fa-check text-xl" aria-hidden />
                </div>
                <h2 id="energy-lead-title" className="heading-font text-2xl font-bold text-slate-900 mb-3">
                  Thank you
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8">We have received your request. Our team will contact you soon.</p>
                <button
                  type="button"
                  onClick={closeLeadModal}
                  className="rounded-2xl bg-eurogold-400 px-8 py-3 heading-font text-xs font-bold uppercase tracking-[0.15em] text-[#031022] hover:bg-eurogold-300 transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h2 id="energy-lead-title" className="heading-font pr-10 text-xl font-bold text-slate-900 sm:text-2xl mb-1">
                  Request an energy audit
                </h2>
                <p className="text-sm text-slate-500 mb-6">Fill in your details and we will get back to you shortly.</p>
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="ea-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                      Name
                    </label>
                    <input
                      id="ea-name"
                      name="name"
                      type="text"
                      required
                      value={leadForm.name}
                      onChange={handleLeadChange}
                      autoComplete="name"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-900 outline-none focus:border-eurogold-400 focus:ring-2 focus:ring-eurogold-400/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="ea-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                      Phone number
                    </label>
                    <input
                      id="ea-phone"
                      name="phone"
                      type="tel"
                      required
                      value={leadForm.phone}
                      onChange={handleLeadChange}
                      autoComplete="tel"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-900 outline-none focus:border-eurogold-400 focus:ring-2 focus:ring-eurogold-400/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="ea-company" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                      Company name
                    </label>
                    <input
                      id="ea-company"
                      name="companyName"
                      type="text"
                      required
                      value={leadForm.companyName}
                      onChange={handleLeadChange}
                      autoComplete="organization"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-900 outline-none focus:border-eurogold-400 focus:ring-2 focus:ring-eurogold-400/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="ea-msg" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                      Message
                    </label>
                    <textarea
                      id="ea-msg"
                      name="message"
                      required
                      rows={4}
                      value={leadForm.message}
                      onChange={handleLeadChange}
                      className="w-full resize-y rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-900 outline-none focus:border-eurogold-400 focus:ring-2 focus:ring-eurogold-400/20"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={leadSubmitting}
                    className="mt-2 w-full rounded-2xl bg-eurogold-400 py-4 heading-font text-xs font-bold uppercase tracking-[0.15em] text-[#031022] hover:bg-eurogold-300 disabled:opacity-60 disabled:pointer-events-none"
                  >
                    {leadSubmitting ? 'Sending…' : 'Submit request'}
                  </button>
                </form>
              </>
            )}
            </div>
          </div>,
          document.body
        )}

      <Footer />
    </div>
  )
}
