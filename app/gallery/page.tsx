import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, PageHero, SiteFrame } from "@/components/site-shell";
import { galleryPhotos, specialSundayPhotos, type GalleryPhoto } from "@/lib/gallery-data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Moments from CAC FITA London City of Refuge — worship, prayer, community and the beginning of our church family in London, Ontario.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | CAC FITA London City of Refuge",
    description: "See moments from our gatherings, worship and church community in London.",
    url: "/gallery",
    images: [{ url: specialSundayPhotos[0].src, alt: specialSundayPhotos[0].alt }],
  },
};

function PhotoGrid({ photos }: { photos: GalleryPhoto[] }) {
  return (
    <div className="photo-masonry">
      {photos.map((photo) => (
        <figure key={photo.src} className={`photo-tile photo-${photo.orientation}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 680px) 100vw, (max-width: 980px) 50vw, 33vw"
          />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function GalleryPage() {
  return (
    <SiteFrame>
      <main>
        <PageHero
          eyebrow="Moments together"
          title={
            <>
              Life as
              <br />
              <em>City of Refuge.</em>
            </>
          }
          copy="From inauguration day to worship, prayer and fellowship — these moments capture the people and presence shaping our church family in London."
          image="/gallery/fullsizerender.jpg"
        >
          <ButtonLink href="/visit">Plan your visit</ButtonLink>
          <ButtonLink href="/connect" tone="white">
            Connect with us
          </ButtonLink>
        </PageHero>

        <section className="section gallery-page" id="special-sunday">
          <div className="container">
            <div className="event-feature-head">
              <div>
                <p className="event-label"><time dateTime="2026-12-13">December 13, 2026</time></p>
                <h2>A Special Sunday<br /><em>in His Presence.</em></h2>
              </div>
              <p>From prayer and music to coffee and quiet moments between generations, here’s a look back at our Special Sunday service.</p>
            </div>
            <PhotoGrid photos={specialSundayPhotos} />
          </div>
        </section>

        <section className="section" id="earlier-gatherings">
          <div className="container">
            <div className="event-feature-head">
              <div>
                <p className="event-label">Earlier gatherings</p>
                <h2>
                  Faith, people
                  <br />
                  <em>and presence.</em>
                </h2>
              </div>
              <p>A living record of how God is gathering a people in London — one Sunday, one song and one relationship at a time.</p>
            </div>

            <PhotoGrid photos={galleryPhotos} />
          </div>
        </section>

        <section className="visit-cta">
          <div className="container">
            <span>Be part of the next chapter</span>
            <h2>Come see for yourself.</h2>
            <div className="button-row">
              <ButtonLink href="/visit">Plan your visit</ButtonLink>
              <ButtonLink href="/events" tone="white">
                Upcoming gatherings
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
