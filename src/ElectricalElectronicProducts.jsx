'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const directives = [
  {
    title: 'Low Voltage Directive (LVD) 2014/35/EU',
    description: 'Ensures electrical equipment operates safely within voltage limits (50-1000V AC / 75-1500V DC).'
  },
  {
    title: 'Electromagnetic Compatibility (EMC) Directive 2014/30/EU',
    description: 'Ensures devices do not generate or are not affected by electromagnetic interference.'
  },
  {
    title: 'RoHS Directive 2011/65/EU',
    description: 'Restricts hazardous substances like lead, mercury, cadmium in electrical equipment.'
  }
]

const capabilities = [
  { title: 'Product Assessment & Directive Mapping', description: 'Identify all applicable directives and standards based on product type and usage.' },
  { title: 'Harmonized Standards Selection', description: 'Application of EN standards to demonstrate presumption of conformity.' },
  { title: 'Risk Assessment & Safety Analysis', description: 'Hazard identification and mitigation aligned with EU safety requirements.' },
  { title: 'Testing Coordination (LVD / EMC)', description: 'End-to-end support with accredited labs for electrical safety and EMC testing.' },
  { title: 'Technical Documentation', description: 'Preparation of complete Technical File including circuit diagrams, BOM, test reports, risk analysis, and design descriptions.' },
  { title: 'Declaration of Conformity (DoC)', description: 'Drafting and validation of EU Declaration of Conformity.' },
  { title: 'CE Marking Guidance', description: 'Correct affixation, labeling, and compliance marking requirements.' }
]

const services = [
  'Product Classification & Compliance Strategy',
  'Gap Analysis & Pre-Compliance Review',
  'Electrical Safety Testing (LVD)',
  'EMC Testing & Evaluation',
  'RoHS Material Compliance Verification',
  'Technical File Compilation',
  'Labeling & User Manual Compliance',
  'EU Declaration of Conformity (DoC)',
  'CE Marking Affixation Support',
  'Importer / Distributor Compliance Guidance',
  'Ongoing Regulatory Updates & Change Management'
]

const workflow = ['Product Review', 'Applicable Directives', 'Testing', 'Documentation', 'CE Marking', 'Market Entry']

const products = [
  'Consumer Electronics (TVs, chargers, appliances)',
  'Industrial Electrical Equipment',
  'IT & Telecom Equipment',
  'LED Lighting & Luminaires',
  'Power Supplies & Transformers',
  'Control Panels & Automation Systems',
  'Battery-Operated Devices',
  'Smart & IoT Devices'
]

const advantages = [
  { title: 'EU Market Access', desc: 'Legally place your products across all EU member states.' },
  { title: 'Reduced Risk of Non-Compliance', desc: 'Avoid penalties, recalls, and shipment rejections.' },
  { title: 'Faster Product Launch', desc: 'Streamlined certification process with expert guidance.' },
  { title: 'Enhanced Product Safety & Reliability', desc: 'Meet internationally recognized safety standards.' },
  { title: 'Strong Brand Credibility', desc: 'Build trust with distributors, regulators, and customers.' }
]

function useScrollReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const els = root.querySelectorAll('[data-reveal]')
    els.forEach((el) => el.classList.add('scroll-hidden'))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target
          const anim = el.dataset.reveal || 'reveal-up'
          const delay = el.dataset.revealDelay || '0'
          el.style.animationDelay = `${delay}ms`
          el.classList.remove('scroll-hidden')
          el.classList.add(anim)
          observer.unobserve(el)
        }
      })
    }, { threshold: 0.1 })
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return ref
}

