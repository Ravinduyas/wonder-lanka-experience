import { Compass, MessageCircle, MapPin } from 'lucide-react';
import welcomePickup from '../assets/story/01-welcome-pickup.jpeg';
import roadsideCoconut from '../assets/story/02-roadside-king-coconut.jpeg';
import teaPlucking from '../assets/story/03-tea-plucking.jpeg';
import nineArchBridge from '../assets/story/04-nine-arch-bridge.jpeg';
import safariJeep from '../assets/story/05-safari-jeep-elephants.jpeg';
import elephantLake from '../assets/story/06-elephant-by-the-lake.jpeg';
import rockSummit from '../assets/story/07-rock-summit.jpeg';
import riverCoconuts from '../assets/story/08-river-coconuts.jpeg';
import stiltFishing from '../assets/story/09-stilt-fishing.jpeg';
import sunsetTerrace from '../assets/story/10-sunset-terrace.jpeg';

interface StoryPhoto {
  src: string;
  alt: string;
  caption: string;
  portrait?: boolean;
}

interface Chapter {
  kicker: string;
  title: string;
  text: string[];
  photos: StoryPhoto[];
  accent: string;
}

const chapters: Chapter[] = [
  {
    kicker: 'Day one · The welcome',
    title: 'Aayubowan — it starts with a smile',
    text: [
      'Every journey begins the same way: a handshake, a cold bottle of water and a car packed with your bags. Whether we meet you at the airport or at your hotel door, the same driver-guide stays with you the whole way.',
      'No strangers, no handovers. By the first tea stop you are no longer guests, you are friends on a road trip.',
    ],
    photos: [{ src: welcomePickup, alt: 'Guests and their Wonder Lanka guide taking a selfie beside the car at pickup', caption: 'Pickup day, bags in the boot', portrait: true }],
    accent: '#D95C1C',
  },
  {
    kicker: 'On the road',
    title: 'The stops nobody plans',
    text: [
      'The best moments are rarely on the itinerary. A roadside stall, a quick swing of the knife, and golden king coconuts cut open in the shade.',
      'We stop whenever the road tells us to, because a slow day in Sri Lanka is often the one you remember most.',
    ],
    photos: [{ src: roadsideCoconut, alt: 'Three travellers drinking and eating king coconuts at a roadside stop with their guide', caption: 'King coconut break by the roadside' }],
    accent: '#16B1BC',
  },
  {
    kicker: 'Hill country',
    title: 'Two leaves and a bud',
    text: [
      'Up in the misty hills, guests pull on a picker’s cap and try plucking tea the way it has been done here for generations: by hand, two leaves and a bud at a time.',
      'Then a short jungle walk to the Nine Arch Bridge, waiting under the arches for the blue train to roll across the valley.',
    ],
    photos: [
      { src: teaPlucking, alt: 'Smiling guests in tea picker caps holding fresh tea leaves on a plantation', caption: 'Learning to pluck tea', portrait: true },
      { src: nineArchBridge, alt: 'Guests with their guide in front of the Nine Arch Bridge in Ella', caption: 'Nine Arch Bridge, Ella' },
    ],
    accent: '#5BA370',
  },
  {
    kicker: 'Into the wild',
    title: 'Face to face with giants',
    text: [
      'Open-top jeeps, dusty tracks and wild elephants close enough to hear them pulling grass. We head out in the soft morning and late-afternoon light, when herds come down to the grasslands and the lake shores.',
      'Quiet engines, patient waiting and respectful distance: the animals set the pace, not us.',
    ],
    photos: [
      { src: safariJeep, alt: 'Guests leaning out of a safari jeep as wild elephants cross the track', caption: 'Elephants crossing the safari track' },
      { src: elephantLake, alt: 'A wild elephant grazing beside a lake seen from the safari jeep', caption: 'A lakeside grazer, up close' },
    ],
    accent: '#D95C1C',
  },
  {
    kicker: 'Rock & river',
    title: 'Views you earn',
    text: [
      'A barefoot scramble up a granite rock and suddenly the whole island seems to unfold below you: forest, villages and green hills rolling to the horizon.',
      'Afterwards, a cool river to rinse off the climb and, of course, another round of king coconuts.',
    ],
    photos: [
      { src: rockSummit, alt: 'Two guests and their guide sitting on a rock summit above green forested hills', caption: 'On top of the rock' },
      { src: riverCoconuts, alt: 'Smiling guide holding two king coconuts beside a forest river', caption: 'River break, coconuts ready', portrait: true },
    ],
    accent: '#16B1BC',
  },
  {
    kicker: 'The south coast',
    title: 'Balancing above the surf',
    text: [
      'On the southern shore, fishermen still perch on wooden stilts above the waves, a tradition you will not find anywhere else in the world.',
      'Our guests climb up, take the rod and quickly learn how hard it is to stay still while the surf rushes beneath your feet.',
    ],
    photos: [{ src: stiltFishing, alt: 'A guest sitting on a fishing stilt in the surf while her partner watches from the beach', caption: 'Stilt fishing on the south coast', portrait: true }],
    accent: '#5BA370',
  },
];

