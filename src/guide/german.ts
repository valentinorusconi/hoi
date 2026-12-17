import { cantons as cantonsDe } from './de/cantons'
import { emergencies as emergenciesDe, tasks as tasksDe } from './de/checklist'
import { guide as english } from './english'
import type { Guide } from '.'

// Deadlines, situations, offices and links to units are shared; texts, labels and sources are German.
export const guide: Guide = {
  tasks: english.tasks.map(task => ({ ...task, ...tasksDe[task.id] })),
  emergencies: english.emergencies.map(e => ({ ...e, ...emergenciesDe[e.number] })),
  cantons: english.cantons.map(canton => {
    const text = cantonsDe[canton.code]
    if (!text) return canton
    return {
      ...canton, name: text.name, capital: text.capital, offices: text.offices, notes: text.notes, residents: text.residents,
      register: canton.register && text.register && { days: canton.register.days, source: text.register },
    }
  }),
}
