import { retry, say } from '../author'
import type { Pair, Scenario, Turn } from '../types'

// Am Apéro mit dem Team: zuerst förmlich, dann das Du annehmen und anstossen.

function duOffer(phrase: string, meaning: string): Turn {
  return {
    phrase, meaning,
    task: 'Nimm Ruths Angebot an, euch zu duzen.',
    hint: 'Bietet dir jemand das Du an, nimmst du es an und sagst ab jetzt «du» und den Vornamen.',
    options: [
      say('accept', 'Sehr gern, Ruth!', 'Du nimmst das Du an und sprichst sie mit dem Vornamen an.', 'toast',
        'Gern Ruth', 'Gerne Ruth', 'Sehr gerne Ruth', 'Gern', 'Gerne', 'Sehr gern', 'Sehr gerne', 'Danke', 'Merci', 'Danke schön',
        'Vielen Dank', 'Merci vilmal', 'Danke Ruth', 'Merci Ruth', 'Merci vilmal Ruth', 'Vielen Dank Ruth', 'Ruth', 'Freut mich Ruth',
        'Super Ruth', 'Okay Ruth', 'OK Ruth', 'Gern Ruth ich bin Alex', 'Gerne Ruth ich bin Alex', 'Danke Ruth ich bin Alex',
        'Merci Ruth ich bin Alex', 'Gerne ich bin Alex', 'Gern ich bin Alex', 'Ich bin Alex', 'Sag Alex zu mir', 'Ich heisse Alex',
        'Ja gern', 'Ja gerne', 'Ja gern Ruth', 'Ja gerne Ruth', 'Danke gerne', 'Danke Ruth gerne', 'Merci gerne', 'Super gerne'),
      retry('Danke, Frau Meier!', 'Du bleibst beim Nachnamen.',
        'Ruth hat dir gerade das Du angeboten. Sag ab jetzt «Ruth» und «du» – bei «Frau Meier» zu bleiben, würde distanziert wirken.'),
      say('drink', 'Gern, Ruth! Was trinken wir denn?', 'Du nimmst an und fragst nach dem Wein.', 'wine',
        'Was trinken wir', 'Was trinken wir denn', 'Was trinken wir Ruth', 'Gern was trinken wir', 'Gerne was trinken wir',
        'Danke Ruth was trinken wir', 'Merci Ruth was trinken wir', 'Gerne Ruth was trinken wir denn', 'Was ist das für ein Wein',
        'Was für ein Wein ist das', 'Welcher Wein ist das', 'Was gibt es zu trinken', 'Was gibts zu trinken', 'Was ist im Glas',
        'Gerne was gibt es zu trinken', 'Gern Ruth was gibt es zu trinken', 'Gerne Ruth was ist das für ein Wein'),
    ],
  }
}

const cheers: Pair = {
  phrase: 'Proscht! Komm, ich stelle dich den anderen vor.',
  meaning: 'Ruth stösst mit dir an und stellt dich dem Team vor.',
}
const sante: Pair = {
  phrase: 'Santé! Und probier unbedingt den Käse – er ist aus der Region.',
  meaning: 'Ruth antwortet auf Französisch und bietet dir etwas zu essen an.',
}

function toast(phrase: string, meaning: string): Turn {
  return {
    phrase, meaning,
    task: 'Stoss mit Ruth an.',
    hint: 'Heb dein Glas und sag «Proscht!», «Zum Wohl!» oder «Santé!». Viele schauen sich beim Anstossen in die Augen.',
    options: [
      say('prost', 'Proscht, Ruth!', 'Du stösst an und schaust ihr dabei in die Augen.', cheers,
        'Proscht', 'Prost', 'Prost Ruth', 'Prosit', 'Prosit Ruth', 'Zum Wohl', 'Zum Wohl Ruth', 'Proscht zäme', 'Prost zusammen',
        'Proscht Ruth danke', 'Prost aufs Team', 'Proscht und danke'),
      retry('Ich nehme zuerst schnell einen Schluck.', 'Du trinkst vor dem Anstossen.',
        'Warte mit dem ersten Schluck: Heb dein Glas, stoss mit den Leuten in deiner Nähe an, schau ihnen dabei in die Augen und sag «Proscht», «Zum Wohl» oder «Santé» – dann trinkst du.'),
      say('sante', 'Santé! Auf einen guten Start.', 'Du stösst auf Französisch an und wünschst dem Team alles Gute.', sante,
        'Santé', 'Sante', 'Santé Ruth', 'Auf einen guten Start', 'Auf einen guten Anfang', 'Auf gute Zusammenarbeit', 'Aufs Team',
        'Auf das Team', 'Santé auf einen guten Start', 'Santé auf gute Zusammenarbeit', 'Salute', 'Viva'),
    ],
  }
}

