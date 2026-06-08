'use client'

import { useState, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import TopBar from '@/components/TopBar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { sendToSheet } from '@/utils/sendToSheet'
import { pushDataLayer } from '@/lib/pushDataLayer'

/** In `next dev`, ease load on very large hero assets and swap autoplay video for a still (production unchanged). */
const IS_DEV = process.env.NODE_ENV === 'development'

const processSteps = [
  { title: 'Site Inspection', desc: 'Detailed inspection of electrical panels, wiring systems, earthing and grounding, and load distribution.', icon: 'fa-search' },
  { title: 'Risk Identification', desc: 'Spotting overloaded circuits, faulty wiring, fire hazards, and improper installations.', icon: 'fa-triangle-exclamation' },
  { title: 'Testing & Measurements', desc: 'Insulation resistance test, earth resistance testing, and thermography for hotspot detection.', icon: 'fa-temperature-high' },
  { title: 'Compliance Check', desc: 'Verification against IS Standards, IEC Standards, and industry-specific regulations.', icon: 'fa-check-circle' },
  { title: 'Detailed Report', desc: 'Comprehensive risk classification, expert recommendations, and a corrective action plan.', icon: 'fa-file-lines' },
]

const keyAreas = ['Electrical panels & switchgear', 'Transformers & generators', 'Earthing & lightning protection', 'Cables & wiring systems', 'UPS & backup systems', 'Load analysis & distribution']
const industries = ['Manufacturing', 'Construction', 'Hospitals', 'IT & Data Centers', 'Commercial Buildings', 'Warehouses']

const industriesWeServe = [
  {
    name: 'Manufacturing',
    src: '/y1.webp',
    alt: 'Electronics manufacturing floor with technicians working on circuit boards and precision assembly equipment.',
  },
  {
    name: 'Construction',
    src: '/y2.webp',
    alt: 'Large-scale construction site with cranes, steel framework, heavy machinery and workers in safety gear.',
  },
  {
    name: 'Hospitals',
    src: '/y4.png',
    alt: 'Modern healthcare campus with emergency services, diagnostics buildings and medical infrastructure.',
  },
  {
    name: 'IT & Data Centers',
    src: '/y5.webp',
    alt: 'Aerial view of a high-tech campus with advanced diagnostics, computing and critical facility infrastructure.',
  },
  {
    name: 'Commercial Buildings',
    src: '/y7.png',
    alt: 'Modern commercial and logistics hub with office towers, innovation buildings and solar-equipped facilities.',
  },
  {
    name: 'Warehouses',
    src: '/y8.webp',
    alt: 'Distribution and fulfillment warehouses with loading docks, trucks and rail logistics at twilight.',
  },
]

const caseStudies = [
  {
    title: 'Case Study 1 - Manufacturing Unit',
    clientType: 'Large Manufacturing Plant',
    problem: 'Frequent electrical faults and unexpected equipment shutdowns',
    findings: ['Overloaded circuits', 'Improper earthing', 'Loose electrical connections'],
    solution: ['Load redistribution', 'Earthing system correction', 'Preventive maintenance plan'],
    results: ['40% reduction in downtime', 'Improved equipment efficiency', 'Enhanced workplace safety'],
  },
  {
    title: 'Case Study 2 - Commercial Building',
    clientType: 'Multi-floor Office Complex',
    problem: 'High risk of electrical fire due to outdated wiring',
    findings: ['Damaged insulation', 'Overheating panels', 'Poor cable management'],
    solution: ['Wiring replacement', 'Panel upgrades', 'Structured cable layout'],
    results: ['Eliminated fire hazards', 'Compliance with safety standards', 'Increased system reliability'],
  },
]

const faqs = [
  { q: 'What is an Electrical Safety Audit?', a: 'It is a systematic evaluation of electrical systems, installations, and practices to identify hazards, ensure compliance with safety standards, and reduce risks such as electrical fires, shocks, and equipment failures.' },
  { q: 'How often should audits be conducted?', a: 'Audits should typically be conducted annually or as per specific industry requirements to ensure ongoing safety and compliance.' },
  { q: 'Who needs this audit?', a: 'Industries, commercial buildings, data centers, hospitals, and any facility with electrical installations require regular audits to prevent accidents and legal penalties.' },
]

const esaTestimonials = [
  {
    quote:
      'The audit helped us identify critical electrical risks we were completely unaware of. Their team provided a clear action plan, and we successfully avoided potential downtime and safety incidents.',
    attribution: 'Operations Manager, Manufacturing Industry',
    rating: 5,
  },
  {
    quote:
      'Highly professional and detailed audit process. The thermal imaging and testing revealed hidden issues in our system. Their recommendations improved our overall safety and compliance.',
    attribution: 'Facility Head, Commercial Building',
    rating: 5,
  },
]

const emptyAuditRequest = { name: '', phone: '', companyName: '', message: '' }

export default function ElectricalSafetyAuditNew() {
  const [activeFaq, setActiveFaq] = useState(null)
  const [auditModalOpen, setAuditModalOpen] = useState(false)
  const [auditFormSubmitted, setAuditFormSubmitted] = useState(false)
  const [auditSubmitting, setAuditSubmitting] = useState(false)
  const [auditForm, setAuditForm] = useState(emptyAuditRequest)

  const openAuditModal = useCallback(() => {
    setAuditForm(emptyAuditRequest)
    setAuditFormSubmitted(false)
    setAuditSubmitting(false)
    setAuditModalOpen(true)
    pushDataLayer({
      event: 'esa_audit_modal_open',
      page_path: '/electrical-safety-audit',
    })
  }, [])

  const closeAuditModal = useCallback(() => {
    setAuditModalOpen(false)
    setAuditFormSubmitted(false)
    setAuditSubmitting(false)
    setAuditForm(emptyAuditRequest)
  }, [])

  const trackEsaEmailClick = useCallback(() => {
    try {
      pushDataLayer({
        event: 'esa_email_click',
        page_path: '/electrical-safety-audit',
        cta_location: 'footer',
      })
    } catch {
      /* non-blocking */
    }
  }, [])

  const handleAuditFieldChange = (e) => {
    const { name, value } = e.target
    setAuditForm((p) => ({ ...p, [name]: value }))
  }

  const handleAuditFormSubmit = async (e) => {
    e.preventDefault()
    setAuditSubmitting(true)
    try {
      await sendToSheet('ElectricalSafetyAuditRequest', {
        name: auditForm.name,
        phone: auditForm.phone,
        companyName: auditForm.companyName,
        message: auditForm.message,
        formSource: 'Electrical Safety Audit page',
      })
      pushDataLayer({
        event: 'esa_audit_form_submit',
        page_path: '/electrical-safety-audit',
      })
      setAuditFormSubmitted(true)
      setAuditForm(emptyAuditRequest)
    } catch (err) {
      console.error(err)
      alert('Something went wrong. Please try again or use the Contact page.')
    } finally {
      setAuditSubmitting(false)
    }
  }

  useEffect(() => {
    pushDataLayer({
      event: 'electrical_safety_audit_page_view',
      page_path: '/electrical-safety-audit',
    })
  }, [])

  useEffect(() => {
    if (!auditModalOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [auditModalOpen])

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <TopBar />
      <Navbar />

      <section className="relative min-h-[56vh] pt-12 pb-24 lg:pt-20 overflow-x-hidden">
        <img
          src="/Gemini_Generated_Image_ocr7cpocr7cpocr7.png"
          alt="Electrical safety audit background"
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
          fetchPriority={IS_DEV ? 'low' : 'high'}
          loading={IS_DEV ? 'lazy' : 'eager'}
        />
        <div className="absolute inset-0 bg-[#030a16]/75"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,168,67,0.18),transparent_55%)]"></div>
        <div className="relative z-10 container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full border border-eurogold-400/30 bg-eurogold-400/10 text-eurogold-400 text-xs heading-font font-bold mb-6 uppercase tracking-[0.2em]">
              <i className="fas fa-shield-halved"></i> Compliance & Safety
            </div>
            <h1 className="heading-font text-5xl md:text-7xl font-bold text-white leading-[0.95] mb-8 tracking-tight">
              Electrical Safety Audit <span className="text-eurogold-400">Services</span>
            </h1>
            <p className="text-xl text-white/70 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              Identify electrical risks, ensure regulatory compliance, and protect your people, assets, and operations with our expert electrical safety audits.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/contact/"
                className="w-full sm:w-auto px-10 py-5 bg-eurogold-400 text-[#031022] rounded-2xl heading-font font-bold text-sm uppercase tracking-[0.15em] hover:bg-eurogold-300 transition-all inline-flex items-center justify-center gap-3"
              >
                Get Free Consultation <i className="fas fa-arrow-right"></i>
              </Link>
              <button
                type="button"
                onClick={openAuditModal}
                className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-white/25 text-white rounded-2xl heading-font font-bold text-sm uppercase tracking-[0.15em] hover:bg-white/10 transition-all"
              >
                Request Audit Now
              </button>
            </div>
          </div>

          <div className="w-full aspect-square bg-white/10 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white/20 relative">
            <img
              src="/Gemini_Generated_Image_peu3vqpeu3vqpeu3%20%281%29.png"
              alt="Electrical safety audit team inspecting control panel"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5">
            <h2 className="heading-font text-4xl font-bold text-slate-900 mb-6 tracking-tight">About Electrical Safety Audit</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Electrical Safety Audit is a systematic evaluation of electrical systems, installations, and practices to identify hazards, ensure compliance with safety standards, and reduce risks such as electrical fires, shocks, and equipment failures.
            </p>
            <p className="heading-font text-xs uppercase tracking-[0.2em] text-euro-700 font-bold mb-4">Our audit helps organizations:</p>
            <div className="space-y-3">
              {[
                'Detect hidden electrical risks',
                'Improve system reliability',
                'Ensure legal compliance',
                'Enhance workplace safety',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3">
                  <i className="fas fa-check-circle text-euro-600"></i>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full rounded-[2.5rem] overflow-hidden border border-slate-200 bg-slate-100 lg:col-span-7">
            <img
              src="/oooo.webp"
              alt="Electrical auditor performing safety checks"
              className="block w-full h-auto"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#030a16] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.12)_0%,transparent_60%)]"></div>
        <div className="container mx-auto px-6">
          <div className="relative z-10 text-center max-w-4xl mx-auto mb-10">
            <h2 className="heading-font text-4xl font-bold text-white tracking-tight mb-4">Why Electrical Safety Audit is Important</h2>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto mb-10">
            <div className="rounded-3xl border-4 border-eurogold-400 shadow-[0_0_0_2px_rgba(212,168,67,0.25),0_0_40px_rgba(212,168,67,0.2)] overflow-hidden bg-[#030a16]">
              {IS_DEV ? (
                <img
                  src="/oooo.webp"
                  alt="Video preview (full video loads in production build)"
                  className="w-full aspect-video block object-cover bg-black"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <video
                  className="w-full aspect-video block bg-black"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  controls
                  poster="/oooo.webp"
                >
                  <source src="/Electrical_Safety_Audit_Video_Ready.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-8">
              <h3 className="heading-font text-xl font-bold text-red-600 mb-5">Electrical failures are one of the leading causes of:</h3>
              <div className="space-y-3">
                {[
                  'Industrial fires',
                  'Equipment breakdowns',
                  'Workplace accidents',
                  'Financial losses',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-white/85">
                    <i className="fas fa-triangle-exclamation text-red-500"></i>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-red-300 font-semibold">Without proper audits, risks increase significantly.</p>
            </div>

            <div className="rounded-3xl border border-green-500/30 bg-green-500/10 p-8">
              <h3 className="heading-font text-xl font-bold text-green-400 mb-5">Our audits help you:</h3>
              <div className="space-y-3">
                {[
                  'Prevent electrical accidents',
                  'Avoid legal penalties',
                  'Reduce downtime',
                  'Improve operational efficiency',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-white/85">
                    <i className="fas fa-check-circle text-green-600"></i>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="heading-font text-4xl font-bold text-slate-900 tracking-tight mb-10 text-center">
              Benefits of Electrical Safety Audit
            </h2>
            <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-8">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  'Prevent electrical fires and accidents',
                  'Ensure compliance with safety regulations',
                  'Reduce operational downtime',
                  'Extend equipment life',
                  'Improve energy efficiency',
                  'Enhance employee safety',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-slate-700">
                    <i className="fas fa-check-circle text-euro-600"></i>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="case-studies"
        className="scroll-mt-24 border-t-4 border-eurogold-400/40 py-24 md:py-28 bg-[#020812] text-white relative overflow-hidden isolate"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(212,168,67,0.14)_0%,transparent_50%),radial-gradient(ellipse_at_80%_100%,rgba(212,168,67,0.08)_0%,transparent_45%)]"
          aria-hidden
        />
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
              Real Results from Our Electrical Safety Audits
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {caseStudies.map((cs, idx) => (
              <article
                key={`esa-case-${idx}`}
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
                    <h4 className="heading-font text-[11px] uppercase tracking-[0.2em] text-white/45 font-bold mb-2">Audit Findings</h4>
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
                    <h4 className="heading-font text-[11px] uppercase tracking-[0.2em] text-white/45 font-bold mb-2">Solution Provided</h4>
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
          <h2 className="heading-font text-4xl font-bold text-slate-900">Our 5-Step Audit Process</h2>
        </div>
        <div className="container mx-auto px-6 grid lg:grid-cols-5 gap-8">
          {processSteps.map((step, idx) => (
            <div key={step.title} className="bg-white p-8 rounded-[2.5rem] border border-slate-100">
              <div className="w-16 h-16 bg-[#030a16] text-eurogold-400 rounded-2xl flex items-center justify-center mb-6">
                <i className={`fas ${step.icon} text-2xl`}></i>
              </div>
              <div className="text-4xl heading-font font-bold text-slate-100 mb-2">0{idx + 1}</div>
              <h3 className="text-xl heading-font font-bold mb-3">{step.title}</h3>
              <p className="text-slate-500 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 bg-eurogold-400 p-12 rounded-[3rem] text-[#031022]">
            <h2 className="text-3xl heading-font font-bold mb-8">Key Areas Covered</h2>
            <ul className="space-y-3">{keyAreas.map((area) => <li key={area} className="font-bold">• {area}</li>)}</ul>
          </div>
          <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
            {industries.slice(0, 4).map((name) => (
              <div key={name} className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100">
                <h3 className="text-xl heading-font font-bold">{name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#030a16] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,67,0.12)_0%,transparent_60%)]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-14">
            <h2 className="heading-font text-4xl md:text-5xl font-bold text-white tracking-tight">
              Industries We Serve
            </h2>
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
                <p className="heading-font text-sm uppercase tracking-[0.1em] font-bold text-white text-center">
                  {name}
                </p>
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
              {[
                'Certified safety professionals',
                'Advanced testing equipment',
                'Detailed audit reports',
                'Industry compliance expertise',
                'Quick turnaround time',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3"
                >
                  <i className="fas fa-check-circle text-euro-600"></i>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-slate-200 bg-slate-100 shadow-xl shadow-slate-200/80">
            <img
              src="/a1.png"
              alt="Eurocert headquarters: modern glass building at dusk with EUROCERT branding and illuminated entrance."
              className="h-full w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10"><h2 className="text-4xl heading-font font-bold">Frequently Asked Questions</h2></div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} className="w-full px-8 py-6 flex items-center justify-between text-left">
                  <span className="text-lg heading-font font-bold">{faq.q}</span>
                  <i className={`fas fa-chevron-down transition-transform ${activeFaq === i ? 'rotate-180' : ''}`}></i>
                </button>
                {activeFaq === i && <div className="px-8 pb-8 text-slate-600">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative py-24 md:py-28 bg-[#030a16] text-white overflow-hidden"
        aria-labelledby="esa-testimonials-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,168,67,0.12)_0%,transparent_55%)]"
          aria-hidden
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
            <div className="flex justify-center gap-1.5 mb-4" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <i key={i} className="fas fa-star text-eurogold-400 text-base sm:text-lg" />
              ))}
            </div>
            <p className="heading-font text-eurogold-400 text-[11px] font-bold uppercase tracking-[0.35em] mb-3">
              Testimonials
            </p>
            <h2
              id="esa-testimonials-heading"
              className="heading-font text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
            >
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {esaTestimonials.map((t, i) => (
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
            <h2 className="text-5xl md:text-7xl heading-font font-bold mb-8 tracking-tight">Protect Your Facility Today</h2>
            <p className="text-xl md:text-2xl mb-12 text-slate-400 max-w-2xl mx-auto">Don&apos;t wait for accidents to happen.</p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={openAuditModal}
                className="w-full sm:w-auto bg-eurogold-400 text-[#031022] px-12 py-6 rounded-2xl heading-font font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-eurogold-300 transition-colors"
              >
                Request Your Audit Now
              </button>
              <a href="tel:+917009007527" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-5 bg-white/5 rounded-2xl border border-white/10 heading-font font-bold text-[11px] uppercase tracking-[0.2em]">
                <i className="fas fa-phone text-eurogold-400 mr-2"></i>+91 7009007527
              </a>
              <a
                href="mailto:bdm@eurocert.in"
                onClick={trackEsaEmailClick}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-5 bg-white/5 rounded-2xl border border-white/10 heading-font font-bold text-[11px] uppercase tracking-[0.2em] break-all sm:break-normal"
              >
                <i className="fas fa-envelope text-eurogold-400 mr-2 shrink-0"></i>bdm@eurocert.in
              </a>
            </div>
          </div>
        </div>
      </section>

      {auditModalOpen &&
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
              onClick={closeAuditModal}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="audit-modal-title"
              className="relative z-10 w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl shadow-black/25"
              onClick={(e) => e.stopPropagation()}
            >
            <button
              type="button"
              onClick={closeAuditModal}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors"
              aria-label="Close"
            >
              <i className="fas fa-times" />
            </button>

            {auditFormSubmitted ? (
              <div className="pt-4 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                  <i className="fas fa-check text-xl" aria-hidden />
                </div>
                <h2 id="audit-modal-title" className="heading-font text-2xl font-bold text-slate-900 mb-3">
                  Thank you
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  We have received your request. Our team will contact you soon.
                </p>
                <button
                  type="button"
                  onClick={closeAuditModal}
                  className="rounded-2xl bg-eurogold-400 px-8 py-3 heading-font text-xs font-bold uppercase tracking-[0.15em] text-[#031022] hover:bg-eurogold-300 transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h2 id="audit-modal-title" className="heading-font pr-10 text-xl font-bold text-slate-900 sm:text-2xl mb-1">
                  Request an electrical safety audit
                </h2>
                <p className="text-sm text-slate-500 mb-6">Fill in your details and we will get back to you shortly.</p>
                <form onSubmit={handleAuditFormSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="esa-audit-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                      Name
                    </label>
                    <input
                      id="esa-audit-name"
                      name="name"
                      type="text"
                      required
                      value={auditForm.name}
                      onChange={handleAuditFieldChange}
                      autoComplete="name"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-900 outline-none focus:border-eurogold-400 focus:ring-2 focus:ring-eurogold-400/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="esa-audit-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                      Phone number
                    </label>
                    <input
                      id="esa-audit-phone"
                      name="phone"
                      type="tel"
                      required
                      value={auditForm.phone}
                      onChange={handleAuditFieldChange}
                      autoComplete="tel"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-900 outline-none focus:border-eurogold-400 focus:ring-2 focus:ring-eurogold-400/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="esa-audit-company" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                      Company name
                    </label>
                    <input
                      id="esa-audit-company"
                      name="companyName"
                      type="text"
                      required
                      value={auditForm.companyName}
                      onChange={handleAuditFieldChange}
                      autoComplete="organization"
                      className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-900 outline-none focus:border-eurogold-400 focus:ring-2 focus:ring-eurogold-400/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="esa-audit-message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 heading-font">
                      Message
                    </label>
                    <textarea
                      id="esa-audit-message"
                      name="message"
                      required
                      rows={4}
                      value={auditForm.message}
                      onChange={handleAuditFieldChange}
                      className="w-full resize-y rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-900 outline-none focus:border-eurogold-400 focus:ring-2 focus:ring-eurogold-400/20"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={auditSubmitting}
                    className="mt-2 w-full rounded-2xl bg-eurogold-400 py-4 heading-font text-xs font-bold uppercase tracking-[0.15em] text-[#031022] hover:bg-eurogold-300 transition-colors disabled:opacity-60 disabled:pointer-events-none"
                  >
                    {auditSubmitting ? 'Sending…' : 'Submit request'}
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