export default function ElectricalElectronicProducts() {
  const pageRef = useScrollReveal()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    service: 'Electronics & Electrical Products',
    message: ''
  })

  useEffect(() => { window.scrollTo(0, 0) }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormData({ name: '', email: '', mobile: '', service: 'Electronics & Electrical Products', message: '' })
  }

  return (
    <div ref={pageRef}>
      <TopBar />
      <Navbar />

      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-[#030a16] pt-32 pb-16">
        <div className="absolute inset-0 z-0">
          <img src="/c21.png" className="w-full h-full object-cover opacity-40" alt="Electrical and electronic products" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030a16] via-[#030a16]/50 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-block px-6 py-2 rounded-full mb-8 border border-white/30 bg-white/10">
            <span className="text-[9px] font-bold text-white uppercase tracking-[0.5em] heading-font">CE Marking (LVD / EMC / RoHS)</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wide mb-4 leading-none heading-font">
            Electrical & <span className="text-eurogold-400">Electronic Products</span>
          </h1>
          <p className="text-sm md:text-xl text-white/80 font-bold uppercase tracking-[0.3em] heading-font">
            Power Your Products into the European Market - Safely & Compliantly
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 relative z-10 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 uppercase mb-4 heading-font">Overview of EU Directives</h2>
            <p className="text-slate-600 max-w-3xl mx-auto">Electrical and electronic products placed in the EU must comply with multiple directives ensuring safety, performance, and environmental responsibility.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {directives.map((item, idx) => (
              <div key={idx} className="p-8 rounded-2xl border border-eurogold-200/50 hover:border-eurogold-400/60 hover:shadow-lg hover:shadow-eurogold-500/10 transition-all duration-300 bg-white">
                <div className="w-14 h-14 bg-eurogold-100 rounded-xl flex items-center justify-center mb-6">
                  <i className="fas fa-bolt text-eurogold-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-[#030a16] via-[#0a1628] to-[#030a16] relative z-10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white uppercase mb-4 heading-font">Our Core Capabilities</h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="grid md:grid-cols-2 gap-6">
              {capabilities.map((item, idx) => (
                <div key={idx} className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-eurogold-200/30 hover:border-eurogold-400 hover:shadow-lg hover:shadow-eurogold-500/10 transition-all duration-300">
                  <h3 className="font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src="/ss.webp" alt="Core capabilities for LVD EMC and RoHS compliance services" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 via-white to-eurogold-50/40 relative z-10 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-eurogold-100 text-eurogold-700 text-xs font-bold uppercase tracking-[0.3em] rounded-full mb-4">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 uppercase mb-4 heading-font">End-to-End Compliance Services</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Comprehensive solutions to ensure your electrical products meet all EU regulatory requirements</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="relative">
              <img src="/ee.webp" alt="Electrical and electronic product CE compliance service process" className="w-full h-[500px] object-cover rounded-2xl shadow-2xl" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((service, idx) => (
                <div key={idx} className="group flex items-start gap-4 p-5 bg-white rounded-xl border border-eurogold-200 hover:border-eurogold-400 hover:shadow-xl hover:shadow-eurogold-500/20 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 rounded-lg bg-eurogold-50 flex items-center justify-center text-eurogold-600 group-hover:bg-eurogold-500 group-hover:text-white transition-all duration-300 shrink-0">
                    <i className="fas fa-file-shield"></i>
                  </div>
                  <span className="text-slate-800 font-medium text-sm leading-relaxed">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-[#030a16] via-[#0a1628] to-[#030a16] relative z-10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white uppercase mb-4 heading-font">Compliance Workflow</h2>
            <p className="text-white/70">A structured process to ensure zero compliance gaps.</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-0">
            {workflow.map((step, idx) => (
              <div key={idx} className="flex items-center">
                <div className="px-6 py-4 rounded-xl border border-eurogold-200/30 bg-white/5">
                  <span className="text-eurogold-400 font-bold">{idx + 1}</span>
                  <span className="ml-2 text-white font-medium">{step}</span>
                </div>
                {idx < workflow.length - 1 && <div className="hidden md:block w-8 h-0.5 bg-eurogold-400/30 mx-2"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 relative z-10 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 uppercase mb-4 heading-font">Products We Cover</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-lg border border-slate-100">
                <i className="fas fa-microchip text-euro-700"></i>
                <span className="text-slate-800 font-medium">{product}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-[#030a16] via-[#0a1628] to-[#030a16] relative z-10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white uppercase mb-4 heading-font">Key Advantages</h2>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {advantages.map((adv, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-eurogold-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-award text-eurogold-400 text-2xl"></i>
                </div>
                <h3 className="font-bold text-white mb-2">{adv.title}</h3>
                <p className="text-white/70 text-sm">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 relative z-10 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 uppercase mb-4 heading-font">Who We Support</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['Electronics Manufacturers & Exporters', 'OEM / ODM Companies', 'Startups launching new electronic products', 'Importers & Distributors in EU markets'].map((item, idx) => (
              <span key={idx} className="px-6 py-3 bg-euro-100 text-euro-800 font-medium rounded-full">{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-[#030a16] via-[#0a1628] to-[#030a16] relative z-10 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white uppercase mb-6 heading-font">Ready to Launch Your Electrical Product in Europe?</h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">Ensure full compliance with LVD, EMC & RoHS - without delays or risks.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="px-8 py-4 bg-eurogold-500 text-white font-bold rounded-full hover:bg-eurogold-600 transition-all duration-300">Get Free Consultation</Link>
            <Link href="/contact" className="px-8 py-4 bg-transparent border-2 border-eurogold-400 text-eurogold-400 font-bold rounded-full hover:bg-eurogold-500 hover:text-white transition-all duration-300">Speak with Compliance Expert</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
