import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { emergencies, emergenciesDe } from './guide/emergencies'
import type { Emergency } from './guide/types'
import { messages } from './i18n'
import type { UiLanguage } from './lang'
import { onBack } from './native'
import { Modal, useApp } from './ui'
import './emergency.css'

export function Numbers({ numbers }: { numbers: Emergency[] }) {
  return <ul className="numbers">{numbers.map(e => <li key={e.number}>
    <a className="number" href={`tel:${e.number}`} aria-label={`${e.number} · ${e.label}`}>
      <Phone size={17} aria-hidden/>{e.number}
    </a>
    <span><b>{e.label}</b><small className="sub">{e.text}</small></span>
  </li>)}</ul>
}

function EmergencyModal({ lang, close }: { lang: UiLanguage; close: () => void }) {
  const t = messages[lang]
  return <Modal title={t.handbook.emergency} close={close} closeLabel={t.common.close} wide>
    <Numbers numbers={lang === 'de' ? emergenciesDe : emergencies}/>
  </Modal>
}

/** Standalone access from the welcome and error screens, without any course data. */
export function EmergencyButton({ lang }: { lang: UiLanguage }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (!show) return
    const listener = onBack(() => { setShow(false); return true })
    return () => { void listener.then(remove => remove()) }
  }, [show])
  return <>
    <button className="emergency-link" onClick={() => setShow(true)}>
      <Phone size={17} aria-hidden/>{messages[lang].handbook.emergency}
    </button>
    {show && <EmergencyModal lang={lang} close={() => setShow(false)}/>}
  </>
}

export function EmergencyDialog() {
  const { course, open } = useApp()
  return <EmergencyModal lang={course.from} close={() => open(null)}/>
}
