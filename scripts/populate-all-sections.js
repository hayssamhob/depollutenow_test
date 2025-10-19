#!/usr/bin/env node

/**
 * Populate ALL Sanity sections with actual website content
 * 
 * This script fills in all empty sections with content extracted
 * from the actual React components and existing translations.
 */

import { createClient } from '@sanity/client';
import dotenv from 'dotenv';

dotenv.config();

const sanityClient = createClient({
  projectId: 'zlmud7gz',
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN
});

// Helper to create or update document
async function upsertDocument(docType, docId, data) {
  try {
    const existing = await sanityClient.fetch(`*[_type == $docType && _id == $docId][0]`, {
      docType,
      docId
    });

    if (existing) {
      console.log(`  ✓ Updating ${docType}...`);
      await sanityClient.patch(docId).set(data).commit();
    } else {
      console.log(`  ✓ Creating ${docType}...`);
      await sanityClient.create({
        _type: docType,
        _id: docId,
        ...data
      });
    }
    return true;
  } catch (error) {
    console.error(`  ✗ Error with ${docType}:`, error.message);
    return false;
  }
}

async function populateHeroSection() {
  console.log('\n🎯 Populating Hero Section...');
  
  const data = {
    title: {
      en: "Let's Depollute",
      fr: "Dépolluons",
      es: "Descontaminemos",
      ar: "لنزيل التلوث"
    },
    subtitles: {
      line1: {
        en: "Our Minds",
        fr: "Nos Esprits",
        es: "Nuestras Mentes",
        ar: "عقولنا"
      },
      line2: {
        en: "Our Bodies",
        fr: "Nos Corps",
        es: "Nuestros Cuerpos",
        ar: "أجسادنا"
      },
      line3: {
        en: "Our Planet",
        fr: "Notre Planète",
        es: "Nuestro Planeta",
        ar: "كوكبنا"
      }
    },
    callToAction: {
      en: "NOW!",
      fr: "MAINTENANT!",
      es: "¡AHORA!",
      ar: "الآن!"
    },
    primaryButton: {
      text: {
        en: "Join the Movement",
        fr: "Rejoindre le Mouvement",
        es: "Únete al Movimiento",
        ar: "انضم إلى الحركة"
      },
      link: '/auth?mode=register'
    },
    secondaryButton: {
      text: {
        en: "Learn More",
        fr: "En Savoir Plus",
        es: "Saber Más",
        ar: "اعرف المزيد"
      },
      link: '#learn-more'
    }
  };

  await upsertDocument('heroSection', 'heroSection', data);
}

async function populateCrisisSection() {
  console.log('\n🌍 Populating Crisis Section...');
  
  const data = {
    title: {
      en: "The Environmental Crisis",
      fr: "La Crise Environnementale",
      es: "La Crisis Ambiental",
      ar: "الأزمة البيئية"
    },
    subtitle: {
      en: "The scale of plastic pollution",
      fr: "L'ampleur de la pollution plastique",
      es: "La escala de la contaminación plástica",
      ar: "حجم التلوث البلاستيكي"
    },
    description: {
      en: "Our planet is drowning in plastic. Every minute, the equivalent of one garbage truck of plastic is dumped into our oceans. This crisis affects our health, our ecosystems, and our future.",
      fr: "Notre planète se noie dans le plastique. Chaque minute, l'équivalent d'un camion poubelle de plastique est déversé dans nos océans. Cette crise affecte notre santé, nos écosystèmes et notre avenir.",
      es: "Nuestro planeta se ahoga en plástico. Cada minuto, el equivalente a un camión de basura de plástico se vierte en nuestros océanos. Esta crisis afecta nuestra salud, nuestros ecosistemas y nuestro futuro.",
      ar: "كوكبنا يغرق في البلاستيك. كل دقيقة، يتم إلقاء ما يعادل شاحنة قمامة من البلاستيك في محيطاتنا. تؤثر هذه الأزمة على صحتنا وأنظمتنا البيئية ومستقبلنا."
    },
    callToAction: {
      text: {
        en: "Take Action Now",
        fr: "Agir Maintenant",
        es: "Actúa Ahora",
        ar: "اتخذ إجراء الآن"
      },
      link: '/auth?mode=register'
    }
  };

  await upsertDocument('crisisSection', 'crisisSection', data);
}

