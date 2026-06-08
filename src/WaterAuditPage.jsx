'use client'

import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import TopBar from '@/components/TopBar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { sendToSheet } from '@/utils/sendToSheet'
import { pushDataLayer } from '@/lib/pushDataLayer'

const WATER_AUDIT_PAGE_PATH = '/water-audit/'
const WATER_VIDEO_WHY_IMPORTANT = '/w4.mp4'

const methodologyPhases = [
  {
    title: 'Preliminary assessment and data review',
    icon: 'fa-file-invoice-dollar',
    desc: 'Review water bills, historical records, and operating logs to establish baseline consumption and identify irregular patterns.',
  },
  {
    title: 'Water flow mapping and balance development',
    icon: 'fa-diagram-project',
    desc: 'Map the full network from source to discharge and build a complete water balance to identify unaccounted losses.',
  },
  {
    title: 'Site inspection and system evaluation',
    icon: 'fa-magnifying-glass-location',
    desc: 'Inspect storage tanks, pumps, valves, pipelines, and end-use points to locate operational and infrastructure gaps.',
  },
  {
    title: 'Measurement and diagnostic analysis',
    icon: 'fa-gauge-high',
    desc: 'Measure flow, pressure, and process performance, including hidden leak detection using engineering diagnostics.',
  },
  {
    title: 'Performance analysis and conservation opportunities',
    icon: 'fa-droplet',
    desc: 'Analyze high-consumption areas and recommend practical water-saving opportunities with feasibility and ROI focus.',
  },
  {
    title: 'Reporting and implementation plan',
    icon: 'fa-clipboard-check',
    desc: 'Deliver a detailed report with losses, recommendations, priorities, and a clear action roadmap.',
  },
]

const scopeItems = [
  'Water sources (municipal, borewell, recycled systems)',
  'Storage, pumping, and distribution infrastructure',
  'Process, utility, and domestic consumption points',
  'Wastewater generation and treatment systems',
  'Water recycling and reuse opportunities',
  'Monitoring and control mechanisms',
]

const benefits = [
  'Reduce overall water consumption and utility cost',
  'Identify hidden leakages and prevent avoidable losses',
  'Improve system reliability and operational efficiency',
  'Lower maintenance burden with preventive action',
  'Strengthen environmental compliance and sustainability performance',
  'Enable data-driven planning for long-term resource management',
]

const whyChoose = [
  'Certified and experienced water audit professionals',
  'Advanced diagnostic tools and flow analysis methods',
  'Detailed reports with practical implementation roadmap',
  'Strong compliance and sustainability domain expertise',
  'Focus on measurable savings and long-term performance',
]

const whyImportantPoints = [
  'Helps identify hidden water losses such as leakages, overflows, and inefficient usage.',
  'Provides clear visibility into water consumption patterns across the facility.',
  'Enables organizations to reduce water consumption and lower utility costs.',
  'Improves operational efficiency by optimizing water usage in processes and systems.',
  'Reduces energy consumption associated with water pumping, heating, and treatment.',
  'Supports sustainability initiatives by minimizing water wastage and environmental impact.',
  'Ensures compliance with regulatory requirements and environmental standards.',
  'Helps in early detection of system issues, preventing major failures and costly repairs.',
  'Enhances resource planning and long-term water management strategies.',
  'Strengthens the organization’s commitment to responsible and sustainable operations.',
]

const industriesWeServe = [
  {
    name: 'Manufacturing & Industrial Units',
    src: '/y1.webp',
    alt: 'Manufacturing and industrial water systems and process infrastructure.',
  },
  {
    name: 'Commercial Buildings',
    src: '/y7.png',
    alt: 'Commercial buildings with centralized water distribution and utility systems.',
  },
  {
    name: 'Hospitals',
    src: '/ee2.webp',
    alt: 'Hospital infrastructure with critical water usage and sanitation systems.',
  },
  {
    name: 'Data Centers',
    src: '/y5.webp',
    alt: 'Data center infrastructure with process cooling and utility water demands.',
  },
  {
    name: 'Hotels & Malls',
    src: '/ee3.webp',
    alt: 'Large hospitality and retail complexes with high water consumption patterns.',
  },
  {
    name: 'Educational Institutions',
    src: '/ee4.webp',
    alt: 'Educational campuses with distributed domestic and utility water usage.',
  },
]

const complianceItems = [
  { label: 'Water efficiency best-practice frameworks', icon: 'fa-scale-balanced' },
  { label: 'Environmental management alignment (ISO 14001 context)', icon: 'fa-certificate' },
  { label: 'Regulatory and discharge compliance support', icon: 'fa-clipboard-list' },
]

