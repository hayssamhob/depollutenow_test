import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format, nextDay } from 'date-fns';
import { fr, enUS } from 'date-fns/locale';

function MeetingsPage() {
  const meetingDetails = {
    fr: {
      title: " Présentation sur l'Opportunité des Crédits Plastiques",
      schedule: "Mardi 26 décembre",
      time: "12:00 CET",
      duration: "60 minutes",
      platform: "Zoom",
      description: "Découvrez comment vous pouvez contribuer à un monde plus propre tout en générant un revenu en ligne.",
      registerUrl: "https://scheduler.zoom.us/depollute-now/depolluons-nous-hebdo",
      specialNote: "(Horaire exceptionnel pour les fêtes - normalement à 20:00)",
      features: [
        {
          icon: Calendar,
          title: "Programme Hebdomadaire",
          description: "Tous les mardis pour maintenir l'élan"
        },
        {
          icon: Clock,
          title: "Horaire Pratique",
          description: "Sessions en soirée pour s'adapter à tous"
        },
        {
          icon: Users,
          title: "Focus Communautaire",
          description: "Connectez-vous avec des défenseurs de l'environnement"
        },
        {
          icon: Video,
          title: "Sessions Interactives",
          description: "Participez aux discussions et partagez vos idées"
        }
      ]
    },
    en: {
      title: " Presentation on Plastic Credits Opportunity",
      schedule: "Every Thursday",
      time: "20:00 CET",
      duration: "60 minutes",
      platform: "Zoom",
      description: "Discover how you can contribute to a cleaner world while generating online income.",
      registerUrl: "https://scheduler.zoom.us/depollute-now/depollute-now-weekly",
      features: [
        {
          icon: Calendar,
          title: "Weekly Schedule",
          description: "Every Thursday to maintain momentum"
        },
        {
          icon: Clock,
          title: "Convenient Timing",
          description: "Evening sessions to accommodate most schedules"
        },
        {
          icon: Users,
          title: "Community Focused",
          description: "Connect with environmental advocates worldwide"
        },
        {
          icon: Video,
          title: "Interactive Sessions",
          description: "Participate in discussions and share your insights"
        }
      ]
    }
  };

  // Get next occurrence of the meeting
  const getNextMeeting = (dayNumber: number) => {
    const today = new Date();
    return nextDay(today, dayNumber);
  };

  const nextFrenchMeeting = getNextMeeting(2); // Tuesday
  const nextEnglishMeeting = getNextMeeting(4); // Thursday

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Weekly Community Meetings
            </motion.h1>
          </div>

          {/* French Session */}
          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">{meetingDetails.fr.title}</h2>
                  <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    Français
                  </span>
                </div>
                <p className="text-gray-600 mb-6">{meetingDetails.fr.description}</p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-green-500 mr-3" />
                    <div>
                      <span className="font-medium text-gray-900">Prochaine session:</span>
                      <span className="ml-2 text-gray-600">
                        {format(nextFrenchMeeting, 'PPP', { locale: fr })}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-green-500 mr-3" />
                    <div>
                      <span className="font-medium text-gray-900">Horaire:</span>
                      <span className="ml-2 text-gray-600">{meetingDetails.fr.time}</span>
                      <span className="ml-2 text-gray-600">{meetingDetails.fr.specialNote}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <Button
                    size="lg"
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => window.open(meetingDetails.fr.registerUrl, '_blank')}
                  >
                    S'inscrire à la réunion
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* English Session */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">{meetingDetails.en.title}</h2>
                  <span className="px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                    English
                  </span>
                </div>
                <p className="text-gray-600 mb-6">{meetingDetails.en.description}</p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-green-500 mr-3" />
                    <div>
                      <span className="font-medium text-gray-900">Next session:</span>
                      <span className="ml-2 text-gray-600">
                        {format(nextEnglishMeeting, 'PPP', { locale: enUS })}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-green-500 mr-3" />
                    <div>
                      <span className="font-medium text-gray-900">Time:</span>
                      <span className="ml-2 text-gray-600">{meetingDetails.en.time}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <Button
                    size="lg"
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => window.open(meetingDetails.en.registerUrl, '_blank')}
                  >
                    Register for Meeting
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Meeting Features */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8">What to Expect</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {meetingDetails.en.features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-white p-6 rounded-xl shadow-sm"
                >
                  <feature.icon className="h-8 w-8 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Notice about regular schedule */}
          <div className="mt-12 text-center text-gray-600">
            <p className="font-medium mb-2">Horaires habituels / Regular Schedule:</p>
            <p>🇫🇷 Sessions en français : Tous les mardis à 20:00 CET</p>
            <p>🇬🇧 English Sessions: Every Thursday at 20:00 CET</p>
            <p className="mt-4 text-amber-600 font-medium">
              Note: Cette semaine, la session en français est exceptionnellement à 12:00 CET au lieu de 20:00 CET
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MeetingsPage;