async function populateManifestoSection() {
  console.log('\n💪 Populating Manifesto Section...');
  
  const data = {
    title: {
      en: "We Are the Solution",
      fr: "Nous Sommes la Solution",
      es: "Somos la Solución",
      ar: "نحن الحل"
    },
    intro: {
      part1: {
        en: "Depollute Now is not just an environmental movement. It's a revolution in how we think about waste, value, and collective action. We believe that",
        fr: "Depollute Now n'est pas seulement un mouvement environnemental. C'est une révolution dans notre façon de penser aux déchets, à la valeur et à l'action collective. Nous croyons que",
        es: "Depollute Now no es solo un movimiento ambiental. Es una revolución en cómo pensamos sobre los residuos, el valor y la acción colectiva. Creemos que",
        ar: "Depollute Now ليست مجرد حركة بيئية. إنها ثورة في كيفية تفكيرنا بشأن النفايات والقيمة والعمل الجماعي. نحن نعتقد أن"
      },
      citizensTitle: {
        en: "everyday citizens",
        fr: "citoyens ordinaires",
        es: "ciudadanos comunes",
        ar: "المواطنون العاديون"
      },
      part2: {
        en: "have the power to drive real change when given the right tools and incentives.",
        fr: "ont le pouvoir de conduire un véritable changement lorsqu'ils disposent des bons outils et des bonnes incitations.",
        es: "tienen el poder de impulsar un cambio real cuando se les dan las herramientas e incentivos adecuados.",
        ar: "لديهم القدرة على إحداث تغيير حقيقي عندما يُمنحون الأدوات والحوافز المناسبة."
      }
    },
    callToAction: {
      part1: {
        en: "Together, we can save our",
        fr: "Ensemble, nous pouvons sauver notre",
        es: "Juntos, podemos salvar nuestro",
        ar: "معًا، يمكننا إنقاذ"
      },
      planet: {
        en: "planet",
        fr: "planète",
        es: "planeta",
        ar: "كوكبنا"
      },
      part2: {
        en: "and act",
        fr: "et agir",
        es: "y actuar",
        ar: "والتصرف"
      },
      now: {
        en: "NOW",
        fr: "MAINTENANT",
        es: "AHORA",
        ar: "الآن"
      },
      part3: {
        en: "while building",
        fr: "tout en construisant",
        es: "mientras construimos",
        ar: "أثناء بناء"
      },
      wealth: {
        en: "wealth",
        fr: "richesse",
        es: "riqueza",
        ar: "الثروة"
      },
      end: {
        en: ".",
        fr: ".",
        es: ".",
        ar: "."
      }
    },
    video: {
      heading: {
        en: "We Can Be the Change the World Needs —",
        fr: "Nous Pouvons Être le Changement Dont le Monde a Besoin —",
        es: "Podemos Ser el Cambio que el Mundo Necesita —",
        ar: "يمكننا أن نكون التغيير الذي يحتاجه العالم —"
      },
      now: {
        en: "Now!",
        fr: "Maintenant!",
        es: "¡Ahora!",
        ar: "الآن!"
      },
      mainHeadline: {
        we: {
          en: "We",
          fr: "Nous",
          es: "Nosotros",
          ar: "نحن"
        },
        cash: {
          en: "CASH",
          fr: "MONÉTISONS",
          es: "MONETIZAMOS",
          ar: "نحول إلى نقد"
        },
        trash: {
          en: "TRASH",
          fr: "DÉCHETS",
          es: "BASURA",
          ar: "القمامة"
        },
        now: {
          en: "NOW!",
          fr: "MAINTENANT!",
          es: "¡AHORA!",
          ar: "الآن!"
        }
      }
    },
    joinSection: {
      text: {
        en: "Ready to turn waste into wealth and make a real impact?",
        fr: "Prêt à transformer les déchets en richesse et à avoir un impact réel?",
        es: "¿Listo para convertir residuos en riqueza y generar un impacto real?",
        ar: "هل أنت مستعد لتحويل النفايات إلى ثروة وإحداث تأثير حقيقي؟"
      },
      button: {
        en: "Join Us Today",
        fr: "Rejoignez-Nous Aujourd'hui",
        es: "Únete Hoy",
        ar: "انضم إلينا اليوم"
      }
    },
    civilSociety: {
      title: {
        en: "Empowering Civil Society",
        fr: "Autonomiser la Société Civile",
        es: "Empoderando a la Sociedad Civil",
        ar: "تمكين المجتمع المدني"
      },
      intro: {
        part1: {
          en: "Depollute Now provides",
          fr: "Depollute Now fournit",
          es: "Depollute Now proporciona",
          ar: "يوفر Depollute Now"
        },
        highlight1: {
          en: "direct funding",
          fr: "financement direct",
          es: "financiamiento directo",
          ar: "التمويل المباشر"
        },
        part2: {
          en: "to environmental organizations through",
          fr: "aux organisations environnementales grâce à",
          es: "a organizaciones ambientales a través de",
          ar: "للمنظمات البيئية من خلال"
        },
        highlight2: {
          en: "blockchain technology",
          fr: "technologie blockchain",
          es: "tecnología blockchain",
          ar: "تقنية البلوكشين"
        },
        part3: {
          en: ", ensuring",
          fr: ", garantissant",
          es: ", asegurando",
          ar: "، مما يضمن"
        },
        highlight3: {
          en: "transparency",
          fr: "transparence",
          es: "transparencia",
          ar: "الشفافية"
        },
        part4: {
          en: "and",
          fr: "et",
          es: "y",
          ar: "و"
        },
        highlight4: {
          en: "accountability",
          fr: "responsabilité",
          es: "responsabilidad",
          ar: "المساءلة"
        },
        part5: {
          en: "at every step.",
          fr: "à chaque étape.",
          es: "en cada paso.",
          ar: "في كل خطوة."
        }
      },
      features: {
        funding: {
          en: "Direct Funding for NGOs",
          fr: "Financement Direct pour les ONG",
          es: "Financiamiento Directo para ONGs",
          ar: "التمويل المباشر للمنظمات غير الحكومية"
        },
        blockchain: {
          en: "Blockchain Transparency",
          fr: "Transparence Blockchain",
          es: "Transparencia Blockchain",
          ar: "شفافية البلوكشين"
        },
        responsibility: {
          en: "Shared Responsibility",
          fr: "Responsabilité Partagée",
          es: "Responsabilidad Compartida",
          ar: "المسؤولية المشتركة"
        },
        prosperity: {
          en: "Collective Prosperity",
          fr: "Prospérité Collective",
          es: "Prosperidad Colectiva",
          ar: "الازدهار الجماعي"
        }
      }
    },
    vision: {
      title: {
        en: "Our Vision for Change",
        fr: "Notre Vision du Changement",
        es: "Nuestra Visión de Cambio",
        ar: "رؤيتنا للتغيير"
      },
      points: [
        {
          text: {
            en: "Transform waste management from a cost into a revenue stream",
            fr: "Transformer la gestion des déchets d'un coût en source de revenus",
            es: "Transformar la gestión de residuos de un costo a una fuente de ingresos",
            ar: "تحويل إدارة النفايات من تكلفة إلى مصدر دخل"
          }
        },
        {
          text: {
            en: "Create economic opportunities in environmental protection",
            fr: "Créer des opportunités économiques dans la protection de l'environnement",
            es: "Crear oportunidades económicas en la protección ambiental",
            ar: "خلق فرص اقتصادية في حماية البيئة"
          }
        },
        {
          text: {
            en: "Build a global community united by purpose and profit",
            fr: "Construire une communauté mondiale unie par un but et un profit",
            es: "Construir una comunidad global unida por propósito y ganancia",
            ar: "بناء مجتمع عالمي متحد بالهدف والربح"
          }
        }
      ],
      action: {
        text: {
          en: "The time for half-measures is over. The time for bold action is now.",
          fr: "Le temps des demi-mesures est révolu. Le temps de l'action audacieuse est maintenant.",
          es: "El tiempo de las medias tintas ha terminado. El tiempo de la acción audaz es ahora.",
          ar: "انتهى وقت الحلول الجزئية. حان وقت العمل الجريء الآن."
        },
        tagline: {
          en: "Together, we cash trash and save the planet.",
          fr: "Ensemble, nous monétisons les déchets et sauvons la planète.",
          es: "Juntos, monetizamos la basura y salvamos el planeta.",
          ar: "معًا، نحول القمامة إلى نقد وننقذ الكوكب."
        }
      }
    }
  };

  await upsertDocument('manifestoSection', 'manifestoSection', data);
}