function Polaroid({ photo, tilt }: { photo: StoryPhoto; tilt: string }) {
  return (
    <figure className={`group bg-white p-2.5 pb-3 rounded-2xl shadow-xl ring-1 ring-black/5 transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] ${tilt}`}>
      <div className={`overflow-hidden rounded-xl bg-stone-100 ${photo.portrait ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <figcaption className="pt-2.5 text-center font-serif text-sm font-bold text-stone-700">{photo.caption}</figcaption>
    </figure>
  );
}

interface StorySectionProps {
  onPlanTrip: () => void;
  onContact: () => void;
}

export default function StorySection({ onPlanTrip, onContact }: StorySectionProps) {
  return (
    <section id="our-story" className="bg-neutral-900 pt-32 pb-24 overflow-hidden">
      {/* Opening */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div data-reveal className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 border border-amber-500/20 bg-amber-500/5 text-amber-400 text-xs font-mono uppercase tracking-widest font-semibold px-3.5 py-1.5 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              Our Story · Told by our guests’ cameras
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight leading-[1.05] text-neutral-50">
              Every mile is <span className="text-[#D95C1C]">a</span> <span className="text-[#16B1BC]">memory</span>
              <span className="text-[#5BA370]">.</span>
            </h1>
            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed">
              These are not stock photos. They are real moments from real journeys with Wonder Lanka Experience: snapped
              from jeep windows, on tea slopes and above the surf by the travellers who lived them.
            </p>
            <p className="text-neutral-400 leading-relaxed">
              Follow one trip around the island, from the first handshake to the last sunset.
            </p>
          </div>

          {/* Fanned photo collage */}
          <div data-reveal className="lg:col-span-6 relative h-[360px] sm:h-[440px]">
            <div className="absolute left-0 top-6 w-[52%] -rotate-6 z-10">
              <Polaroid photo={chapters[2].photos[1]} tilt="" />
            </div>
            <div className="absolute right-0 top-0 w-[46%] rotate-6 z-20">
              <Polaroid photo={chapters[3].photos[0]} tilt="" />
            </div>
            <div className="absolute left-[24%] bottom-0 w-[46%] rotate-2 z-30">
              <Polaroid photo={chapters[4].photos[0]} tilt="" />
            </div>
          </div>
        </div>
      </div>

      {/* Chapters along a dotted route */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 sm:mt-32">
        <div aria-hidden="true" className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 border-l-2 border-dashed border-neutral-700" />

        <ol className="space-y-24 sm:space-y-32">
          {chapters.map((chapter, idx) => {
            const flip = idx % 2 === 1;
            return (
              <li key={chapter.title} className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
                {/* Route marker */}
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border-4 border-neutral-900 text-white font-mono text-sm font-bold items-center justify-center shadow-lg z-10"
                  style={{ backgroundColor: chapter.accent }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div data-reveal className={`space-y-4 ${flip ? 'lg:order-2 lg:pl-6' : 'lg:pr-6'}`}>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] font-bold" style={{ color: chapter.accent }}>
                    <span className="lg:hidden">Chapter {idx + 1} · </span>
                    {chapter.kicker}
                  </p>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif tracking-tight text-neutral-50">
                    {chapter.title}
                  </h2>
                  {chapter.text.map((para) => (
                    <p key={para.slice(0, 24)} className="text-neutral-300 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                <div data-reveal className={`${flip ? 'lg:order-1' : ''}`}>
                  {chapter.photos.length === 1 ? (
                    <div className={`mx-auto ${chapter.photos[0].portrait ? 'max-w-sm' : 'max-w-lg'}`}>
                      <Polaroid photo={chapter.photos[0]} tilt={flip ? '-rotate-2' : 'rotate-2'} />
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 sm:gap-6 items-center">
                      <Polaroid photo={chapter.photos[0]} tilt="-rotate-3" />
                      <Polaroid photo={chapter.photos[1]} tilt="rotate-3 translate-y-6" />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Finale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-28 sm:mt-36">
        <div data-reveal className="theme-dark relative overflow-hidden rounded-[32px] shadow-2xl min-h-[460px] flex items-end">
          <img
            src={sunsetTerrace}
            alt="A guest and her guide on a hilltop hotel terrace at golden hour"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl space-y-5">
            <p className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-amber-300 flex items-center gap-2">
              <MapPin className="w-4 h-4" /> The last chapter · Golden hour
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif tracking-tight text-white leading-tight">
              Now, let’s write yours.
            </h2>
            <p className="text-neutral-200 leading-relaxed">
              A hilltop terrace, a menu in hand and the sun sinking over the forest: that is how our favourite days end.
              Tell us what you dream of seeing and we will shape the route around you.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={onPlanTrip}
                className="px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                Plan my journey
              </button>
              <a
                href="https://wa.me/94771958093?text=Hello%20Wonder%20Lanka%20Experience!%20I%20saw%20your%20story%20page%20and%20would%20like%20to%20plan%20a%20trip."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-white font-bold text-sm shadow-lg flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <button
                onClick={onContact}
                className="px-6 py-3 rounded-full border border-white/40 text-white hover:bg-white/10 font-semibold text-sm cursor-pointer"
              >
                Send an inquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
