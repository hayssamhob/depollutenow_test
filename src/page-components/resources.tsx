'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { LibraryCard } from "@/components/education/library-card";
import { WebinarCard } from "@/components/education/webinar-card";
import { Button } from "@/components/ui/button";
import { Book, Video, FileImage, Calendar } from "lucide-react";
import { toast } from "sonner";

const LIBRARY_ITEMS = [
  {
    id: "1",
    title: "Understanding Plastic Pollution",
    description:
      "A comprehensive guide to plastic pollution and its effects on our environment.",
    type: "article",
    duration: 15,
    thumbnail:
      "https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&q=80&w=1800",
    url: "https://example.com/article1",
  },
  {
    id: "2",
    title: "Ocean Cleanup Technologies",
    description:
      "Explore innovative technologies being used to clean our oceans.",
    type: "video",
    duration: 20,
    thumbnail:
      "https://images.unsplash.com/photo-1484291470158-b8f8d608850d?auto=format&fit=crop&q=80&w=1800",
    url: "https://example.com/video1",
  },
  {
    id: "3",
    title: "Impact of Microplastics",
    description:
      "Visual guide to understanding the scale of microplastic pollution.",
    type: "infographic",
    duration: 5,
    thumbnail:
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&q=80&w=1800",
    url: "https://example.com/infographic1",
  },
];

const UPCOMING_WEBINARS = [
  {
    id: "1",
    title: "Future of Sustainable Packaging",
    description:
      "Join industry experts as they discuss innovative solutions for sustainable packaging.",
    date: new Date("2024-03-15T18:00:00"),
    duration: 60,
    speaker: {
      name: "Dr. Emma Roberts",
      title: "Sustainability Expert",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    },
    attendees: 156,
    registrationUrl: "https://example.com/webinar1",
  },
  {
    id: "2",
    title: "Community-Led Environmental Initiatives",
    description:
      "Learn how to start and manage successful environmental projects in your community.",
    date: new Date("2024-03-20T17:00:00"),
    duration: 45,
    speaker: {
      name: "Marcus Chen",
      title: "Community Organizer",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    },
    attendees: 89,
    registrationUrl: "https://example.com/webinar2",
  },
];

export function ResourcesPage() {
  const [activeTab, setActiveTab] = useState<"library" | "webinars">("library");
  const [resourceType, setResourceType] = useState<
    "all" | "article" | "video" | "infographic"
  >("all");

  const filteredResources =
    resourceType === "all"
      ? LIBRARY_ITEMS
      : LIBRARY_ITEMS.filter((item) => item.type === resourceType);

  const handleWebinarRegistration = (webinarId: string) => {
    toast.success("Registration successful! Check your email for details.");
  };

  interface LibraryItem {
    id: string;
    title: string;
    description: string;
    type: "article" | "video" | "infographic";
    duration?: number;
    thumbnail?: string;
    url: string;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900">
          Educational Resources
        </h1>
        <p className="mt-2 text-gray-600">
          Expand your knowledge about environmental conservation and sustainable
          practices
        </p>
      </motion.div>

      <div className="flex space-x-4 mb-8">
        <Button
          variant={activeTab === "library" ? "primary" : "outline"}
          onClick={() => setActiveTab("library")}
        >
          <Book className="h-5 w-5 mr-2" />
          Resource Library
        </Button>
        <Button
          variant={activeTab === "webinars" ? "primary" : "outline"}
          onClick={() => setActiveTab("webinars")}
        >
          <Calendar className="h-5 w-5 mr-2" />
          Webinars
        </Button>
      </div>

      {activeTab === "library" && (
        <div className="mb-8 flex flex-wrap gap-2">
          <Button
            variant={resourceType === "all" ? "primary" : "outline"}
            onClick={() => setResourceType("all")}
          >
            All Resources
          </Button>
          <Button
            variant={resourceType === "article" ? "primary" : "outline"}
            onClick={() => setResourceType("article")}
          >
            <Book className="h-4 w-4 mr-2" />
            Articles
          </Button>
          <Button
            variant={resourceType === "video" ? "primary" : "outline"}
            onClick={() => setResourceType("video")}
          >
            <Video className="h-4 w-4 mr-2" />
            Videos
          </Button>
          <Button
            variant={resourceType === "infographic" ? "primary" : "outline"}
            onClick={() => setResourceType("infographic")}
          >
            <FileImage className="h-4 w-4 mr-2" />
            Infographics
          </Button>
        </div>
      )}

      {activeTab === "library" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((item: any) => (
            <LibraryCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {UPCOMING_WEBINARS.map((webinar) => (
            <WebinarCard
              key={webinar.id}
              webinar={webinar}
              onRegister={handleWebinarRegistration}
            />
          ))}
        </div>
      )}
    </div>
  );
}
