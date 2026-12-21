import { useEffect, useState } from "react";
import { Download, Share2, Maximize2, X, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { GALLERY_ITEMS } from "../data/galleryData";
import {
  isGalleryImageCached,
  markGalleryImageCached,
  warmGalleryCache,
} from "../lib/galleryCache";

const SITE_ORIGIN = "https://campusridesrmap.vercel.app";

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    return warmGalleryCache(GALLERY_ITEMS);
  }, []);

  const activeLightboxItem =
    lightboxIndex !== null && GALLERY_ITEMS[lightboxIndex]
      ? GALLERY_ITEMS[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight" && GALLERY_ITEMS.length > 1) {
        setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      } else if (e.key === "ArrowLeft" && GALLERY_ITEMS.length > 1) {
        setLightboxIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  async function handleShare(item) {
    const shareUrl = `${SITE_ORIGIN}${item.src}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${item.title} — CampusRide`,
          text: item.caption,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy if share sheet dismissed
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2200);
    } catch {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div className="gallery-page">
      <header className="gallery-header">
        <div>
          <h1>CampusRide — Media &amp; Gallery</h1>
          <p className="gallery-subtitle">
            Explore our posters, campaigns and community moments.
          </p>
          <p className="gallery-tagline">Ride Together, Go Further.</p>
        </div>
      </header>

      <section className="gallery-grid" aria-label="CampusRide Media Gallery">
        {GALLERY_ITEMS.map((item, idx) => (
          <figure key={item.id} className="gallery-card">
            <div
              className="gallery-media-frame"
              onClick={() => setLightboxIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
              aria-label={`Preview ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading={idx < 2 || isGalleryImageCached(item.src) ? "eager" : "lazy"}
                decoding="async"
                onLoad={() => markGalleryImageCached(item.src)}
                className="gallery-media-asset"
              />
              <span className="gallery-preview-hint" aria-hidden="true">
                <Maximize2 size={14} />
                <span>Preview</span>
              </span>
            </div>

            <figcaption className="gallery-card-body">
              <h2 className="gallery-card-title">{item.title}</h2>
              <p className="gallery-card-caption">{item.caption}</p>

              <div className="gallery-card-actions">
                <a
                  href={item.src}
                  download={item.filename}
                  className="button button-outline button-small"
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="button button-outline button-small"
                  onClick={() => handleShare(item)}
                >
                  {copiedId === item.id ? <Check size={14} /> : <Share2 size={14} />}
                  <span>{copiedId === item.id ? "Link Copied" : "Share"}</span>
                </button>
              </div>
            </figcaption>
          </figure>
        ))}
      </section>

      {/* Full-Screen Lightbox */}
      {activeLightboxItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close preview"
          >
            <X size={20} />
          </button>

          {GALLERY_ITEMS.length > 1 && (
            <button
              type="button"
              className="gallery-lightbox-nav prev"
              onClick={() =>
                setLightboxIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
              }
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <div className="gallery-lightbox-content">
            <img
              src={activeLightboxItem.src}
              alt={activeLightboxItem.alt}
              width={activeLightboxItem.width}
              height={activeLightboxItem.height}
              className="gallery-lightbox-img"
            />
            <div className="gallery-lightbox-meta">
              <div>
                <strong>{activeLightboxItem.title}</strong>
                <p>{activeLightboxItem.caption}</p>
              </div>
              <div className="gallery-lightbox-actions">
                <a
                  href={activeLightboxItem.src}
                  download={activeLightboxItem.filename}
                  className="button button-primary button-small"
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="button button-outline button-small"
                  onClick={() => handleShare(activeLightboxItem)}
                >
                  {copiedId === activeLightboxItem.id ? <Check size={14} /> : <Share2 size={14} />}
                  <span>{copiedId === activeLightboxItem.id ? "Copied" : "Share"}</span>
                </button>
              </div>
            </div>
          </div>

          {GALLERY_ITEMS.length > 1 && (
            <button
              type="button"
              className="gallery-lightbox-nav next"
              onClick={() => setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)}
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
