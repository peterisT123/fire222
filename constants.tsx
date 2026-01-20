
import { Step } from './types';

export const COMPENSA_COLORS = {
  primary: '#008D41', // Compensa Green
  secondary: '#F2F2F2',
  text: '#333333',
  lightText: '#666666'
};

export const FLOW_STEPS: Step[] = [
  {
    id: 'intro',
    title: 'Solis 1 - Kādiem riskiem vēlieties apdrošināt',
    subtitle: 'Izvēlieties galveno riska veidu, lai redzētu rīcības plānu negadījuma situācijā.',
    options: [
      { id: 'fire', label: 'Ugunsgrēks', icon: 'Flame', nextStepId: 'emergency_services' },
      { id: 'water', label: 'Ūdens noplūde / Šķidrumu noplūde', icon: 'Droplets', nextStepId: 'water_leak' },
      { id: 'theft', label: 'Zādzība / Laupīšana / Vandālisms', icon: 'ShieldAlert', nextStepId: 'police' },
      { id: 'storm', label: 'Dabas stihija (vētra, krusa)', icon: 'Wind', nextStepId: 'damage_assessment' },
      { id: 'other', label: 'Cits negadījums', icon: 'Info', nextStepId: 'damage_assessment' }
    ]
  },
  {
    id: 'emergency_services',
    title: 'Sazinieties ar glābšanas dienestiem',
    subtitle: 'Drošība ir pirmajā vietā. Pārliecinieties, ka briesmas ir novērstas.',
    options: [
      { id: 'done_emergency', label: 'Dienesti informēti, briesmas novērstas', icon: 'CheckCircle', nextStepId: 'damage_assessment' }
    ],
    details: {
      requiredDocs: ['VUGD izziņa par ugunsgrēka faktu'],
      actions: ['Sazinieties ar VUGD (112)', 'Centieties ierobežot bojājumu izplatību, ja tas ir droši'],
      contacts: [
        { label: 'Valsts ugunsdzēsības un glābšanas dienests', value: '112', type: 'phone' }
      ]
    }
  },
  {
    id: 'water_leak',
    title: 'Novērsiet noplūdes cēloni',
    subtitle: 'Svarīgi operatīvi rīkoties, lai mazinātu zaudējumus.',
    options: [
      { id: 'done_water', label: 'Noplūde apturēta', icon: 'Droplets', nextStepId: 'damage_assessment' }
    ],
    details: {
      requiredDocs: ['Apsaimniekotāja akts par avārijas faktu un cēloni'],
      actions: ['Sazinieties ar ēkas apsaimniekotāju vai avārijas dienestu', 'Noslēdziet ūdens padevi', 'Informējiet kaimiņus, ja tie ir skarti'],
      contacts: [
        { label: 'Informatīvais tālrunis Inta', value: '29411639', type: 'phone' }
      ]
    }
  },
  {
    id: 'police',
    title: 'Informējiet policiju',
    subtitle: 'Par zādzību, laupīšanu vai trešo personu ļaundarību obligāti jāziņo policijai.',
    options: [
      { id: 'done_police', label: 'Policija informēta', icon: 'CheckCircle', nextStepId: 'damage_assessment' }
    ],
    details: {
      requiredDocs: ['Policijas izziņa / protokols par notikušo'],
      actions: ['Nekavējoties ziņojiet policijai', 'Nemainiet notikuma vietas apstākļus', 'Sastādiet pazudušo mantu sarakstu'],
      contacts: [
        { label: 'Valsts policija', value: '110', type: 'phone' }
      ]
    }
  },
  {
    id: 'damage_assessment',
    title: 'Fiksējiet zaudējumus',
    subtitle: 'Sagatavojiet nepieciešamo informāciju atlīdzības pieteikumam.',
    options: [
      { id: 'finish', label: 'Viss sagatavots, pieteikt atlīdzību', icon: 'Send', isFinal: true }
    ],
    details: {
      requiredDocs: [
        'Bojāto mantu saraksts',
        'Fotoattēli vai video no notikuma vietas un bojājumiem',
        'Dokumenti, kas apliecina īpašumtiesības vai mantas vērtību'
      ],
      actions: [
        'Nofotografējiet bojājumus pirms to novēršanas',
        'Saglabājiet bojātās detaļas vai mantas apskatei',
        'Neveiciet remontdarbus bez saskaņošanas (izņemot avārijas seku novēršanu)'
      ],
      contacts: [
        { label: 'Informatīvais tālrunis Inta', value: '29411639', type: 'phone' }
      ]
    }
  }
];
