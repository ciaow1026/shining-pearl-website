"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Play, Video, RefreshCw, X } from "lucide-react";

function getYouTubeId(url: string): string | null {
  // Try standard watch URL
  let m = url.match(/(?:youtube\.com|youtu\.be).*[?&]v=([a-zA-Z0-9_-]{11})/);
  if (m) return m[1];
  // Try embed URL
  m = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (m) return m[1];
  // Try shorts URL
  m = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (m) return m[1];
  // Try bare youtu.be link
  m = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (m) return m[1];
  return null;
}

function getVideoThumb(url: string): string | null {
  const id = getYouTubeId(url);
  return id ? "https://img.youtube.com/vi/" + id + "/mqdefault.jpg" : null;
}

function getEmbedUrl(url: string): string | null {
  const yt = getYouTubeId(url);
  if (yt) return "https://www.youtube.com/embed/" + yt + "?autoplay=1&rel=0&hl=en";
  // Vimeo support
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return "https://player.vimeo.com/video/" + vimeo[1] + "?autoplay=1";
  // Direct video file
  if (url.match(/\.(mp4|webm|ogg)(\?|$)/i)) return url;
  return null;
}

export default function VideoSection() {
  const t = useTranslations("home");
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/videos").then((r) => r.ok && r.json()).then((data) => {
      if (Array.isArray(data)) setVideos(data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return null;
  if (videos.length === 0) return null;

  return (
    <>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">{t("video_title")}</h2>
            <p className="mt-3 text-gray-600">{t("video_subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((v: any) => {
              const thumb = getVideoThumb(v.url);
              return (
                <div key={v.id} className="group cursor-pointer" onClick={() => { setActiveVideo(v.url); setVideoError(null); }}>
                  <div className="relative rounded-xl overflow-hidden bg-gray-900 aspect-video">
                    {thumb ? (
                      <img src={thumb} alt={v.titleEn} className="w-full h-full object-cover opacity-90 group-hover:opacity-75 transition-opacity" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Video className="h-12 w-12 text-gray-500" />
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-700/90 text-white group-hover:bg-blue-700 transition-colors shadow-lg">
                        <Play className="h-6 w-6 ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <h3 className="mt-3 font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">{v.titleEn}</h3>
                  {v.description && <p className="text-sm text-gray-600 mt-1">{v.description}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setActiveVideo(null)}>
          <div className="relative w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActiveVideo(null)} className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors">
              <X className="h-6 w-6" />
            </button>
            {getEmbedUrl(activeVideo) ? (
              <iframe 
                src={getEmbedUrl(activeVideo)!} 
                className="w-full h-full rounded-xl" 
                allow="autoplay; fullscreen; encrypted-media" 
                allowFullScreen
                onError={() => setVideoError("Failed to load video")}
              />
            ) : (
              <div className="w-full h-full rounded-xl bg-gray-900 flex items-center justify-center text-white">
                <p className="text-center px-4">Video URL not supported for embedding.<br/>Try a different YouTube link format.</p>
              </div>
            )}
            {videoError && (
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <p className="text-sm text-red-400 bg-black/60 rounded-lg px-3 py-2 inline-block">{videoError}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}