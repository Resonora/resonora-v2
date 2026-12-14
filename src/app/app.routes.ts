import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Handpan og lyd | Resonora',
    data: {
      description: 'Udforsk handpan og nærvær gennem lyd hos Resonora. Find introduktion og undervisning for nysgerrige og begyndere.',
      image: 'forside',
      imageAlt: 'En lysende pyramide i en skov',
    },
    loadComponent: () => import('./pages/landingpage/landingpage').then((m) => m.Landingpage),
  },
  {
    path: 'lyd',
    title: 'Lydmeditation – kommer snart | Resonora',
    data: {
      description: 'En verden af lyd er på vej. Følg med hos Resonora, hvor kommende tilbud om lydmeditation vil blive delt.',
      image: 'lyd',
      imageAlt: 'Rebecka med klangskåle og andre instrumenter',
    },
    loadComponent: () => import('./pages/lydrummet/lydrummet').then((m) => m.Lydrummet),
  },
  {
    path: 'handpan',
    title: 'Handpan-undervisning i Odense | Resonora',
    data: {
      description: 'Prøv handpan eller få undervisning i Odense V hos Resonora. Sessioner for begyndere og handpan-ejere – jeg kommer også gerne til dig.',
      image: 'handpan',
      imageAlt: 'En handpan i landskabet ved solnedgang',
    },
    loadComponent: () => import('./pages/handpan/handpan').then((m) => m.Handpan),
  },
  {
    path: 'handpan/for-nysgerrige',
    title: 'Prøv handpan i Odense | Resonora',
    data: {
      description: 'Oplev din første handpan i Odense V. Prøv to instrumenter, lær grundteknik, og få råd om køb. Jeg kommer også gerne til dig.',
      image: 'for-nysgerrige',
      imageAlt: 'Nærbillede af en handpan med vanddråber',
    },
    loadComponent: () =>
      import('./pages/handpan-offer1/handpan-offer1').then((m) => m.HandpanOffer1),
  },
  {
    path: 'handpan/for-begynderen',
    title: 'Lær at spille handpan i Odense | Resonora',
    data: {
      description: 'Lær dine første meditative spillemønstre i Odense V. Handpan-undervisning for begyndere – med mulighed for besøg hos dig.',
      image: 'for-begynderen',
      imageAlt: 'Håndtegnet oversigt over en handpans tonefelter',
    },
    loadComponent: () =>
      import('./pages/handpan-offer2/handpan-offer2').then((m) => m.HandpanOffer2),
  },
  {
    path: 'handpan/for-dig-med-handpan',
    title: 'Handpan-session i Odense | Resonora',
    data: {
      description: 'Få hjælp til at forstå din egen handpan i Odense V, og find spillemønstre, der passer til dig. Jeg kommer også gerne til dig.',
      image: 'egen-handpan',
      imageAlt: 'En handpan på en træstub i skoven',
    },
    loadComponent: () =>
      import('./pages/handpan-offer3/handpan-offer3').then((m) => m.HandpanOffer3),
  },
  {
    path: 'handpan/udlejning',
    title: 'Lej en handpan i Odense | Resonora',
    data: {
      description: 'Lej en handpan hos Resonora i Odense. Se priser og instrumenter, og kontakt mig for at aftale leje.',
      image: 'handpan',
      imageAlt: 'En handpan i landskabet ved solnedgang',
    },
    loadComponent: () => import('./pages/handpan-rental/handpan-rental').then((m) => m.HandpanRental),
  },
  {
    path: 'vision',
    title: 'Visionen bag Resonora | Handpan og lyd',
    data: {
      description: 'Læs historien bag Resonora og Rebeckas vision om nærvær, kreativitet og fællesskab gennem lyd.',
      image: 'vision',
      imageAlt: 'Rebecka, mennesket bag Resonora',
    },
    loadComponent: () => import('./pages/vision/vision').then((m) => m.Vision),
  },
  {
    path: 'kontakt',
    title: 'Kontakt og booking | Resonora',
    data: {
      description: 'Kontakt Resonora for spørgsmål eller booking af en handpan-session. Skriv en besked, ring eller send en e-mail.',
      image: 'kontakt',
      imageAlt: 'En handpan i skovbunden',
    },
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: '404',
    title: 'Siden findes ikke | Resonora',
    data: {
      description: 'Siden findes ikke. Gå tilbage til forsiden hos Resonora, og udforsk handpan og lyd.',
      image: 'forside',
      imageAlt: 'En lysende pyramide i en skov',
    },
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
  {
    path: '**',
    title: 'Siden findes ikke | Resonora',
    data: {
      description: 'Siden findes ikke. Gå tilbage til forsiden hos Resonora, og udforsk handpan og lyd.',
      image: 'forside',
      imageAlt: 'En lysende pyramide i en skov',
    },
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