const faqs = [
  {
    q: 'What is the purpose of a Water Audit?',
    a: 'A Water Audit evaluates water flow and usage across your facility to identify inefficiencies, quantify losses, and define practical improvement actions.',
  },
  {
    q: 'How much savings can be achieved?',
    a: 'Most organizations achieve approximately 15% to 40% reduction in water consumption after implementing recommended corrective measures.',
  },
  {
    q: 'What deliverables are provided?',
    a: 'You receive a detailed report with water balance analysis, loss points, prioritized recommendations, and a structured implementation roadmap.',
  },
  {
    q: 'How long does the audit take?',
    a: 'Duration depends on facility size and process complexity, generally ranging from a few days to several weeks.',
  },
]

const testimonials = [
  {
    quote:
      'The audit gave us complete clarity on our water usage and helped us eliminate major inefficiencies. The results were measurable and immediate.',
    attribution: 'Operations Head, Industrial Facility',
    rating: 5,
  },
  {
    quote:
      'A highly professional and structured approach. Their recommendations significantly improved our water management and reduced costs.',
    attribution: 'Facility Manager, Commercial Complex',
    rating: 5,
  },
]

const emptyLeadForm = { name: '', phone: '', companyName: '', message: '' }

export default function WaterAuditPage() {
  const [activeFaq, setActiveFaq] = useState(null)
  const [leadModalOpen, setLeadModalOpen] = useState(false)
  const [leadSubmitted, setLeadSubmitted] = useState(false)
  const [leadSubmitting, setLeadSubmitting] = useState(false)
  const [leadForm, setLeadForm] = useState(emptyLeadForm)

  const trackClick = useCallback((event, ctaLocation) => {
    try {
      pushDataLayer({ event, page_path: WATER_AUDIT_PAGE_PATH, cta_location: ctaLocation })
    } catch {
      /* non-blocking */
    }
  }, [])

  const openLeadModal = useCallback((ctaLocation = 'hero') => {
    setLeadForm(emptyLeadForm)
    setLeadSubmitted(false)
    setLeadSubmitting(false)
    setLeadModalOpen(true)
    trackClick('water_audit_modal_open', ctaLocation)
  }, [trackClick])

  const closeLeadModal = useCallback(() => {
    setLeadModalOpen(false)
    setLeadSubmitted(false)
    setLeadSubmitting(false)
    setLeadForm(emptyLeadForm)
    trackClick('water_audit_modal_close', 'modal')
  }, [trackClick])

  const handleLeadChange = (e) => {
    const { name, value } = e.target
    setLeadForm((p) => ({ ...p, [name]: value }))
  }

  const handleLeadSubmit = async (e) => {
    e.preventDefault()
    setLeadSubmitting(true)
    try {
      await sendToSheet('WaterAuditRequest', {
        name: leadForm.name,
        phone: leadForm.phone,
        companyName: leadForm.companyName,
        message: leadForm.message,
        formSource: 'Water Audit page',
      })
      trackClick('water_audit_form_submit', 'modal')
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
    trackClick('water_audit_page_view', 'page')
  }, [trackClick])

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
          src="/w1.webp"
          alt="Water audit team inspecting industrial water pipelines"
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
          fetchPriority="high"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(3,16,34,0.86)_0%,rgba(10,36,99,0.78)_52%,rgba(14,116,144,0.72)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,168,67,0.18),transparent_55%)]" />
        <div className="relative z-10 container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="heading-font text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-white leading-[1.08] mb-5 tracking-tight">
              Comprehensive Water Audit Services for Industrial &amp; Commercial Facilities
            </h1>
            <p className="text-white/90 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto lg:mx-0 mb-5">
              Gain complete visibility into your water consumption, identify hidden losses, and implement data-driven strategies to reduce costs, improve operational efficiency, and achieve sustainable water management.
            </p>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto lg:mx-0 mb-8">
              Our engineering-led audits combine on-site inspection, advanced diagnostics, and detailed analysis to deliver measurable savings and long-term performance improvements.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => openLeadModal('hero_primary')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 bg-eurogold-400 text-[#031022] rounded-2xl heading-font font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-eurogold-300 transition-colors"
              >
                Request Water Audit
              </button>
              <Link
                href="/contact/"
                onClick={() => trackClick('water_audit_consultation_click', 'hero_secondary')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 border-2 border-white/20 text-white rounded-2xl heading-font font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-white/10 transition-colors"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 p-2 sm:p-3 shadow-2xl shadow-black/30">
            <img
              src="/w2.webp"
              alt="Industrial water pipeline network for water audit systems"
              className="w-full h-full max-h-[430px] object-cover rounded-2xl"
              decoding="async"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-font text-3xl sm:text-4xl font-bold mb-6 text-[#031022]">What is a Water Audit?</h2>
            <p className="text-slate-700 leading-relaxed mb-5">
              A Water Audit is a detailed and systematic assessment of water flow across a facility. It involves tracking water from its point of entry through distribution networks, consumption points, and eventual discharge or reuse.
            </p>
            <p className="text-slate-700 leading-relaxed mb-5">
              The purpose of the audit is to establish a complete water balance, which helps in identifying discrepancies between water input and actual usage. These discrepancies often indicate losses due to leakages, inefficiencies, or operational gaps.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Unlike basic inspections, a professional water audit combines data analysis, field measurements, and system evaluation to provide a clear and accurate understanding of water usage patterns and performance.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
            <img
              src="/w2.webp"
              alt="Water audit image placeholder showing industrial water system"
              className="w-full h-full max-h-[430px] object-cover rounded-2xl"
              decoding="async"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="relative py-20 bg-[#030a16] text-white overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,168,67,0.14),transparent_55%)]" aria-hidden />
        <div className="container mx-auto px-6">
          <h2 className="heading-font text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center mb-10">
            Why Water Audit is Important
          </h2>
          <div className="rounded-3xl border-2 border-eurogold-400 bg-[#030a16] p-2 shadow-[0_0_0_1px_rgba(212,168,67,0.35),0_18px_50px_rgba(212,168,67,0.25)] mb-10">
            <video
              className="w-full h-[260px] sm:h-[380px] md:h-[480px] lg:h-[560px] object-cover rounded-2xl"
              src={WATER_VIDEO_WHY_IMPORTANT}
              autoPlay
              loop
              muted
              playsInline
              controls
              preload="metadata"
            />
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0a1628] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)] max-w-6xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-4">
              {whyImportantPoints.map((point) => (
                <article
                  key={point}
                  className="rounded-2xl border border-white/10 bg-white/3 p-4 sm:p-5 flex items-start gap-3"
                >
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-eurogold-400/20 text-eurogold-300">
                    <i className="fas fa-check text-[11px]" aria-hidden />
                  </span>
                  <p className="text-white/85 leading-relaxed text-sm sm:text-[15px]">{point}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="heading-font text-center text-3xl sm:text-4xl md:text-5xl font-bold text-[#031022] mb-14">
            Our Water Audit Methodology
          </h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {methodologyPhases.map((step) => (
              <article key={step.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
                <i className={`fas ${step.icon} text-eurogold-500 text-2xl mb-4`} aria-hidden />
                <h3 className="heading-font text-xl font-bold text-[#031022] mb-3">{step.title}</h3>
                <p className="text-slate-700 leading-relaxed">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 xl:gap-10">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm">
              <p className="heading-font text-eurogold-500 text-xs font-bold uppercase tracking-[0.3em] mb-3">Coverage</p>
              <h2 className="heading-font text-3xl sm:text-4xl font-bold mb-5 text-[#031022]">Scope of Water Audit</h2>
              <p className="text-slate-700 leading-relaxed mb-6">
                Our assessment covers the full lifecycle of water within your facility so no loss point is overlooked.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {scopeItems.map((item) => (
                  <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex items-start gap-3">
                    <i className="fas fa-check-circle mt-1 text-eurogold-500" aria-hidden />
                    <span className="text-slate-700 text-sm sm:text-[15px] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm">
              <p className="heading-font text-eurogold-500 text-xs font-bold uppercase tracking-[0.3em] mb-3">Outcomes</p>
              <h2 className="heading-font text-3xl sm:text-4xl font-bold mb-5 text-[#031022]">Key Benefits</h2>
              <div className="space-y-3">
                {benefits.map((item) => (
                  <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex items-start gap-3">
                    <i className="fas fa-droplet mt-1 text-eurogold-500" aria-hidden />
                    <span className="text-slate-700 text-sm sm:text-[15px] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </article>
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
              <article
                key={name}
                className="rounded-3xl border border-eurogold-400/50 bg-white/5 p-5 hover:bg-white/8 hover:border-eurogold-400 transition-all"
              >
                <div className="aspect-4/3 rounded-2xl overflow-hidden border border-eurogold-400/35 bg-[#071224] mb-4 shadow-lg shadow-black/40">
                  <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </div>
                <p className="heading-font text-sm uppercase tracking-widest font-bold text-white text-center">{name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-[#030a16] text-white overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,67,0.14),transparent_55%)]" aria-hidden />
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <h2 className="heading-font text-3xl sm:text-4xl font-bold text-center mb-14">Case-Based Insights</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <article className="rounded-3xl border border-eurogold-400/20 bg-[#0a1628] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <h3 className="heading-font text-2xl font-bold text-white mb-6">Industrial Manufacturing Unit</h3>

              <p className="text-white/75 text-sm uppercase tracking-[0.18em] heading-font mb-2">Challenge</p>
              <p className="text-white/90 leading-relaxed mb-5">High water consumption with no visibility of usage</p>

              <p className="text-white/75 text-sm uppercase tracking-[0.18em] heading-font mb-2">Key Findings</p>
              <ul className="space-y-2 mb-5 text-white/85">
                <li>- Undetected pipeline leakages</li>
                <li>- Excessive process water usage</li>
                <li>- Absence of recycling systems</li>
              </ul>

              <p className="text-white/75 text-sm uppercase tracking-[0.18em] heading-font mb-2">Solutions Implemented</p>
              <ul className="space-y-2 mb-5 text-white/85">
                <li>- Leak detection and repair</li>
                <li>- Process optimization</li>
                <li>- Installation of water reuse systems</li>
              </ul>

              <p className="text-white/75 text-sm uppercase tracking-[0.18em] heading-font mb-2">Outcome</p>
              <ul className="space-y-2 text-white/90">
                <li className="flex items-start gap-2"><span className="text-eurogold-400">✔</span><span>32% reduction in water consumption</span></li>
                <li className="flex items-start gap-2"><span className="text-eurogold-400">✔</span><span>Significant cost savings</span></li>
                <li className="flex items-start gap-2"><span className="text-eurogold-400">✔</span><span>Improved sustainability metrics</span></li>
              </ul>
            </article>

            <article className="rounded-3xl border border-eurogold-400/20 bg-[#0a1628] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <h3 className="heading-font text-2xl font-bold text-white mb-6">Commercial Facility</h3>

              <p className="text-white/75 text-sm uppercase tracking-[0.18em] heading-font mb-2">Challenge</p>
              <p className="text-white/90 leading-relaxed mb-5">Rising water bills and inefficient distribution</p>

              <p className="text-white/75 text-sm uppercase tracking-[0.18em] heading-font mb-2">Key Findings</p>
              <ul className="space-y-2 mb-5 text-white/85">
                <li>- Overflow losses from tanks</li>
                <li>- Inefficient plumbing fixtures</li>
                <li>- Poor monitoring systems</li>
              </ul>

              <p className="text-white/75 text-sm uppercase tracking-[0.18em] heading-font mb-2">Solutions Implemented</p>
              <ul className="space-y-2 mb-5 text-white/85">
                <li>- Smart water monitoring</li>
                <li>- Fixture upgrades</li>
                <li>- System optimization</li>
              </ul>

              <p className="text-white/75 text-sm uppercase tracking-[0.18em] heading-font mb-2">Outcome</p>
              <ul className="space-y-2 text-white/90">
                <li className="flex items-start gap-2"><span className="text-eurogold-400">✔</span><span>25% reduction in water costs</span></li>
                <li className="flex items-start gap-2"><span className="text-eurogold-400">✔</span><span>Improved system control</span></li>
                <li className="flex items-start gap-2"><span className="text-eurogold-400">✔</span><span>Enhanced operational efficiency</span></li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-font text-4xl font-bold text-slate-900 tracking-tight mb-8">Why Choose Us</h2>
            <div className="space-y-4">
              {whyChoose.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3"
                >
                  <i className="fas fa-check-circle text-euro-600" aria-hidden />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full aspect-4/3 rounded-[2.5rem] overflow-hidden border border-slate-200 bg-slate-100 shadow-xl shadow-slate-200/80">
            <img
              src="/a1.png"
              alt="Eurocert headquarters: modern office building with illuminated facade."
              className="h-full w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-[#030a16] text-white">
        <div className="container mx-auto px-6">
          <h2 className="heading-font text-3xl sm:text-4xl font-bold text-center mb-14">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <blockquote key={i} className="rounded-4xl border border-eurogold-400/25 bg-[#0a1628] p-8">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }, (_, s) => (
                    <i key={s} className="fas fa-star text-eurogold-400 text-sm" aria-hidden />
                  ))}
                </div>
                <p className="text-white/85 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <cite className="not-italic text-eurogold-400">{t.attribution}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="heading-font text-3xl sm:text-4xl font-bold mb-6 text-[#031022]">Compliance & Standards</h2>
          <p className="text-slate-700 leading-relaxed mb-6">
            Our Water Audit Services align with recognized frameworks and regulatory expectations, helping organizations improve water efficiency while strengthening compliance readiness.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {complianceItems.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-700">
                <i className={`fas ${item.icon} text-eurogold-500 mr-2`} aria-hidden />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="heading-font text-3xl sm:text-4xl font-bold mb-10 text-[#031022] text-center">FAQs</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx
              return (
                <article key={faq.q} className="rounded-2xl border border-slate-200 bg-white">
                  <button
                    type="button"
                    className="w-full text-left p-5 sm:p-6 flex justify-between items-center gap-4"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                  >
                    <span className="heading-font text-lg text-[#031022]">{faq.q}</span>
                    <i className={`fas ${isOpen ? 'fa-minus' : 'fa-plus'} text-eurogold-500`} aria-hidden />
                  </button>
                  {isOpen && <p className="px-5 sm:px-6 pb-6 text-slate-700 leading-relaxed">{faq.a}</p>}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-[#030a16] rounded-[4rem] p-12 md:p-24 text-center text-white">
            <h2 className="text-5xl md:text-7xl heading-font font-bold mb-8 tracking-tight">Take Control of Your Water Usage Today</h2>
            <p className="text-xl md:text-2xl mb-12 text-slate-400 max-w-3xl mx-auto">
              Unmanaged water consumption drives continuous losses. A structured audit helps you identify inefficiencies, reduce cost, and improve sustainability.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => openLeadModal('footer_primary')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 sm:px-12 sm:py-6 bg-eurogold-400 text-[#031022] rounded-2xl heading-font font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-eurogold-300 transition-colors gap-2"
              >
                Request Your Water Audit
              </button>
              <Link
                href="/contact/"
                onClick={() => trackClick('water_audit_consultation_click', 'footer_secondary')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 sm:px-12 sm:py-6 bg-transparent border-2 border-white/25 text-white rounded-2xl heading-font font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-white/10 transition-colors"
              >
                Get Detailed Water Efficiency Report
              </Link>
              <a
                href="mailto:bdm@eurocert.in"
                onClick={() => trackClick('water_audit_email_click', 'footer_email')}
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
          <div className="fixed inset-0 flex items-center justify-center p-4 sm:p-6" style={{ zIndex: 10000 }}>
            <button
              type="button"
              className="absolute inset-0 bg-[#030a16]/75 backdrop-blur-sm"
              aria-label="Close dialog"
              onClick={closeLeadModal}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="water-lead-title"
              className="relative z-10 w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl shadow-black/25"
              onClick={(e) => e.stopPropagation()}
            >
              {leadSubmitted ? (
                <div className="pt-4 text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                    <i className="fas fa-check text-xl" aria-hidden />
                  </div>
                  <h2 id="water-lead-title" className="heading-font text-2xl font-bold text-slate-900 mb-3">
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
                  <h2 id="water-lead-title" className="heading-font pr-10 text-xl font-bold text-slate-900 sm:text-2xl mb-1">
                    Request a water audit
                  </h2>
                  <p className="text-sm text-slate-500 mb-6">Fill in your details and we will get back to you shortly.</p>
                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="wa-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                        Full name
                      </label>
                      <input
                        id="wa-name"
                        name="name"
                        value={leadForm.name}
                        onChange={handleLeadChange}
                        required
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-eurogold-500 focus:ring-2 focus:ring-eurogold-200"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="wa-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                        Phone number
                      </label>
                      <input
                        id="wa-phone"
                        name="phone"
                        value={leadForm.phone}
                        onChange={handleLeadChange}
                        required
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-eurogold-500 focus:ring-2 focus:ring-eurogold-200"
                        placeholder="+91"
                      />
                    </div>
                    <div>
                      <label htmlFor="wa-company" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                        Company name
                      </label>
                      <input
                        id="wa-company"
                        name="companyName"
                        value={leadForm.companyName}
                        onChange={handleLeadChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-eurogold-500 focus:ring-2 focus:ring-eurogold-200"
                        placeholder="Organization"
                      />
                    </div>
                    <div>
                      <label htmlFor="wa-message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                        Message
                      </label>
                      <textarea
                        id="wa-message"
                        name="message"
                        value={leadForm.message}
                        onChange={handleLeadChange}
                        rows={4}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-eurogold-500 focus:ring-2 focus:ring-eurogold-200"
                        placeholder="Share your facility type and audit requirement"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={leadSubmitting}
                      className="w-full rounded-2xl bg-eurogold-400 px-6 py-3 heading-font text-xs font-bold uppercase tracking-[0.15em] text-[#031022] hover:bg-eurogold-300 transition-colors disabled:opacity-60"
                    >
                      {leadSubmitting ? 'Submitting...' : 'Submit request'}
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
