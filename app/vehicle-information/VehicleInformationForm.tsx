'use client'

import { useRef, useState } from 'react'
import { submitIntake } from '@/lib/submit-intake'
import { productionBuild } from "@/lib/deployment";
import { trackEvent } from '@/lib/analytics'
import styles from '../scheduling.module.css'

const textFields = [
  ['customer_name','Customer Name','text',true], ['phone','Phone','tel',true], ['email','Email','email',true],
  ['vehicle_year','Vehicle Year','number',true], ['vehicle_make','Vehicle Make','text',true], ['vehicle_model','Vehicle Model','text',true],
  ['engine_size','Engine Size','text',false], ['vin','VIN','text',false], ['mileage','Mileage','number',false],
  ['license_plate','License Plate','text',false], ['warranty_company','Warranty Company','text',false],
] as const

// Native focus can reveal just the caret. Move only enough to show the whole note.
function revealNote({ currentTarget: field }: React.FocusEvent<HTMLTextAreaElement>) {
  requestAnimationFrame(() => {
    if (document.activeElement !== field) return
    const box = field.getBoundingClientRect()
    const top = Math.max(0, document.querySelector('header')?.getBoundingClientRect().bottom ?? 0)
    const space = window.innerHeight - top - box.height
    if (space < 0) return // Keep native caret scrolling when the whole field cannot fit.
    const gap = Math.min(4, space / 2)
    const delta = box.top < top ? box.top - top - gap
      : box.bottom > window.innerHeight ? box.bottom - window.innerHeight + gap : 0
    if (Math.abs(delta) > 0.5) window.scrollBy({ top: delta, behavior: 'instant' })
  })
}

export default function VehicleInformationForm() {
  const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID
  const action = productionBuild && formId ? `https://formspree.io/f/${formId}` : undefined
  const pending = useRef(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'rejected' | 'unknown'>('idle')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!action || pending.current) return
    pending.current = true
    setStatus('sending')
    const result = await submitIntake(action, new FormData(event.currentTarget))
    if (result !== 'accepted') {
      pending.current = result === 'unknown'
      setStatus(result)
      return
    }
    try {
      trackEvent('vehicle_form_submitted')
    } catch {
      // Analytics is optional. Never ask the customer to resend accepted details.
    }
    window.location.replace('/thank-you')
  }

  return <form className={styles.formCard} action={action} method="POST" encType="multipart/form-data" onSubmit={handleSubmit}>
    <input type="hidden" name="_subject" value="New Scheduled Appointment" />
    <div className={styles.formGrid}>
      {textFields.map(([name,label,type,required]) => <div className={styles.field} key={name}><label htmlFor={name}>{label}{required && ' *'}</label><input id={name} name={name} type={type} required={required} /></div>)}
      <fieldset className={styles.choice}><legend>Arrival plan *</legend><div>{['Waiting','Drop Off','Need Shuttle','Need Loaner'].map(option => <label key={option}><input type="radio" name="arrival_plan" value={option} required /> {option}</label>)}</div></fieldset>
      <div className={`${styles.field} ${styles.full}`}><label htmlFor="primary_concern">Primary Concern *</label><textarea onFocus={revealNote} id="primary_concern" name="primary_concern" required placeholder="Describe the symptom, when it started, and anything that makes it better or worse." /></div>
      <div className={`${styles.field} ${styles.full}`}><label htmlFor="additional_concerns">Additional Concerns</label><textarea onFocus={revealNote} id="additional_concerns" name="additional_concerns" /></div>
      {[['photos','Upload Photos'],['warranty_card','Upload Warranty Card'],['previous_estimate','Upload Previous Estimate']].map(([name,label]) => <div className={styles.field} key={name}><label htmlFor={name}>{label}</label><input id={name} name={name} type="file" accept="image/*,.pdf" multiple={name === 'photos'} /></div>)}
      <div className={styles.notice}><label className={styles.authorization}><input type="checkbox" name="diagnostic_authorization" value="Authorized" required /><span><strong>I authorize R Complete Auto Care to perform diagnostics.</strong><br />Diagnostic charges apply if repairs are declined. *</span></label></div>
      {productionBuild && (!action || status === 'rejected' || status === 'unknown') && (
        <p role="alert">
          {!action ? 'Online intake is unavailable.'
            : status === 'unknown' ? 'We could not confirm delivery. Please check with the shop before sending again.'
            : 'Your information was not accepted. Check the fields and attachments or try later.'}
          {' '}<a href="tel:2192622711">Call (219) 262-2711</a>
        </p>
      )}
      <button className={styles.submit} type="submit" disabled={!action || status === 'sending' || status === 'unknown'} aria-busy={status === 'sending'}>
        {!productionBuild ? 'Preview only — submission disabled' : status === 'sending' ? 'Sending…' : 'Send Vehicle Information'}
      </button>
    </div>
  </form>
}