async function populateTreatySection() {
  console.log('\n📜 Populating Treaty Section...');
  
  const data = {
    title: {
      en: "The Global Plastics Treaty",
      fr: "Le Traité Mondial sur le Plastique",
      es: "El Tratado Global de Plásticos",
      ar: "معاهدة البلاستيك العالمية"
    },
    subtitle: {
      en: "A binding international agreement to end plastic pollution",
      fr: "Un accord international contraignant pour mettre fin à la pollution plastique",
      es: "Un acuerdo internacional vinculante para acabar con la contaminación plástica",
      ar: "اتفاقية دولية ملزمة لإنهاء التلوث البلاستيكي"
    },
    introduction: {
      en: "The Global Plastics Treaty represents a historic opportunity to address the plastic crisis at its source. By uniting governments, businesses, and citizens worldwide, we can create binding commitments to reduce plastic production, improve waste management, and transition to a circular economy.",
      fr: "Le Traité Mondial sur le Plastique représente une opportunité historique de s'attaquer à la crise du plastique à sa source. En unissant les gouvernements, les entreprises et les citoyens du monde entier, nous pouvons créer des engagements contraignants pour réduire la production de plastique, améliorer la gestion des déchets et passer à une économie circulaire.",
      es: "El Tratado Global de Plásticos representa una oportunidad histórica para abordar la crisis del plástico en su origen. Al unir a gobiernos, empresas y ciudadanos de todo el mundo, podemos crear compromisos vinculantes para reducir la producción de plástico, mejorar la gestión de residuos y hacer la transición hacia una economía circular.",
      ar: "تمثل معاهدة البلاستيك العالمية فرصة تاريخية لمعالجة أزمة البلاستيك من مصدرها. من خلال توحيد الحكومات والشركات والمواطنين في جميع أنحاء العالم، يمكننا إنشاء التزامات ملزمة لتقليل إنتاج البلاستيك وتحسين إدارة النفايات والانتقال إلى اقتصاد دائري."
    },
    signingCallToAction: {
      text: {
        en: "Sign the Treaty",
        fr: "Signer le Traité",
        es: "Firmar el Tratado",
        ar: "وقع على المعاهدة"
      },
      link: '/treaty/sign'
    },
    readMoreCallToAction: {
      text: {
        en: "Read Full Treaty",
        fr: "Lire le Traité Complet",
        es: "Leer Tratado Completo",
        ar: "اقرأ المعاهدة الكاملة"
      },
      link: '/treaty'
    }
  };

  await upsertDocument('treatySection', 'treatySection', data);
}

