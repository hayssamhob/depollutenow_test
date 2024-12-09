import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      hero: {
        title: "Let's Depollute",
        minds: "Our Minds.",
        bodies: "Our Bodies.",
        planet: "Our Planet.",
        now: "NOW!",
        joinMovement: "Join the Movement",
        learnMore: "Learn More"
      },
      nav: {
        about: "About",
        community: "Community",
        resources: "Resources",
        signIn: "Sign In",
        signOut: "Sign Out",
        getStarted: "Get Started"
      },
      crisis: {
        title: "The Global Plastic Crisis",
        is: "is",
        big: "BIG",
        description: "Every minute, the equivalent of one garbage truck of plastic is dumped into our oceans. The time for action is NOW.",
        numbersTitle: "The Numbers that Matter",
        source: "Source",
        stats: {
          production: {
            value: "400M+",
            label: "Tons of plastic produced annually"
          },
          recycling: {
            value: "91%",
            label: "Plastic never recycled"
          },
          oceans: {
            value: "14M",
            label: "Tons entering oceans annually"
          },
          fish: {
            value: "2050",
            label: "Year plastic will outweigh fish"
          },
          microplastics: {
            value: "500x",
            label: "More microplastics than stars in galaxy"
          },
          bags: {
            value: "5min",
            label: "Average use time of plastic bags"
          },
          annual: {
            value: "500B",
            label: "Plastic bags used annually"
          },
          marine: {
            value: "100K+",
            label: "Marine mammals affected by plastic yearly"
          },
          temperature: {
            value: "1.5°C",
            label: "Temperature rise from plastic production by 2050"
          }
        }
      },
      treaty: {
        title: "Historic UN Plastic Treaty 2024",
        subtitle: "A landmark agreement to end plastic pollution worldwide",
        description: "The United Nations Environment Assembly has made history with a legally binding agreement to address the full lifecycle of plastic, from production to disposal. This groundbreaking treaty marks a crucial turning point in our fight against plastic pollution.",
        objectives: {
          title: "Key Objectives by 2025:",
          list: [
            "Reduce plastic production by 40% globally",
            "Eliminate single-use plastics in non-essential applications",
            "Establish mandatory recycling targets for all member states",
            "Create a global fund for plastic pollution mitigation"
          ]
        },
        sources: {
          title: "Authoritative Sources",
          unep: {
            title: "United Nations Environment Programme",
            description: "Official resolution details and implementation framework"
          },
          science: {
            title: "Science Journal",
            description: "Scientific analysis of treaty impacts and implementation challenges"
          },
          who: {
            title: "World Health Organization",
            description: "Health implications and public health recommendations"
          }
        },
        quote: {
          text: "This agreement is the most significant environmental multilateral deal since the Paris accord. It is an insurance policy for this generation and future ones, so they may live with plastic and not be doomed by it.",
          author: "- Inger Andersen, Executive Director, UNEP"
        }
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;