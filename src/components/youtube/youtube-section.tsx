import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getLatestVideos, getChannelInfo, type YouTubeVideo } from '@/lib/youtube/youtube-service';

export function YouTubeSection() {
  const [latestVideo, setLatestVideo] = useState<YouTubeVideo | null>(null);
  const [channelStats, setChannelStats] = useState<{
    subscriberCount: string;
    videoCount: string;
    viewCount: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      try {
        setError(null);
        
        // Fetch data sequentially to avoid multiple simultaneous API calls
        const videos = await getLatestVideos(1);
        if (!mounted) return;
        
        if (videos.length > 0) {
          setLatestVideo(videos[0]);
        }
        
        const stats = await getChannelInfo();
        if (!mounted) return;
        
        setChannelStats(stats);
      } catch (error) {
        console.error('Error fetching YouTube data:', error);
        if (mounted) {
          setError('Unable to load YouTube content. Please try again later.');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto mb-4" />
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-16" />
            <div className="aspect-w-16 aspect-h-9 max-w-4xl mx-auto bg-gray-200 rounded-xl" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Watch Our Latest Updates
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600"
          >
            Stay informed about our mission and progress
          </motion.p>
          
          {error && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4 mb-8 max-w-2xl mx-auto">
              <p className="text-yellow-700 text-sm">{error}</p>
            </div>
          )}
          
          {channelStats && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center gap-8 mt-6 text-sm text-gray-500"
            >
              <span>{parseInt(channelStats.subscriberCount).toLocaleString()} subscribers</span>
              <span>{parseInt(channelStats.videoCount).toLocaleString()} videos</span>
              <span>{parseInt(channelStats.viewCount).toLocaleString()} views</span>
            </motion.div>
          )}
        </div>

        {latestVideo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-w-16 aspect-h-9 max-w-4xl mx-auto rounded-xl overflow-hidden shadow-lg bg-gray-100"
          >
            <div className="relative w-full h-full">
              <iframe
                src={`https://www.youtube.com/embed/${latestVideo.id}`}
                title={latestVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
                loading="lazy"
              />
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center gap-8 mt-6"
        >
          <Button
            variant="outline"
            size="lg"
            className="inline-flex items-center"
            onClick={() => window.open('https://www.youtube.com/@DepolluteNow', '_blank')}
          >
            Visit Our Channel
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Button
            variant="default"
            size="lg"
            className="inline-flex items-center bg-green-600 hover:bg-green-700"
            onClick={() => window.location.href = '/youtube'}
          >
            View All Videos
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
