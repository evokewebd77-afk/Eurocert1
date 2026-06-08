'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const directives = [
  {
    title: 'CE Certification for Construction Products',
    shortTitle: 'Construction Products (CPR)',
    href: '/construction-products/',
    description: 'Construction products must comply with the Construction Products Regulation (CPR) to be placed on the EU market. We help manufacturers achieve CE marking for construction materials, ensuring they meet all safety and performance requirements.',
    image: '/c2.png',
    items: [
      'Building materials and components',
      'Structural elements',
      'Insulation materials',
      'Roofing and flooring products',
      'Windows and doors'
    ]
  },
  {
    title: 'CE Certification for Lifts',
    shortTitle: 'Lifts Directive (2014/33/EU)',
    href: '/lifts/',
    description: 'Lifts and lifting equipment must comply with the Lifts Directive (2014/33/EU) to be sold in the EU. We provide comprehensive certification services for all types of lifts and lifting equipment.',
    image: '/c3.png',
    items: [
      'Passenger lifts',
      'Goods lifts',
      'Service lifts',
      'Lifting platforms',
      'Safety components for lifts'
    ]
  },
  {
    title: 'CE Marking for Machinery',
    shortTitle: 'Machinery Directive (2006/42/EC)',
    href: '/machinery/',
    description: 'The Machinery Directive (2006/42/EC) requires that machinery placed on the EU market must be CE marked. We assist manufacturers in achieving compliance for all types of machinery and equipment.',
    image: '/c4.png',
    items: [
      'Industrial machinery',
      'Agricultural machinery',
      'Construction machinery',
      'Food processing equipment',
      'Packaging machinery'
    ]
  },
  {
    title: 'CE Marking for Cement',
    shortTitle: 'Cement Products',
    href: '/cement/',
    description: 'Cement products must comply with harmonized European standards to receive CE marking. We provide certification services for various types of cement products.',
    image: '/c5.png',
    items: [
      'Portland cement',
      'Composite cement',
      'Specialized cement products',
      'Performance testing and assessment'
    ]
  },
  {
    title: 'PED Certification (2014/68/EU)',
    shortTitle: 'Pressure Equipment Directive',
    href: '/ped/',
    description: 'The Pressure Equipment Directive (PED) applies to pressure equipment and assemblies with a maximum allowable pressure greater than 0.5 bar. We provide comprehensive PED certification services.',
    image: '/c6.png',
    items: [
      'Pressure vessels',
      'Steam generators',
      'Piping systems',
      'Safety accessories',
      'Pressure accessories'
    ]
  },
  {
    title: 'RoHS Certification',
    shortTitle: 'Restriction of Hazardous Substances',
    href: '/rohs/',
    description: 'The RoHS Directive restricts the use of certain hazardous substances in electrical and electronic equipment. We help manufacturers ensure compliance with RoHS requirements.',
    image: '/c7.png',
    items: [
      'RoHS compliance testing',
      'Material analysis',
      'Documentation support',
      'Supply chain verification'
    ]
  },
  {
    title: 'CE Marking LVD/EMC',
    shortTitle: 'Low Voltage & EMC Directive',
    href: '/lvd-emc/',
    description: 'The Low Voltage Directive (LVD) and Electromagnetic Compatibility (EMC) Directive are essential for electrical and electronic equipment sold in the EU. We provide comprehensive CE marking services for LVD and EMC compliance.',
    image: '/c8.png',
    items: [
      'LVD compliance assessment',
      'EMC testing and certification',
      'Technical documentation preparation',
      'CE marking support'
    ]
  },
  {
    title: 'Electrical & Electronic Products',
    shortTitle: 'LVD / EMC / RoHS',
    href: '/electrical-electronic-products/',
    description: 'Comprehensive CE compliance support for electrical and electronic products across LVD, EMC, and RoHS directives.',
    image: '/c21.png',
    items: [
      'Product classification and directive mapping',
      'LVD and EMC testing coordination',
      'RoHS material compliance verification',
      'Technical file and declaration of conformity support'
    ]
  },
  {
    title: 'REACH Compliance',
    shortTitle: 'Chemical Substances Regulation',
    href: '/reach/',
    description: 'REACH (Registration, Evaluation, Authorisation and Restriction of Chemicals) is a European Union regulation addressing the production and use of chemical substances. We provide REACH compliance services to help manufacturers and importers meet regulatory requirements.',
    image: '/c9.png',
    items: [
      'REACH compliance assessment',
      'Chemical substance registration support',
      'Restricted substance verification',
      'Supply chain compliance'
    ]
  },
  {
    title: 'ATEX Certification',
    shortTitle: 'Explosive Atmospheres',
    href: '/atex/',
    description: 'ATEX (Atmospheres Explosibles) certification is required for equipment and protective systems intended for use in potentially explosive atmospheres. We provide comprehensive ATEX certification services.',
    image: '/c10.png',
    items: [
      'ATEX equipment certification',
      'Explosive atmosphere risk assessment',
      'Protective systems certification',
      'Zone classification support'
    ]
  },
  {
    title: 'PI Mark - Transportable Pressure Equipment',
    shortTitle: 'TPED Directive',
    href: '/pi-mark/',
    description: 'The PI (Periodic Inspection) Mark is required for transportable pressure equipment in accordance with the Transportable Pressure Equipment Directive (TPED). We provide PI Mark certification services.',
    image: '/c11.png',
    items: [
      'PI Mark certification',
      'Transportable pressure equipment inspection',
      'TPED compliance verification',
      'Periodic inspection services'
    ]
  },
  {
    title: 'Railway Interoperability Certification',
    shortTitle: 'Railway Systems & Components',
    href: '/railway/',
    description: 'Railway Interoperability certification ensures that railway systems, subsystems, and components meet European standards for safe and efficient cross-border railway operations. We provide comprehensive railway interoperability certification services.',
    image: '/c12.png',
    items: [
      'Railway interoperability certification',
      'TSI compliance',
      'Railway component certification',
      'EN 15085 welding certification'
    ]
  },
  {
    title: 'Marine Equipment Directive Certification',
    shortTitle: 'MED Wheel Mark',
    href: '/marine-equipment/',
    description: 'The Marine Equipment Directive (MED) ensures that marine equipment meets safety and environmental protection standards for use on EU ships. We provide MED certification services.',
    image: '/c13.png',
    items: [
      'Marine Equipment Directive certification',
      'MED wheel mark certification',
      'Marine equipment type approval',
      'Ship safety equipment certification'
    ]
  },
  {
    title: 'Medical Devices (EU MDR / UK MDR)',
    shortTitle: 'Medical Devices',
    href: '/medical-devices/',
    description: 'Regulatory support for medical devices including MDR classification, technical documentation, clinical evaluation, and post-market compliance.',
    image: '/c18.png',
    items: [
      'Device classification and conformity route',
      'Technical documentation and CER support',
      'ISO 14971 risk management integration',
      'EU representative and UK responsible person support'
    ]
  }
]

