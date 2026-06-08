'use client'

import { useEffect, useState } from 'react'
import { addContact } from '@/hooks/useContacts'
import { sendToSheet } from '@/utils/sendToSheet'

const services = [
  'CE Certification',
  'ISO Certifications',
  'FSSC 22000',
  'SA 8000',
  'Environmental Certifications',
  'Social Audits',
  'Sustainability Certifications',
  'Food Safety Audits',
  'Other',
]

const initial = { name: '', email: '', phone: '', service: '', message: '' }

export default function ContactFormBlock({ source = 'Website', compact = false }) {
  const [formData, setFormData] = useState(initial)
  const [captchaVal, setCaptchaVal] = useState('')
  const [captchaA, setCaptchaA] = useState(0)
  const [captchaB, setCaptchaB] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function generateCaptcha() {
    setCaptchaA(Math.floor(Math.random() * 10) + 1)
    setCaptchaB(Math.floor(Math.random() * 10) + 1)
    setCaptchaVal('')
  }

  useEffect(() => {
    generateCaptcha()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    if (parseInt(captchaVal, 10) !== captchaA + captchaB) {
      alert('Captcha verification failed. Please try again.')
      generateCaptcha()
      return
    }
    setSubmitting(true)
    try {
      const payload = { ...formData, source }
      await addContact(payload)
      await sendToSheet('ContactFormBlock', { ...payload, formSource: source })
      setSubmitted(true)
      setFormData(initial)
      setCaptchaVal('')
      generateCaptcha()
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      alert(err?.message || 'Could not send message. Please try again or email us directly.')
    }
    setSubmitting(false)
  }

  const inputBase = compact
    ? 'w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-white/35 focus:outline-none focus:border-eurogold-400 transition'
    : 'form-input'

  const labelBase = compact
    ? 'block text-[10px] font-bold uppercase tracking-widest text-eurogold-400/80 mb-1.5'
    : 'block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3'

  const wrapClass = compact ? 'space-y-3' : 'space-y-5'

  return (
    <div className={compact ? '' : 'bg-white border border-slate-100 shadow-[0_32px_80px_-15px_rgba(0,0,0,0.08)] rounded-3xl p-8 md:p-10'}>
      {submitted && (
        <div
          className={
            compact
              ? 'mb-3 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-xs'
              : 'mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex items-center gap-3'
          }
        >
          {!compact && <i className="fas fa-check-circle text-green-500" />}
          <p className={compact ? '' : 'text-green-700 text-sm font-medium'}>
            Message sent successfully. We will get back to you shortly.
          </p>
        </div>
      )}
      <form className={wrapClass} onSubmit={handleSubmit}>
        <div className={compact ? 'space-y-3' : 'grid grid-cols-1 md:grid-cols-2 gap-5'}>
          <div>
            <label className={labelBase}>
              Full name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={inputBase}
              placeholder="Your name"
            />
          </div>
          <div>
            <label className={labelBase}>
              Email <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={inputBase}
              placeholder="you@company.com"
            />
          </div>
        </div>
        <div className={compact ? 'space-y-3' : 'grid grid-cols-1 md:grid-cols-2 gap-5'}>
          <div>
            <label className={labelBase}>
              Phone <span className="text-red-400">*</span>
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={inputBase}
              placeholder="+91 …"
            />
          </div>
          <div>
            <label className={labelBase}>Service</label>
            <select
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className={compact ? `${inputBase} appearance-none` : 'form-input appearance-none'}
              style={compact ? { colorScheme: 'dark' } : undefined}
            >
              <option value="" className={compact ? 'bg-[#0b1528] text-white' : undefined}>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s} value={s} className={compact ? 'bg-[#0b1528] text-white' : undefined}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className={labelBase}>
            Message <span className="text-red-400">*</span>
          </label>
          <textarea
            rows={compact ? 3 : 5}
            required
            minLength={10}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={inputBase}
            placeholder="How can we help?"
          />
        </div>
        <div className={compact ? 'p-3 rounded-xl bg-white/5 border border-white/10' : 'p-4 rounded-xl bg-[#f8fafc] border border-slate-100'}>
          <label className={labelBase}>
            <i className="fas fa-robot text-eurogold-400 mr-1" />
            Human check
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <div
              className={
                compact
                  ? 'flex items-center gap-2 px-3 py-2 rounded-lg bg-black/30 border border-white/10 text-white'
                  : 'flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200'
              }
            >
              <span className="heading-font text-base font-bold">{captchaA}</span>
              <span className="opacity-50 font-bold">+</span>
              <span className="heading-font text-base font-bold">{captchaB}</span>
              <span className="opacity-50 font-bold">=</span>
            </div>
            <input
              type="number"
              required
              value={captchaVal}
              onChange={(e) => setCaptchaVal(e.target.value)}
              className={compact ? `${inputBase} !w-24 text-center` : 'form-input !w-24 text-center'}
              placeholder="?"
            />
            <button
              type="button"
              onClick={generateCaptcha}
              className={
                compact
                  ? 'w-9 h-9 rounded-lg bg-white/10 text-white/60 hover:text-eurogold-400 flex items-center justify-center'
                  : 'w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 hover:text-euro-600 hover:bg-euro-50 transition-all'
              }
              title="Refresh captcha"
            >
              <i className="fas fa-sync-alt text-xs" />
            </button>
          </div>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className={
            compact
              ? 'w-full py-3 rounded-xl bg-eurogold-400 text-[#031022] heading-font text-[10px] font-bold uppercase tracking-widest hover:bg-eurogold-300 transition disabled:opacity-60'
              : 'w-full md:w-auto px-12 py-4 bg-euro-600 text-white heading-font text-xs font-bold rounded-2xl hover:bg-euro-700 transition shadow-2xl uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-60'
          }
        >
          <i className="fas fa-paper-plane text-[10px]" /> {submitting ? 'Sending…' : 'Send message'}
        </button>
      </form>
    </div>
  )
}
