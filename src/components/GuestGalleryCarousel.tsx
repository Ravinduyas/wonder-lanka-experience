import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, MapPin, Sparkles, X, MessageSquare, Heart } from 'lucide-react';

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

// Real photos from real Wonder Lanka trips. Guests are not named and no quotes are put in their mouths.
const guestPhotos = [
  {
    image: nineArchBridge,
    title: 'Under the Nine Arches',
    location: 'Nine Arch Bridge, Ella',
    story: 'A jungle path down to the foot of the Nine Arch Bridge, the classic hill-country stop, with time to wait for the blue train to roll across.',
    activity: 'Hill Country & Scenic Rail',
  },
  {
    image: safariJeep,
    title: 'Elephants on the Track',
    location: 'National park safari',
    story: 'An open jeep, a dusty track and a herd of wild elephants crossing right beside the vehicle. Everyone leaned out for the shot.',
    activity: 'Wildlife Safari',
  },
  {
    image: teaPlucking,
    title: 'Two Leaves and a Bud',
    location: 'Tea plantation, hill country',
    story: 'Picker caps on and fresh tea leaves in hand: our guests tried plucking tea the traditional way on a hill-country estate.',
    activity: 'Tea Estate Experience',
  },
  {
    image: stiltFishing,
    title: 'Balancing Above the Surf',
    location: 'South coast',
    story: 'Climbing onto a fisherman’s stilt with the surf rushing underneath. Harder than it looks, and a lot of laughs from the beach.',
    activity: 'Coastal Culture',
  },
  {
    image: rockSummit,
    title: 'On Top of the Rock',
    location: 'Rock summit, inland hills',
    story: 'A barefoot scramble to the top of a granite rock and a view of green hills rolling all the way to the horizon.',
    activity: 'Hiking & Viewpoints',
  },
  {
    image: roadsideCoconut,
    title: 'King Coconut Stop',
    location: 'On the road',
    story: 'An unplanned roadside break for golden king coconuts, drunk straight from the shell and then scooped clean.',
    activity: 'Private Chauffeured Tour',
  },
  {
    image: elephantLake,
    title: 'Lakeside Giant',
    location: 'National park safari',
    story: 'A wild elephant grazing on the lakeshore grassland, close enough to hear it pulling up the grass.',
    activity: 'Wildlife Safari',
  },
  {
    image: welcomePickup,
    title: 'Day One Smiles',
    location: 'Pickup',
    story: 'Bags in the car and the first selfie of the trip. From here the same driver-guide stays with the group all the way.',
    activity: 'Private Chauffeured Tour',
  },
  {
    image: riverCoconuts,
    title: 'River Break',
    location: 'Forest river',
    story: 'A cool dip in a forest river after the climb, with king coconuts ready on the bank.',
    activity: 'Nature & Hiking',
  },
  {
    image: sunsetTerrace,
    title: 'Golden Hour Terrace',
    location: 'Hilltop hotel',
    story: 'The end of a long day: a hilltop terrace, the menu in hand and the sun going down over the forest.',
    activity: 'Handpicked Stays',
  },
];

