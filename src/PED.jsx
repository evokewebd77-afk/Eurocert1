'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function PED() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const scopeCards = [
    { icon: 'fa-industry', title: 'Pressure vessels', subtitle: 'Tanks, boilers, heat exchangers', color: 'from-amber-500 to-amber-600' },
    { icon: 'fa-plug', title: 'Industrial piping', subtitle: 'Pipeline assemblies', color: 'from-yellow-500 to-yellow-600' },
    { icon: 'fa-shield-alt', title: 'Safety accessories', subtitle: 'Relief valves, safety devices', color: 'from-amber-500 to-amber-600' },
    { icon: 'fa-cogs', title: 'Pressure accessories', subtitle: 'Fittings, flanges, couplings', color: 'from-amber-600 to-amber-700' },
    { icon: 'fa-layer-group', title: 'Assemblies', subtitle: 'Combined equipment systems', color: 'from-yellow-600 to-amber-600' }
  ]

  const categories = [
    { cat: 'I', level: 'Lowest', desc: 'Self-certification' },
    { cat: 'II', level: 'Low-Medium', desc: 'Notified Body required' },
    { cat: 'III', level: 'Medium-High', desc: 'Detailed assessment' },
    { cat: 'IV', level: 'Highest', desc: 'Full QMS + Type exam' }
  ]

  const requirements = [
    {
      icon: 'fa-drafting-compass',
      title: 'Design',
      subtitle: 'Planning & Calculations',
      gradient: 'from-amber-500 to-amber-600',
      subtitleClass: 'text-amber-300',
      chipClass: 'bg-amber-500/20 text-amber-300',
      items: ['EN standards compliance', 'Design margins for pressure', 'Foreseeable operating conditions']
    },
    {
      icon: 'fa-industry',
      title: 'Manufacturing',
      subtitle: 'Production & Quality',
      gradient: 'from-yellow-500 to-yellow-600',
      subtitleClass: 'text-yellow-200',
      chipClass: 'bg-yellow-500/20 text-yellow-200',
      items: ['Qualified welding procedures', 'Approved NDT personnel', 'Pressure testing & inspection']
    },
    {
      icon: 'fa-cubes',
      title: 'Materials',
      subtitle: 'Raw Materials',
      gradient: 'from-orange-500 to-orange-600',
      subtitleClass: 'text-orange-200',
      chipClass: 'bg-orange-500/20 text-orange-200',
      items: ['EN material specifications', 'European Material Approval', 'Material manufacturer QMS']
    },
    {
      icon: 'fa-certificate',
      title: 'Documentation',
      subtitle: 'Compliance Records',
      gradient: 'from-amber-500 to-amber-700',
      subtitleClass: 'text-amber-300',
      chipClass: 'bg-amber-500/20 text-amber-300',
      items: ['CE marking & EU DoC', 'Technical documentation', '10-year record retention']
    }
  ]

  const helpStats = [
    { label: 'CE Marking', value: 'Mandatory' },
    { label: 'Documentation', value: '10 Years' },
    { label: 'Notified Body', value: 'Categories II-IV' },
    { label: 'Conformity', value: 'Required' }
  ]

  return (
    <div>
      <TopBar />
      <Navbar />

      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-[#030a16] to-slate-900">
        <div className="absolute inset-0 z-0">
          <img src="/ped-header.png" className="w-full h-full object-cover opacity-40" alt="PED certification hero image for pressure equipment directive compliance" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-eurogold-400/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-euro-500/10 rounded-full blur-[80px]"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center py-28">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/10 border border-eurogold-400/30 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-eurogold-400 animate-pulse"></span>
            <span className="text-eurogold-400 text-xs font-bold uppercase tracking-[0.3em]">Pressure Equipment Directive</span>
          </div>
          <h1 className="heading-font text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-5 tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">PED Certification</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-2">Pressure Equipment Directive 2014/68/EU</p>
          <p className="text-white/80 text-sm max-w-2xl mx-auto mb-8">
            Eurotech Assessment And Certification Services Private Limited
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact#contact-form"
              className="group px-8 py-4 text-white font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              style={{ background: 'linear-gradient(90deg, #D4A843 0%, #0a2463 100%)' }}
            >
              Get Free Consultation
              <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-slate-50 to-eurogold-50/20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-eurogold-100 text-eurogold-700 text-xs font-bold uppercase tracking-[0.3em] rounded-full mb-4">
                <i className="fas fa-book-open"></i>
                Overview
              </span>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 mb-4">PED Certification</h2>
              <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-eurogold-400 to-euro-600 mb-6"></div>
              <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
                The Pressure Equipment Directive (PED) 2014/68/EU governs the design, manufacture, and conformity assessment of pressure equipment and assemblies placed on the European market. It entered into force on 20 July 2016, fully replacing the earlier Directive 97/23/EC.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8 items-start">
              <div className="overflow-x-auto rounded-2xl border border-eurogold-200/70 shadow-xl shadow-eurogold-500/10 bg-white self-start">
                <table className="w-full text-[13px]">
                  <thead className="bg-gradient-to-r from-[#030a16] via-euro-800 to-[#0a2463]">
                    <tr>
                      <th className="text-left px-3 py-2.5 font-bold text-eurogold-300 border-b border-white/10 uppercase tracking-wider">Aspect</th>
                      <th className="text-left px-3 py-2.5 font-bold text-eurogold-300 border-b border-white/10 uppercase tracking-wider">Previous</th>
                      <th className="text-left px-3 py-2.5 font-bold text-eurogold-300 border-b border-white/10 uppercase tracking-wider">Current</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    <tr className="odd:bg-slate-50/60">
                      <td className="px-3 py-2.5 border-b border-slate-200 font-semibold text-slate-800">Reference</td>
                      <td className="px-3 py-2.5 border-b border-slate-200 text-slate-600">97/23/EC</td>
                      <td className="px-3 py-2.5 border-b border-slate-200 font-bold text-euro-700">2014/68/EU</td>
                    </tr>
                    <tr className="odd:bg-slate-50/60">
                      <td className="px-3 py-2.5 border-b border-slate-200 font-semibold text-slate-800">In Force Since</td>
                      <td className="px-3 py-2.5 border-b border-slate-200 text-slate-600">30 May 2002</td>
                      <td className="px-3 py-2.5 border-b border-slate-200 font-bold text-euro-700">20 July 2016</td>
                    </tr>
                    <tr className="odd:bg-slate-50/60">
                      <td className="px-3 py-2.5 border-b border-slate-200 font-semibold text-slate-800">Status</td>
                      <td className="px-3 py-2.5 border-b border-slate-200 text-slate-400">Superseded</td>
                      <td className="px-3 py-2.5 border-b border-slate-200 font-bold text-emerald-600">Currently Applicable</td>
                    </tr>
                    <tr className="odd:bg-slate-50/60">
                      <td className="px-3 py-2.5 border-b border-slate-200 font-semibold text-slate-800">Simple Vessels</td>
                      <td className="px-3 py-2.5 border-b border-slate-200 text-slate-600">2009/105/EC</td>
                      <td className="px-3 py-2.5 border-b border-slate-200 text-slate-700">2014/29/EU</td>
                    </tr>
                    <tr className="odd:bg-slate-50/60">
                      <td className="px-3 py-2.5 font-semibold text-slate-800">Transportable</td>
                      <td className="px-3 py-2.5 text-slate-600">99/36/EC</td>
                      <td className="px-3 py-2.5 text-slate-700">2010/35/EU</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-t from-[#030a16]/60 to-transparent z-10"></div>
                <img src="/real.jpeg" alt="Pressure equipment safety and EU PED compliance overview" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <p className="text-white font-semibold">Ensuring Safety & Free Trade</p>
                  <p className="text-white/70 text-sm">Across all EU member states</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-b from-[#030a16] via-[#0a1628] to-[#030a16] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500 text-white text-xs font-bold uppercase tracking-[0.3em] rounded-full mb-4">
                <i className="fas fa-search"></i> Scope
              </span>
              <h2 className="heading-font text-4xl md:text-5xl font-bold text-white">Scope and Application</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mt-4 rounded-full"></div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
              {scopeCards.map((item, idx) => (
                <div key={idx} className="group p-6 bg-white/5 rounded-2xl border border-amber-200/30 hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`fas ${item.icon} text-white text-xl`}></i>
                  </div>
                  <h3 className="font-bold text-white text-lg mb-1">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.subtitle}</p>
                </div>
              ))}
            </div>

            <div className="mb-10">
              <h3 className="text-center text-amber-400 font-medium mb-4">Industries Covered</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {['Oil & Gas', 'Chemical', 'Pharmaceuticals', 'Food & Beverage', 'Energy', 'HVAC', 'Plastics', 'Glass'].map((item, idx) => (
                  <span key={idx} className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-full text-sm font-semibold border border-amber-400/30">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-euro-700 via-euro-800 to-[#091a45] rounded-3xl p-8 lg:p-10 shadow-2xl border border-white/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                  <i className="fas fa-book text-white text-2xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Related Directives</h3>
                  <p className="text-white/80">Companion legislation framework</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                  <h4 className="text-white font-semibold mb-2">Simple Pressure Vessels</h4>
                  <p className="text-white/80 text-sm">Directive 2014/29/EU</p>
                </div>
                <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                  <h4 className="text-white font-semibold mb-2">Transportable PED</h4>
                  <p className="text-white/80 text-sm">Directive 2010/35/EU</p>
                </div>
                <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                  <h4 className="text-white font-semibold mb-2">Aerosol Dispensers</h4>
                  <p className="text-white/80 text-sm">Directive 75/324/EEC</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 via-white to-eurogold-50/40">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-eurogold-100 text-eurogold-700 text-xs font-bold uppercase tracking-[0.3em] rounded-full mb-4">Classification</span>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900">Equipment Categories</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-8">
              {categories.map((item, idx) => (
                <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-eurogold-300 hover:shadow-xl transition-all duration-300 text-center group">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-euro-600 to-euro-800 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-white font-bold text-xl">{item.cat}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">Category {item.cat}</h3>
                  <p className="text-euro-700 text-sm font-medium">{item.level}</p>
                  <p className="text-slate-500 text-xs mt-2">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-b from-[#030a16] via-[#0a1628] to-[#030a16] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-bold uppercase tracking-[0.3em] rounded-full mb-4 shadow-lg">
                <i className="fas fa-shield-alt"></i> Requirements
              </span>
              <h2 className="heading-font text-4xl md:text-5xl font-bold text-white mb-3">Essential Safety Requirements</h2>
              <p className="text-white/70 max-w-2xl mx-auto">Annex I of PED 2014/68/EU specifies essential safety requirements for all covered pressure equipment.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {requirements.map((item, idx) => (
                <div key={idx} className="group relative p-7 bg-white/5 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-amber-200/30 hover:border-amber-400">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-amber-600"></div>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <i className={`fas ${item.icon} text-white text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  <p className={`${item.subtitleClass} text-xs font-medium mb-4`}>{item.subtitle}</p>
                  <ul className="space-y-2.5">
                    {item.items.map((i, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-white/70 text-sm">
                        <span className={`w-5 h-5 rounded-full ${item.chipClass} flex items-center justify-center shrink-0 mt-0.5`}>
                          <i className="fas fa-check text-[8px]"></i>
                        </span>
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                <img src="/ped.png" alt="PED 2014/68/EU essential safety requirements and compliance checks" className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center">
                      <i className="fas fa-clipboard-check text-white text-xl"></i>
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg">Safety Requirements</p>
                      <p className="text-white/70 text-sm">PED 2014/68/EU Annex I</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gradient-to-br from-euro-700 to-[#092458] rounded-3xl shadow-xl border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <i className="fas fa-info-circle text-white text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Key Compliance Areas</h3>
                    <p className="text-white/80">What manufacturers must ensure</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {helpStats.map((stat, idx) => (
                    <div key={idx} className="p-4 bg-white/10 rounded-xl border border-white/20 text-center">
                      <div className="text-2xl font-bold text-white">{stat.value}</div>
                      <div className="text-white/80 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-[0.3em] rounded-full mb-4">Assessment</span>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900">Conformity Assessment Procedures</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {['Module B', 'Module D', 'Module E', 'Module F', 'Module G', 'Module H'].map((item, idx) => (
                <div key={idx} className="p-5 bg-slate-50 border border-slate-200 rounded-xl text-center hover:bg-amber-50 hover:border-amber-300 transition-all">
                  <span className="text-amber-600 font-bold">{item}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-amber-50 border border-amber-200 rounded-2xl">
              <p className="text-center text-slate-700"><i className="fas fa-info-circle mr-2"></i> CE marking is issued only after successful conformity assessment for Categories II, III, IV</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-b from-[#030a16] via-[#0a1628] to-[#030a16]">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-white">Manufacturer Obligations</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                'Meet essential safety requirements',
                'Correct category classification',
                'Appropriate conformity assessment',
                'EU Declaration of Conformity',
                'CE marking affixation',
                '10-year documentation',
                'Instructions for use',
                'Market surveillance cooperation',
                'Corrective action'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-amber-200/30 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/10 transition-all">
                  <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white text-sm font-bold shrink-0">{idx + 1}</div>
                  <span className="text-white text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 mb-2">Benefits and Considerations</h2>
              <p className="text-slate-600">Practical advantages and implementation considerations under PED 2014/68/EU.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-eurogold-600 mb-4 flex items-center gap-2"><i className="fas fa-check-circle"></i> 9.1 Key Advantages of PED 2014/68/EU</h3>
                <div className="space-y-3">
                  {[
                    'Free trade of conforming pressure equipment across all EU/EEA member states without requiring separate national approvals',
                    'Harmonised safety requirements create a level playing field for manufacturers',
                    'Manufacturers can freely choose their conformity assessment module (within their equipment category)',
                    'Manufacturers can freely choose from any EU-designated Notified Body',
                    'Clear, category-based classification provides proportionate regulatory burden - lower hazard equipment faces lighter requirements',
                    'Standardised EU Declaration of Conformity template (provided by PED-ADCO) simplifies documentation'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-eurogold-50/40 rounded-lg border border-eurogold-200">
                      <i className="fas fa-check text-eurogold-600 mt-1"></i>
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-amber-600 mb-4 flex items-center gap-2"><i className="fas fa-exclamation-triangle"></i> 9.2 Challenges and Practical Considerations</h3>
                <div className="space-y-3">
                  {[
                    'Varying experience levels and interpretations among different Notified Bodies can create inconsistencies',
                    'Not all pressure equipment is covered by harmonised EN standards, requiring use of European Material Approvals or other approved methods',
                    'Different national requirements for in-service inspection and operation may still apply in individual member states beyond the scope of the Directive',
                    'Manufacturers exporting to Great Britain (GB) must also address UKCA marking requirements, though CE marking is currently accepted in GB indefinitely following UK Government announcements in 2023-2024',
                    'Qualification of welding procedures and personnel per EN standards can be time-consuming for new manufacturers'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
                      <i className="fas fa-exclamation-triangle text-amber-600 mt-1"></i>
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-br from-euro-50 via-white to-eurogold-50/40 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-eurogold-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-euro-200/30 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center p-10 lg:p-14 bg-gradient-to-br from-slate-50 to-white backdrop-blur-md border border-slate-100 rounded-[2.5rem] shadow-xl">
            <h4 className="heading-font text-xs text-euro-600 font-bold uppercase tracking-[0.4em] mb-4">Support</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How Eurotech Can Help</h2>
            <p className="text-slate-600 text-lg mb-6 max-w-3xl mx-auto leading-relaxed">
              Eurotech Assessment and Certification Services Private Limited provides comprehensive support to manufacturers seeking PED 2014/68/EU certification. Our services include:
            </p>
            <div className="max-w-5xl mx-auto mb-8">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                {[
                  'Gap analysis and readiness assessment against PED 2014/68/EU requirements',
                  'Guidance on correct equipment classification and selection of the appropriate conformity assessment module',
                  'Support for preparation of technical documentation and EU Declaration of Conformity',
                  'Coordination with EU Notified Bodies for type examination, quality system audits, and product verification',
                  'Assistance with design calculations and compliance with harmonised EN standards',
                  'Welding procedure qualification (WPS/WPQR) support per EN ISO 15614-1 and related standards'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/90 border border-slate-200 shadow-sm">
                    <i className="fas fa-check-circle text-eurogold-600 mt-0.5"></i>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-slate-700 max-w-3xl mx-auto leading-relaxed">
              Contact us to find out how we can assist your organisation in achieving and maintaining PED 2014/68/EU compliance efficiently and cost-effectively.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-[#030a16] via-slate-900 to-[#0a2463]/70"></div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-eurogold-500/15 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-euro-500/20 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h4 className="heading-font text-xs text-eurogold-300 font-bold uppercase tracking-[0.4em] mb-4">Ready To Begin</h4>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Start Your PED Certification Journey</h3>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Connect with our experts for step-by-step guidance on PED 2014/68/EU compliance, documentation, and Notified Body coordination.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact#contact-form" className="inline-flex items-center justify-center gap-3 px-10 py-5 text-white font-semibold uppercase tracking-wider rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5" style={{ background: 'linear-gradient(90deg, #D4A843 0%, #0a2463 100%)' }}>
                Contact us <i className="fas fa-arrow-right"></i>
              </Link>
              <a href="tel:+917009007527" className="inline-flex items-center justify-center gap-3 px-10 py-5 border border-white/30 text-white font-semibold uppercase tracking-wider rounded-2xl hover:bg-white/10 transition-all duration-300">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
