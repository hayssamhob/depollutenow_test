import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';

interface Webinar {
  id: string;
  title: string;
  description: string;
  date: Date;
  duration: number;
  speaker: {
    name: string;
    title: string;
    avatar?: string;
  };
  attendees: number;
  registrationUrl: string;
}

interface WebinarCardProps {
  webinar: Webinar;
  onRegister: (webinarId: string) => void;
}

export function WebinarCard({ webinar, onRegister }: WebinarCardProps) {
  const isUpcoming = new Date(webinar.date) > new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm p-6"
    >
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(webinar.date)}</span>
            <span className="mx-1">•</span>
            <Clock className="h-4 w-4" />
            <span>{webinar.duration} min</span>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {webinar.title}
          </h3>
          <p className="text-gray-600 mb-4">{webinar.description}</p>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center">
              {webinar.speaker.avatar ? (
                <img
                  src={webinar.speaker.avatar}
                  alt={webinar.speaker.name}
                  className="w-10 h-10 rounded-full"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 font-medium">
                    {webinar.speaker.name.charAt(0)}
                  </span>
                </div>
              )}
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">
                  {webinar.speaker.name}
                </p>
                <p className="text-sm text-gray-500">{webinar.speaker.title}</p>
              </div>
            </div>

            <div className="flex items-center text-gray-500">
              <Users className="h-4 w-4 mr-1" />
              <span className="text-sm">{webinar.attendees} registered</span>
            </div>
          </div>

          <Button
            onClick={() => onRegister(webinar.id)}
            className="w-full"
            disabled={!isUpcoming}
          >
            <Video className="mr-2 h-4 w-4" />
            {isUpcoming ? 'Register Now' : 'Watch Recording'}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}