export const apero: Scenario = {
  id: 'apero', icon: 'friends', title: 'Apéro mit dem Team', goal: 'Eine Kollegin kennenlernen und anstossen', length: 3,
  turns: {
    start: {
      phrase: 'Grüezi! Sie sind sicher neu im Team. Ich bin Ruth Meier aus der Finanzabteilung.',
      meaning: 'Eine Kollegin grüsst dich mit dem höflichen Schweizer Gruss und stellt sich mit vollem Namen vor.',
      task: 'Stell dich Ruth Meier vor.',
      hint: 'Bis dir jemand das Du anbietet, bleibst du förmlich: «Frau Meier» und «Sie».',
      options: [
        say('name', 'Freut mich, Frau Meier. Ich bin Alex.', 'Du grüsst sie höflich und nennst deinen Namen.', 'du',
          'Freut mich Frau Meier', 'Freut mich sehr Frau Meier', 'Sehr erfreut Frau Meier', 'Angenehm Frau Meier', 'Grüezi Frau Meier',
          'Frau Meier ich bin Alex', 'Grüezi Frau Meier ich bin Alex', 'Freut mich ich bin Alex', 'Ich bin Alex freut mich',
          'Ich bin Alex', 'Ich heisse Alex', 'Mein Name ist Alex', 'Freut mich Frau Meier ich heisse Alex',
          'Freut mich Frau Meier mein Name ist Alex', 'Freut mich sehr ich bin Alex', 'Freut mich sehr Frau Meier ich bin Alex',
          'Sehr erfreut Frau Meier ich bin Alex', 'Angenehm Frau Meier ich bin Alex', 'Ich bin Alex freut mich Frau Meier'),
        retry('Hoi Ruth! Freut mich.', 'Du sprichst sie gleich mit dem Vornamen an.',
          'Sie hat sich mit vollem Namen vorgestellt: Bleib bei «Frau Meier» und «Sie», bis sie dir das Du anbietet. Viele Schweizer Betriebe beginnen förmlich.'),
        say('question', 'Freut mich, Frau Meier. Wie lange arbeiten Sie schon hier?', 'Du grüsst sie höflich und stellst eine Frage.', 'years',
          'Wie lange arbeiten Sie schon hier', 'Wie lange arbeiten Sie schon hier Frau Meier', 'Freut mich wie lange arbeiten Sie schon hier',
          'Frau Meier wie lange arbeiten Sie schon hier', 'Wie lange sind Sie schon hier', 'Wie lange sind Sie schon dabei',
          'Wie lange sind Sie schon im Team', 'Wie lange sind Sie schon in der Firma', 'Arbeiten Sie schon lange hier',
          'Sind Sie schon lange hier', 'Sind Sie schon lange dabei', 'Wie lange sind Sie schon hier Frau Meier',
          'Seit wann arbeiten Sie hier', 'Seit wann sind Sie hier', 'Freut mich Frau Meier seit wann arbeiten Sie hier'),
      ],
    },
    du: duOffer('Freut mich auch, Alex. Bei uns im Team duzen sich alle – ich bin Ruth!',
      'Ruth bietet dir das Du an.'),
    years: duOffer('Schon zwölf Jahre! Und bitte, wir duzen uns hier alle – ich bin Ruth.',
      'Ruth antwortet und bietet dir das Du an.'),
    toast: toast('Willkommen im Team! Proscht!',
      'Ruth hebt ihr Glas, um mit dir anzustossen; «Proscht» ist Schweizerdeutsch für «Prost».'),
    wine: toast('Ein Chasselas aus der Waadt. Willkommen im Team – Proscht!',
      'Ruth nennt den Weisswein und hebt ihr Glas; «Proscht» ist Schweizerdeutsch für «Prost».'),
  },
}
