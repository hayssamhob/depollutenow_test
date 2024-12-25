import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, Users, Video, Eye, Calendar, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { 
  getLatestVideos, 
  getChannelDetails,
  getPlaylists,
  type YouTubeVideo,
  type YouTubePlaylist,
  type ChannelDetails 
} from '@/lib/youtube/youtube-service';

function YouTubePage() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [channelDetails, setChannelDetails] = useState<ChannelDetails | null>(null);
  const [playlists, setPlaylists] = useState<YouTubePlaylist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [fetchedVideos, details, fetchedPlaylists] = await Promise.all([
          getLatestVideos(6),
          getChannelDetails(),
          getPlaylists(),
        ]);
        
        setVideos(fetchedVideos);
        setChannelDetails(details);
        setPlaylists(fetchedPlaylists);
      } catch (error) {
        console.error('Error fetching YouTube data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-gray-200 rounded w-1/3 mx-auto" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <div className="aspect-video bg-gray-200 rounded-lg" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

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
              Our YouTube Channel
            </motion.h1>
            {channelDetails && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
              >
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">
                    {parseInt(channelDetails.statistics.subscriberCount).toLocaleString()}
                  </div>
                  <div className="text-gray-500">Subscribers</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <Video className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">
                    {parseInt(channelDetails.statistics.videoCount).toLocaleString()}
                  </div>
                  <div className="text-gray-500">Videos</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <Eye className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">
                    {parseInt(channelDetails.statistics.viewCount).toLocaleString()}
                  </div>
                  <div className="text-gray-500">Total Views</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <Calendar className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <div className="text-lg font-bold text-gray-900">
                    {format(new Date(channelDetails.publishedAt), 'MMMM yyyy')}
                  </div>
                  <div className="text-gray-500">Created</div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Playlists Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Playlists</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {playlists.map((playlist, index) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video relative">
                  <img
                    src={playlist.thumbnail}
                    alt={playlist.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <List className="h-12 w-12 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors mb-2">
                    {playlist.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {playlist.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {playlist.itemCount} {playlist.itemCount === 1 ? 'video' : 'videos'}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="inline-flex items-center"
                      onClick={() => window.open(`https://www.youtube.com/playlist?list=${playlist.id}`, '_blank')}
                    >
                      View Playlist
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Videos</h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index }}
                className="group"
              >
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                    {video.description}
                  </p>
                  <div className="mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="inline-flex items-center"
                      onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank')}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Watch on YouTube
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="py-16 text-center">
        <Button
          size="lg"
          className="inline-flex items-center bg-red-600 hover:bg-red-700 text-white"
          onClick={() => window.open('https://www.youtube.com/@DepolluteNow', '_blank')}
        >
          Visit Our YouTube Channel
          <ExternalLink className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}

export default YouTubePage;
