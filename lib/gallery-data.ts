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

const earlierPhotos: GalleryPhoto[] = [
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
    alt: "Drummer and keyboardist rehearsing for worship",
    caption: "Worship team",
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
    alt: "Three members of the City of Refuge church family standing together",
    caption: "Church family",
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
    alt: "Two people seated together at a City of Refuge gathering",
    caption: "Community gathering",
    orientation: "landscape",
  },
  {
    src: "/gallery/img-1773.jpg",
    alt: "A pastor speaking into a microphone at City of Refuge",
    caption: "The Word preached",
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
];

const recentPhotoCaptions = [
  ["sunday-2357","People seated together during the Sunday service","Together on Sunday"],
  ["prayer-and-keys","A minister leads prayer beside a keyboard player","Prayer and worship"],
  ["quiet-embrace","An adult holds a sleeping child during the gathering","A quiet moment"],
  ["keyboard-in-worship","A keyboard player beneath the Let Us Pray display","Music in worship"],
  ["coffee-and-fellowship","An attendee takes a sip from a festive coffee cup","Coffee and fellowship"],
  ["sunday-2331","Attendees standing among rows of chairs","Standing together"],
  ["sunday-2333","An attendee in a gold sweater stands behind a seated family","Faith across generations"],
  ["sunday-2334","An attendee in a cream shirt stands near the windows","Sunday worship"],
  ["sunday-2335","An attendee stands by the window with folded arms","A moment of reflection"],
  ["sunday-2346","A child stands in the aisle holding a small bag","Little steps"],
  ["sunday-2349","A speaker and keyboard player at the front of the gathering room","Sunday announcements"],
  ["sunday-2351","A speaker seated at a table in a red checked jacket","At the table"],
  ["sunday-2354","Attendees seated by the windows during the service","Listening together"],
  ["sunday-2355","An attendee in a gold sweater seated beside a row of chairs","Faces of Sunday"],
  ["sunday-2356","Attendees seated together, including an adult holding a child","Worship across generations"],
  ["family-in-the-pew","An adult holds a child while others sit nearby","Together as family"],
  ["prayer-at-the-lectern","A speaker holds a microphone in front of the Let Us Pray display","Let us pray"],
  ["gathered-listeners","Two attendees seated in a row of chairs","Gathered to listen"],
  ["listening-in-gold","An attendee in a gold sweater listening during the service","A moment to listen"],
  ["listening-in-the-pew","An attendee in a white shirt listens with others seated behind her","Taking it in"],
  ["special-sunday-message","A speaker with a microphone at City of Refuge","Sharing the Word"],
] as const;

const recentPhotos: GalleryPhoto[] = recentPhotoCaptions.map(
  ([file, alt, caption]) => ({
    src: `/gallery/dec13-${file}.webp`,
    alt,
    caption,
    orientation: "portrait",
  }),
);

const christmasPhotoCaptions = [
  ["sermon", "Pastor at the lectern with the When Heaven Came Down to Earth theme displayed behind him", "When Heaven Came Down to Earth"],
  ["opening-carol", "Two singers leading The First Noel at the Christmas carol service", "The First Noel"],
  ["family", "An adult carrying a baby among the congregation", "Every generation"],
  ["congregational-worship", "Congregation standing as two singers lead worship", "Worship together"],
  ["keyboard", "Keyboardist accompanying the Christmas carols", "Music in ministry"],
  ["introduction", "Minister at the lectern introducing the Christmas carol service", "Christmas at City of Refuge"],
  ["congregation", "People standing together during the Christmas service", "Gathered in faith"],
  ["prayer", "A speaker holding a microphone beneath the Let Us Pray display", "Let us pray"],
  ["scripture", "A reader at the lectern with scripture from Isaiah displayed behind him", "The Word of God"],
  ["little-one", "A child being held by an adult as the carol service continues", "A place for all ages"],
  ["welcome", "A speaker welcoming the congregation with a minister standing nearby", "Welcoming the church family"],
  ["praise", "Two worship leaders singing in front of the welcome display", "Praise and worship"],
  ["praying-together", "Adults and children standing together in the worship room", "Standing together"],
  ["prayer-leader", "A speaker leading prayer before the congregation", "Leading in prayer"],
  ["fellowship", "A minister greeting members of the congregation", "Church family"],
  ["carol-and-keys", "A singer leading The First Noel with a keyboard visible in the foreground", "Carols and music"],
  ["worship-musician", "Congregation standing with a musician visible at the front", "Serving through music"],
  ["listening", "An attendee standing near the doors during the service", "A moment of reflection"],
] as const;

export const christmasPhotos: GalleryPhoto[] = christmasPhotoCaptions.map(
  ([file, alt, caption]) => ({
    src: `/gallery/dec20-${file}.webp`,
    alt,
    caption,
    orientation: "portrait",
  }),
);

export const galleryPhotos = [...recentPhotos, ...earlierPhotos];