const technicalAnnex = [
  {
    title: 'EN 15085 Railway Welding',
    description: 'Fusion welding certification for railway vehicles and components.'
  },
  {
    title: 'EN 1090 Structural',
    description: 'CE marking for structural steel and aluminum fabrications.'
  },
  {
    title: 'ISO 3834 Fusion Quality',
    description: 'Quality requirements for fusion welding of metallic materials.'
  },
  {
    title: 'EN 1997 Geotechnical',
    description: 'Geotechnical design and ground investigation standards.'
  },
  {
    title: 'EN 1090 Execution',
    description: 'Execution classes for steel and aluminum structures.'
  }
]

const ShieldIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
)

const CheckCircleIcon = () => (
  <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
)

function useScrollReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const els = root.querySelectorAll('[data-reveal]')
    els.forEach((el) => el.classList.add('scroll-hidden'))

    const observer = new IntersectionObserver(
      (entries) => {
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
      },
      { threshold: 0.1 }
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return ref
}

export default function CECertification() {
  const pageRef = useScrollReveal()
  const [selectedDirective, setSelectedDirective] = useState(null)

  const benefits = [
    { icon: 'fa-flask', title: 'Expert Guidance', desc: 'Industry-certified professionals' },
    { icon: 'fa-scale-balanced', title: 'Directive Compliance', desc: 'Full EU standards adherence' },
    { icon: 'fa-bolt', title: 'Fast-track Audit', desc: 'Quick certification process' },
    { icon: 'fa-earth-americas', title: 'Global Market Support', desc: 'Worldwide recognition' }
  ]

  const whyChoose = [
    { icon: 'fa-user-tie', title: 'Expert Team', desc: '15+ years of industry experience' },
    { icon: 'fa-rocket', title: 'Fast Processing', desc: 'Quick market entry' },
    { icon: 'fa-globe-americas', title: 'Global Recognition', desc: 'International certifications' },
    { icon: 'fa-hand-holding-heart', title: 'Full Support', desc: 'End-to-end assistance' }
  ]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!selectedDirective) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedDirective(null)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedDirective])

  return (
    <div ref={pageRef}>
      <TopBar />
      <Navbar />

      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#030a16]">
        <div className="absolute inset-0 z-0">
          <img src="/technical-conformity-ce-certification-make-an-imag.jpeg" className="w-full h-full object-cover" alt="Technical conformity and CE certification hero banner for EU market compliance" />
          <div className="absolute inset-0 bg-[#030a16]/85"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-eurogold-400/10 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-euro-500/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '50px 50px' }}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center py-32">
          <div data-reveal="reveal-up" className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-eurogold-400/30 rounded-full mb-10">
            <div className="w-8 h-8 flex items-center justify-center bg-eurogold-400/20 rounded-lg text-eurogold-400">
              <ShieldIcon />
            </div>
            <span className="text-eurogold-400 text-xs font-semibold uppercase tracking-[0.3em]">European Compliance</span>
          </div>

          <h1 data-reveal="reveal-up" data-reveal-delay="100" className="heading-font text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-5 tracking-tight drop-shadow-lg">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-eurogold-300 to-euro-400">Conformity</span>
          </h1>

          <h2 data-reveal="reveal-up" data-reveal-delay="200" className="heading-font text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight drop-shadow-md">
            CE Certification
          </h2>

          <div data-reveal="reveal-scale" data-reveal-delay="300" className="w-40 h-1 mx-auto mb-8 rounded-full bg-gradient-to-r from-eurogold-400 via-eurogold-300 to-euro-400"></div>

          <p data-reveal="reveal-up" data-reveal-delay="400" className="text-white/80 text-base md:text-lg max-w-3xl mx-auto leading-relaxed drop-shadow-sm">
            Comprehensive CE certification services ensuring your products meet all EU directives and standards for seamless market access across Europe
          </p>

          <div data-reveal="reveal-up" data-reveal-delay="500" className="flex flex-wrap justify-center gap-4 mt-10">
            <Link href="/contact#contact-form" className="px-8 py-4 text-white font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5" style={{ background: 'linear-gradient(90deg, #D4A843 0%, #0a2463 100%)' }}>
              Get Certified
            </Link>
            <a href="tel:+917009007527" className="px-8 py-4 border border-white/40 text-white font-semibold uppercase tracking-wider rounded-xl hover:bg-white/20 transition-all duration-300">
              Call Now
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div data-reveal="reveal-left" className="space-y-8">
              <div>
                <h4 className="heading-font text-xs text-euro-600 font-bold uppercase tracking-[0.4em] mb-4">Technical Conformity</h4>
                <h2 className="heading-font text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">CE Certification</h2>
              </div>

              <p className="text-slate-500 text-lg leading-relaxed">
                CE marking is the mandatory conformity marking for products sold within the European Economic Area (EEA). It demonstrates that your products meet EU safety, health, and environmental protection requirements.
              </p>

              <p className="text-slate-500 text-base leading-relaxed">
                At <strong className="text-slate-900">Eurocert Asia</strong>, our expert team guides you through the entire certification process, ensuring full compliance with all relevant EU directives and standards.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {benefits.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100 hover:border-eurogold-300/40 hover:shadow-xl hover:shadow-eurogold-400/10 transition-all duration-300 group">
                    <span className="w-10 h-10 rounded-xl bg-eurogold-400/10 text-eurogold-500 flex items-center justify-center">
                      <i className={`fas ${item.icon}`}></i>
                    </span>
                    <div>
                      <h5 className="text-sm font-bold text-slate-900">{item.title}</h5>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div data-reveal="reveal-right" data-reveal-delay="200" className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-eurogold-400/10 border border-slate-100 h-[450px] lg:h-[550px] group">
                <img src="/Gemini_Generated_Image_doy2sldoy2sldoy2.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="CE certified product compliance visual for European directives" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-900/90 to-transparent">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold text-lg mb-1">Certified Excellence</h4>
                      <p className="text-white/60 text-sm">1000+ certifications delivered</p>
                    </div>
                    <div className="w-14 h-14 flex items-center justify-center bg-eurogold-400/20 rounded-2xl border border-eurogold-400/30">
                      <CheckCircleIcon />
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 w-24 h-24 bg-euro-600 rounded-3xl shadow-2xl flex items-center justify-center animate-pulse">
                <span className="text-white text-3xl font-bold">CE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-gradient-to-b from-[#030a16] via-[#0a1628] to-[#030a16]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h4 data-reveal="reveal-up" className="heading-font text-xs text-eurogold-400 font-bold uppercase tracking-[0.4em] mb-4">Comprehensive Services</h4>
            <h2 data-reveal="reveal-up" data-reveal-delay="100" className="heading-font text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">Our Certifications</h2>
            <p data-reveal="reveal-up" data-reveal-delay="200" className="text-white/70 text-lg max-w-2xl mx-auto">Choose from our wide range of CE certification services tailored to your industry needs</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {directives.map((directive, index) => (
              <div key={index} data-reveal="reveal-up" data-reveal-delay={String(index * 50)} className="group p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-eurogold-400/40 transition-all duration-300">
                <div className="relative rounded-xl overflow-hidden mb-4 h-40">
                  <img src={directive.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={directive.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <h3 className="text-white text-lg font-bold mb-2 line-clamp-2">{directive.title}</h3>
                <p className="text-white/70 text-sm line-clamp-3 mb-4">{directive.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-eurogold-400 text-xs">{directive.shortTitle}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDirective(directive)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f1ebdf] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#cb6a00] transition hover:bg-[#e6dcc6]"
                  >
                    <i className="fas fa-circle-info text-[10px]"></i>
                    Know More
                  </button>
                  <Link
                    href={directive.href}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e0be63] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#cb6a00] transition hover:bg-[#fff7e8]"
                  >
                    <i className="fas fa-arrow-right text-[10px]"></i>
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-eurogold-400/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-euro-500/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h4 data-reveal="reveal-up" className="heading-font text-xs text-euro-600 font-bold uppercase tracking-[0.4em] mb-4">Additional Services</h4>
            <h2 data-reveal="reveal-up" data-reveal-delay="100" className="heading-font text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">Specialized Standards</h2>
            <p data-reveal="reveal-up" data-reveal-delay="200" className="text-slate-500 text-lg max-w-xl mx-auto">Advanced certifications for welding, structural, and specialized components</p>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 snap-x scrollbar-hide">
            {technicalAnnex.map((item, index) => (
              <div key={index} data-reveal="reveal-up" data-reveal-delay={String(index * 100)} className="flex-shrink-0 w-80 p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:border-eurogold-300/40 hover:shadow-lg transition-all duration-300 snap-center">
                <div className="w-14 h-14 flex items-center justify-center bg-eurogold-400/10 rounded-2xl mb-5">
                  <i className="fas fa-certificate text-euro-600 text-xl"></i>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-gradient-to-b from-[#030a16] via-[#0a1628] to-[#030a16]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h4 className="heading-font text-xs text-eurogold-400 font-bold uppercase tracking-[0.4em] mb-4">Our Advantage</h4>
            <h2 className="heading-font text-4xl md:text-5xl font-bold text-white tracking-tight">Why Choose Eurocert</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, index) => (
              <div key={index} className="text-center p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-eurogold-400 hover:shadow-lg hover:shadow-eurogold-400/10 transition-all duration-500 group">
                <div className="w-18 h-18 mx-auto rounded-2xl bg-eurogold-400/20 flex items-center justify-center mb-6 group-hover:bg-eurogold-400 group-hover:text-white transition-all duration-300">
                  <i className={`fas ${item.icon} text-2xl text-eurogold-400 group-hover:text-white`}></i>
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 lg:py-32 overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-eurogold-50/40 via-transparent to-euro-100/30"></div>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #D4A843 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center p-12 lg:p-16 bg-gradient-to-br from-slate-50 to-white backdrop-blur-md border border-slate-100 rounded-[3rem]">
            <h4 className="heading-font text-xs text-euro-600 font-bold uppercase tracking-[0.4em] mb-4">Ready to Begin</h4>
            <h2 className="heading-font text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">Start Your CE Certification Today</h2>
            <p className="text-slate-500 text-lg mb-10 max-w-2xl mx-auto">Contact our experts to begin your journey to European market access with comprehensive CE certification support.</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact#contact-form" className="inline-flex items-center justify-center gap-3 px-10 py-5 text-white font-semibold uppercase tracking-wider rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl" style={{ background: 'linear-gradient(90deg, #D4A843 0%, #0a2463 100%)' }}>
                Get Started
              </Link>
              <a href="tel:+917009007527" className="inline-flex items-center justify-center gap-3 px-10 py-5 border border-slate-200 text-slate-700 font-semibold uppercase tracking-wider rounded-2xl hover:bg-slate-50 transition-all duration-300">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {selectedDirective && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedDirective.title} details`}
          onClick={() => setSelectedDirective(null)}
        >
          <div className="absolute inset-0 bg-[#030a16]/75 backdrop-blur-sm"></div>
          <div
            className="relative w-full max-w-2xl rounded-3xl border border-eurogold-400/30 bg-[#0a1222] p-6 sm:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDirective(null)}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white"
              aria-label="Close popup"
            >
              <i className="fas fa-xmark"></i>
            </button>

            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-eurogold-400">
              {selectedDirective.shortTitle}
            </p>
            <h3 className="mb-4 text-2xl font-bold text-white sm:text-3xl">{selectedDirective.title}</h3>
            <p className="mb-6 text-sm leading-relaxed text-white/70 sm:text-base">{selectedDirective.description}</p>

            <div className="mb-7 space-y-3">
              {selectedDirective.items.map((item, index) => (
                <div key={index} className="flex items-start gap-3 text-white/80">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-eurogold-400/15 text-eurogold-400">
                    <i className="fas fa-check text-[10px]"></i>
                  </span>
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href={selectedDirective.href}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e0be63] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#cb9a2f] transition hover:bg-[#fff7e8]"
              >
                <i className="fas fa-arrow-right text-[10px]"></i>
                Open Details Page
              </Link>
              <Link
                href="/contact#contact-form"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f1ebdf] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#cb6a00] transition hover:bg-[#e6dcc6]"
              >
                <i className="fas fa-envelope text-[10px]"></i>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