async function populatePresentationSection() {
  console.log('\n📅 Populating Presentation & Events Section...');
  
  const data = {
    title: {
      en: "Upcoming Events & Presentations",
      fr: "Événements et Présentations à Venir",
      es: "Eventos y Presentaciones Próximos",
      ar: "الأحداث والعروض القادمة"
    },
    description: {
      en: "Join us for live presentations, workshops, and community events. Learn how you can make a difference and connect with fellow changemakers.",
      fr: "Rejoignez-nous pour des présentations en direct, des ateliers et des événements communautaires. Découvrez comment vous pouvez faire la différence et vous connecter avec d'autres acteurs du changement.",
      es: "Únete a nosotros para presentaciones en vivo, talleres y eventos comunitarios. Aprende cómo puedes hacer la diferencia y conectarte con otros agentes de cambio.",
      ar: "انضم إلينا للعروض التقديمية المباشرة وورش العمل والفعاليات المجتمعية. تعلم كيف يمكنك إحداث فرق والتواصل مع زملائك صانعي التغيير."
    },
    viewAll: {
      en: "View all events on Luma →",
      fr: "Voir tous les événements sur Luma →",
      es: "Ver todos los eventos en Luma →",
      ar: "عرض جميع الأحداث على Luma ←"
    },
    whatsappCta: {
      title: {
        en: "Connect With Us on WhatsApp",
        fr: "Connectez-vous avec Nous sur WhatsApp",
        es: "Conéctate con Nosotros en WhatsApp",
        ar: "تواصل معنا على WhatsApp"
      },
      subtitle: {
        en: "Get instant updates, ask questions, and join our community conversation. Chat with us directly!",
        fr: "Recevez des mises à jour instantanées, posez des questions et rejoignez notre conversation communautaire. Discutez directement avec nous!",
        es: "Recibe actualizaciones instantáneas, haz preguntas y únete a nuestra conversación comunitaria. ¡Chatea directamente con nosotros!",
        ar: "احصل على تحديثات فورية، اطرح الأسئلة، وانضم إلى محادثة مجتمعنا. تحدث معنا مباشرة!"
      },
      button: {
        en: "Message Us",
        fr: "Envoyez-nous un Message",
        es: "Envíanos un Mensaje",
        ar: "راسلنا"
      },
      phoneNumber: '212605625519',
      defaultMessage: {
        en: 'Hi Depollute Now! I am interested and would love to chat about the project.',
        fr: 'Bonjour Depollute Now! Je suis intéressé et j\'aimerais discuter du projet.',
        es: 'Hola Depollute Now! Estoy interesado y me encantaría hablar sobre el proyecto.',
        ar: 'مرحبًا Depollute Now! أنا مهتم وأود التحدث عن المشروع.'
      }
    },
    hostEventCta: {
      title: {
        en: "Want to host your own event?",
        fr: "Vous souhaitez organiser votre propre événement?",
        es: "¿Quieres organizar tu propio evento?",
        ar: "هل تريد استضافة حدثك الخاص؟"
      },
      button: {
        en: "Get in touch with our team",
        fr: "Contactez notre équipe",
        es: "Ponte en contacto con nuestro equipo",
        ar: "تواصل مع فريقنا"
      },
      email: 'events@depollutenow.org'
    }
  };

  await upsertDocument('presentationSection', 'presentationSection', data);
}

async function main() {
  console.log('🚀 Populating ALL Sanity sections with actual content...\n');
  
  if (!process.env.SANITY_WRITE_TOKEN) {
    console.error('❌ Error: SANITY_WRITE_TOKEN environment variable not set');
    process.exit(1);
  }

  try {
    await populateHeroSection();
    await populateCrisisSection();
    await populateManifestoSection();
    await populateTreatySection();
    await populatePresentationSection();

    console.log('\n✨ All sections populated successfully!');
    console.log('\n📋 Next steps:');
    console.log('   1. Visit Sanity Studio to review all content');
    console.log('   2. Make any adjustments you need');
    console.log('   3. Add missing translations for other languages');
    console.log('   4. Run npm run build to sync and deploy');

  } catch (error) {
    console.error('\n❌ Population failed:', error);
    process.exit(1);
  }
}

main();
