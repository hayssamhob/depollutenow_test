'use client';

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Initialize i18n synchronously with complete resources
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'fr', 'es', 'ar'],
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
    resources: {
      en: {
        translation: {
          nav: {
            about: "About",
            packages: "Packages",
            community: "Community",
            resources: "Resources",
            dashboard: "Dashboard",
            settings: "Settings",
            signIn: "Sign In",
            signOut: "Sign Out",
            getStarted: "Get Started"
          },
          hero: {
            title: "Pollution is Poisoning",
            minds: "Our Minds",
            bodies: "Our Bodies",
            planet: "Our Planet",
            now: "NOW!",
            joinMovement: "Join the Movement",
            learnMore: "Learn More",
            presentationTitle: "Upcoming Presentations",
            presentationDescription: "Join us for live presentations and discussions"
          },
          treaty: {
            title: "The Global Plastics Treaty",
            subtitle: "A historic opportunity to end plastic pollution",
            objectives: {
              title: "Key Objectives",
              list: [
                "Reduce plastic production globally",
                "Phase out harmful chemicals in plastics",
                "Improve waste management systems",
                "Support circular economy models",
                "Ensure corporate accountability"
              ],
              imminent: {
                title: "Imminent Action Required",
                paragraphs: "The treaty negotiations are happening now. We need immediate action.",
                callToAction: "Join us in demanding strong action from world leaders."
              }
            },
            sources: {
              title: "Key Resources"
            },
            quote: {
              text: "We cannot solve our problems with the same thinking we used when we created them.",
              author: "Albert Einstein"
            }
          },
          auth: {
            success: {
              logout: "Signed out successfully"
            },
            error: {
              logout: "Failed to sign out"
            }
          }
        },
      },
      fr: {
        translation: {
          nav: {
            about: "À propos",
            packages: "Forfaits",
            community: "Communauté",
            resources: "Ressources",
            dashboard: "Tableau de bord",
            settings: "Paramètres",
            signIn: "Se connecter",
            signOut: "Se déconnecter",
            getStarted: "Commencer"
          },
          hero: {
            title: "La pollution empoisonne",
            minds: "Nos esprits",
            bodies: "Nos corps",
            planet: "Notre planète",
            now: "MAINTENANT!",
            joinMovement: "Rejoignez le mouvement",
            learnMore: "En savoir plus",
            presentationTitle: "Présentations à venir",
            presentationDescription: "Rejoignez-nous pour des présentations en direct"
          },
          treaty: {
            title: "Le Traité mondial sur les plastiques",
            subtitle: "Une opportunité historique de mettre fin à la pollution plastique",
            objectives: {
              title: "Objectifs clés",
              list: [
                "Réduire la production mondiale de plastique",
                "Éliminer les produits chimiques nocifs dans les plastiques",
                "Améliorer les systèmes de gestion des déchets",
                "Soutenir les modèles d'économie circulaire",
                "Assurer la responsabilité des entreprises"
              ],
              imminent: {
                title: "Action immédiate requise",
                paragraphs: "Les négociations du traité ont lieu maintenant. Nous avons besoin d'une action immédiate.",
                callToAction: "Rejoignez-nous pour exiger une action forte des dirigeants mondiaux."
              }
            },
            sources: {
              title: "Ressources clés"
            },
            quote: {
              text: "Nous ne pouvons pas résoudre nos problèmes avec la même pensée que nous avons utilisée lorsque nous les avons créés.",
              author: "Albert Einstein"
            }
          },
          auth: {
            success: {
              logout: "Déconnexion réussie"
            },
            error: {
              logout: "Échec de la déconnexion"
            }
          }
        },
      },
      es: {
        translation: {
          nav: {
            about: "Acerca de",
            packages: "Paquetes",
            community: "Comunidad",
            resources: "Recursos",
            dashboard: "Panel",
            settings: "Configuración",
            signIn: "Iniciar sesión",
            signOut: "Cerrar sesión",
            getStarted: "Comenzar"
          },
          hero: {
            title: "La contaminación está envenenando",
            minds: "Nuestras mentes",
            bodies: "Nuestros cuerpos",
            planet: "Nuestro planeta",
            now: "¡AHORA!",
            joinMovement: "Únete al movimiento",
            learnMore: "Aprende más",
            presentationTitle: "Próximas presentaciones",
            presentationDescription: "Únete a nosotros para presentaciones en vivo"
          },
          treaty: {
            title: "El Tratado Global sobre Plásticos",
            subtitle: "Una oportunidad histórica para acabar con la contaminación plástica",
            objectives: {
              title: "Objetivos clave",
              list: [
                "Reducir la producción mundial de plástico",
                "Eliminar productos químicos nocivos en los plásticos",
                "Mejorar los sistemas de gestión de residuos",
                "Apoyar modelos de economía circular",
                "Garantizar la responsabilidad corporativa"
              ],
              imminent: {
                title: "Acción inmediata requerida",
                paragraphs: "Las negociaciones del tratado están sucediendo ahora. Necesitamos acción inmediata.",
                callToAction: "Únete a nosotros para exigir una acción fuerte de los líderes mundiales."
              }
            },
            sources: {
              title: "Recursos clave"
            },
            quote: {
              text: "No podemos resolver nuestros problemas con el mismo pensamiento que usamos cuando los creamos.",
              author: "Albert Einstein"
            }
          },
          auth: {
            success: {
              logout: "Sesión cerrada exitosamente"
            },
            error: {
              logout: "Error al cerrar sesión"
            }
          }
        },
      },
      ar: {
        translation: {
          nav: {
            about: "حول",
            packages: "الحزم",
            community: "المجتمع",
            resources: "الموارد",
            dashboard: "لوحة القيادة",
            settings: "الإعدادات",
            signIn: "تسجيل الدخول",
            signOut: "تسجيل الخروج",
            getStarted: "ابدأ"
          },
          hero: {
            title: "التلوث يسمم",
            minds: "عقولنا",
            bodies: "أجسادنا",
            planet: "كوكبنا",
            now: "الآن!",
            joinMovement: "انضم إلى الحركة",
            learnMore: "اعرف المزيد",
            presentationTitle: "العروض القادمة",
            presentationDescription: "انضم إلينا للعروض التقديمية المباشرة"
          },
          treaty: {
            title: "معاهدة البلاستيك العالمية",
            subtitle: "فرصة تاريخية لإنهاء التلوث البلاستيكي",
            objectives: {
              title: "الأهداف الرئيسية",
              list: [
                "تقليل إنتاج البلاستيك عالميًا",
                "التخلص التدريجي من المواد الكيميائية الضارة في البلاستيك",
                "تحسين أنظمة إدارة النفايات",
                "دعم نماذج الاقتصاد الدائري",
                "ضمان المساءلة المؤسسية"
              ],
              imminent: {
                title: "مطلوب إجراء فوري",
                paragraphs: "مفاوضات المعاهدة تحدث الآن. نحن بحاجة إلى إجراء فوري.",
                callToAction: "انضم إلينا في المطالبة بإجراءات قوية من قادة العالم."
              }
            },
            sources: {
              title: "الموارد الرئيسية"
            },
            quote: {
              text: "لا يمكننا حل مشاكلنا بنفس التفكير الذي استخدمناه عندما أنشأناها.",
              author: "ألبرت أينشتاين"
            }
          },
          auth: {
            success: {
              logout: "تم تسجيل الخروج بنجاح"
            },
            error: {
              logout: "فشل تسجيل الخروج"
            }
          }
        },
      },
    },
  });

export default i18n;
