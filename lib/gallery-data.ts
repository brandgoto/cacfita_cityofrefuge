export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  orientation: "portrait" | "landscape";
};

/** Featured photos used across the site and on the gallery page. */
export const featuredPhotos = {
  worshipLeader: "/worship-leader.jpg",
  churchFamily: "/church-family.jpg",
  communityGathering: "/community-gathering.jpg",
  pastorSpeaking: "/pastor-speaking.jpg",
  musicians: "/musicians.jpg",
} as const;

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/gallery/fullsizerender.jpg",
    alt: "A woman leading prayer during a City of Refuge gathering",
    caption: "Prayer and praise",
    orientation: "portrait",
  },
  {
    src: "/gallery/fullsizerender-2.jpg",
    alt: "Church leaders standing in prayer at the inauguration service",
    caption: "Standing in faith",
    orientation: "portrait",
  },
  {
    src: "/gallery/fullsizerender-3.jpg",
    alt: "Worship and leadership at a City of Refuge gathering",
    caption: "Worship together",
    orientation: "portrait",
  },
  {
    src: "/gallery/fullsizerender-4.jpg",
    alt: "A moment of prayer during the City of Refuge inauguration",
    caption: "A holy moment",
    orientation: "portrait",
  },
  {
    src: "/gallery/fullsizerender-5.jpg",
    alt: "A guest smiling at the City of Refuge inauguration service",
    caption: "Joy in the room",
    orientation: "portrait",
  },
  {
    src: "/gallery/fullsizerender-6.jpg",
    alt: "Community members gathered for City of Refuge",
    caption: "Gathered as family",
    orientation: "portrait",
  },
  {
    src: "/gallery/fullsizerender-7.jpg",
    alt: "People attending the City of Refuge inauguration service",
    caption: "Inauguration day",
    orientation: "portrait",
  },
  {
    src: "/gallery/fullsizerender-8.jpg",
    alt: "Two people studying and listening at a City of Refuge gathering",
    caption: "Listening together",
    orientation: "portrait",
  },
  {
    src: "/gallery/fullsizerender-9.jpg",
    alt: "Guests seated during a City of Refuge gathering",
    caption: "Room to belong",
    orientation: "portrait",
  },
  {
    src: "/gallery/fullsizerender-10.jpg",
    alt: "A moment from the City of Refuge inauguration gathering",
    caption: "Beginning well",
    orientation: "portrait",
  },
  {
    src: "/gallery/img-1769.jpg",
    alt: "A father and child with an open Bible at the inauguration service",
    caption: "Faith for every generation",
    orientation: "landscape",
  },
  {
    src: "/gallery/img-1770.jpg",
    alt: "A guest at the City of Refuge inauguration service",
    caption: "Dressed for the day",
    orientation: "landscape",
  },
  {
    src: "/gallery/img-1772.jpg",
    alt: "Two people in conversation at a City of Refuge gathering",
    caption: "Conversation and connection",
    orientation: "landscape",
  },
  {
    src: "/gallery/img-1773.jpg",
    alt: "Leaders and guests at the City of Refuge inauguration",
    caption: "Leaders among us",
    orientation: "landscape",
  },
  {
    src: "/gallery/img-1774.jpg",
    alt: "Clergy seated together at the City of Refuge inauguration service",
    caption: "Pastors and covering",
    orientation: "landscape",
  },
  {
    src: "/gallery/img-1777.jpg",
    alt: "A musician at the keyboard preparing for worship",
    caption: "Ready for worship",
    orientation: "landscape",
  },
  {
    src: "/gallery/img-1778.jpg",
    alt: "Music ministry preparing for a City of Refuge gathering",
    caption: "Sound and song",
    orientation: "landscape",
  },
  {
    src: "/musicians.jpg",
    alt: "Drummer and keyboardist rehearsing for worship",
    caption: "Worship team",
    orientation: "portrait",
  },
  {
    src: "/pastor-speaking.jpg",
    alt: "A pastor speaking the Word at City of Refuge",
    caption: "The Word preached",
    orientation: "landscape",
  },
  {
    src: "/worship-leader.jpg",
    alt: "Worship leader singing during a City of Refuge gathering",
    caption: "Lifted in worship",
    orientation: "portrait",
  },
  {
    src: "/church-family.jpg",
    alt: "Members of the City of Refuge church family together",
    caption: "Church family",
    orientation: "landscape",
  },
  {
    src: "/community-gathering.jpg",
    alt: "People attending a City of Refuge community gathering",
    caption: "Community gathering",
    orientation: "landscape",
  },
];

/** A curated strip for homepage / events teasers. */
export const galleryHighlights = galleryPhotos.filter((photo) =>
  [
    "/gallery/fullsizerender.jpg",
    "/gallery/img-1769.jpg",
    "/musicians.jpg",
    "/gallery/fullsizerender-5.jpg",
    "/pastor-speaking.jpg",
    "/gallery/img-1770.jpg",
  ].includes(photo.src),
);