export default function GuestGalleryCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const [selectedGuest, setSelectedGuest] = useState<typeof guestPhotos[0] | null>(null);

  // Carousel controls
  const handleNext = () => {
    setStartIndex((prev) => (prev + 1 >= guestPhotos.length - 4 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? guestPhotos.length - 5 : prev - 1));
  };

  return (
    <section id="guest-gallery-section" className="py-24 bg-neutral-950 border-t border-neutral-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Gallery Header */}
        <div data-reveal className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[10px] bg-amber-500/10 text-amber-400 font-mono uppercase tracking-widest px-2.5 py-1 rounded font-bold border border-amber-500/20">
            📸 Co-created Memories
          </span>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-serif text-neutral-50 tracking-tight">
            Wonder Lanka Guest Gallery
          </h3>
          <p className="text-neutral-400 text-xs sm:text-sm">
            Real moments from real trips with Wonder Lanka, shared by our travellers. Tap a photo to see the story behind it.
          </p>
        </div>

        {/* Carousel Frame - Styled closely like user request screenshot */}
        <div className="relative border border-neutral-800 bg-neutral-900/30 p-6 rounded-[28px] overflow-hidden shadow-2xl">
          
          {/* Slider Row */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 overflow-hidden">
            {guestPhotos.slice(startIndex, startIndex + 5).map((item, idx) => (
              <motion.div
                key={item.title + '-' + idx}
                layoutId={`gallery-card-${item.title}`}
                onClick={() => setSelectedGuest(item)}
                className="group cursor-pointer bg-white p-3 rounded-2xl shadow-xl transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 flex flex-col items-center"
              >
                {/* 1:1 Aspect ratio square container like the butterfly squares */}
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-stone-100 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  
                </div>

                {/* Micro info bar under white frame */}
                <div className="w-full pt-3 text-center">
                  <p className="text-[11px] font-serif font-extrabold text-stone-900 tracking-tight block truncate">
                    {item.title}
                  </p>
                  <p className="text-[9px] font-mono text-[#8A6A3B] uppercase tracking-wider block truncate">
                    {item.location}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* If we have fewer than 5 items due to slice (safety placeholder) */}
            {guestPhotos.slice(startIndex, startIndex + 5).length < 5 && 
              Array.from({ length: 5 - guestPhotos.slice(startIndex, startIndex + 5).length }).map((_, i) => (
                <div key={i} className="hidden md:block bg-neutral-900/40 border border-neutral-850 p-4 rounded-2xl h-full opacity-30 aspect-square" />
              ))
            }
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-6">
            <span className="text-[10px] font-mono text-neutral-500">
              Showing {startIndex + 1} - {Math.min(startIndex + 5, guestPhotos.length)} of {guestPhotos.length} stories
            </span>
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="p-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-neutral-50 rounded-full border border-neutral-800 transition-colors cursor-pointer"
                title="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-neutral-50 rounded-full border border-neutral-800 transition-colors cursor-pointer"
                title="Next Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Separately Selected Detailed Information popup */}
        <AnimatePresence>
          {selectedGuest && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-neutral-900 border border-neutral-800 rounded-[32px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden"
              >
                {/* Decorative spotlight radial glow */}
                <div className="absolute -top-40 -left-40 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-[#16B1BC]/10 rounded-full blur-3xl pointer-events-none" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedGuest(null)}
                  className="absolute top-4 right-4 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-neutral-50 p-2 rounded-full border border-neutral-750 transition-colors cursor-pointer z-10"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 relative">
                  {/* Photo Frame Section */}
                  <div className="sm:col-span-5 space-y-3">
                    <div className="aspect-square bg-white p-2.5 rounded-2xl shadow-xl rotate-[-2deg] transition-transform hover:rotate-0 duration-300">
                      <div className="w-full h-full rounded-lg overflow-hidden bg-stone-100">
                        <img
                          src={selectedGuest.image}
                          alt={selectedGuest.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    
                  </div>

                  {/* Info Diary Text */}
                  <div className="sm:col-span-7 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold">Real Wonder Lanka trip</p>

                      <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-neutral-50 tracking-tight leading-none">
                        {selectedGuest.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-neutral-450 text-neutral-400 font-sans">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#16B1BC]" />
                          {selectedGuest.location}
                        </span>
                      </div>

                      {/* Experience Pillar Block */}
                      <div className="text-[11px] bg-neutral-950/60 p-2.5 rounded-xl border border-neutral-850 inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#16B1BC]" />
                        <span className="text-neutral-400 font-mono uppercase tracking-wider">Itinerary:</span>
                        <span className="text-neutral-200 font-bold">{selectedGuest.activity}</span>
                      </div>
                    </div>

                    {/* Story Paragraph */}
                    <div className="relative pt-4 border-t border-neutral-800">
                      <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed relative z-10">
                        {selectedGuest.story}
                      </p>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        onClick={() => setSelectedGuest(null)}
                        className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-[#16B1BC] text-white font-serif font-bold text-xs rounded-xl shadow-md transition-all hover:scale-[1.03] cursor-pointer"
                      >
                        Keep Exploring
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
