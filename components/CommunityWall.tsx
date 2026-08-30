"use client";

import { useState } from "react";
import { Heart, Send } from "lucide-react";

type Story = {
  name: string;
  location: string;
  memory: string;
  likes: number;
  liked: boolean;
};

const seedStories: Story[] = [
  {
    name: "Adaeze O.",
    location: "Enugu",
    memory:
      "Every Saturday morning my mum would buy two packets of Okin Coaster from the market. The sound of that wrapper opening is my happiest childhood memory.",
    likes: 84,
    liked: false,
  },
  {
    name: "Emeka J.",
    location: "Lagos",
    memory:
      "Okin biscuits and Fanta at my uncle's house in Apapa — that was the definition of a good holiday. Welcome back, legend!",
    likes: 61,
    liked: false,
  },
  {
    name: "Fatima A.",
    location: "Kano",
    memory:
      "We used to share one packet among five siblings and argue over who got the last biscuit. Those arguments made us who we are today. 😂",
    likes: 112,
    liked: false,
  },
  {
    name: "Chidi B.",
    location: "Port Harcourt",
    memory:
      "My school tuck shop always ran out of Okin before break time ended. You had to be fast or go biscuit-less — hard lessons in speed and strategy.",
    likes: 47,
    liked: false,
  },
];

export default function CommunityWall() {
  const [stories, setStories] = useState<Story[]>(seedStories);
  const [newName, setNewName] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newMemory, setNewMemory] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleLike(idx: number) {
    setStories((prev) =>
      prev.map((s, i) =>
        i === idx
          ? { ...s, likes: s.liked ? s.likes - 1 : s.likes + 1, liked: !s.liked }
          : s
      )
    );
  }

  function addStory(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim() || !newMemory.trim()) return;
    setStories((prev) => [
      { name: newName.trim(), location: newLocation.trim() || "Nigeria", memory: newMemory.trim(), likes: 0, liked: false },
      ...prev,
    ]);
    setNewName("");
    setNewLocation("");
    setNewMemory("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <section id="community" className="bg-[#1d3c6a] py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#f59e0b] font-semibold text-sm uppercase tracking-widest">
            Community Wall
          </span>
          <h2 className="mt-2 text-4xl font-extrabold text-white">
            Your Okin Memories
          </h2>
          <p className="mt-4 text-[#7baed4] max-w-xl mx-auto">
            Generations of Nigerians share one taste. Tell us your story.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Story cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {stories.map((s, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 flex flex-col justify-between"
              >
                <p className="text-white text-sm leading-relaxed italic mb-4">
                  &ldquo;{s.memory}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#f59e0b] font-semibold text-sm">
                      {s.name}
                    </p>
                    <p className="text-[#7baed4] text-xs">{s.location}</p>
                  </div>
                  <button
                    onClick={() => toggleLike(idx)}
                    className="flex items-center gap-1.5 text-xs font-semibold transition-colors"
                    style={{ color: s.liked ? "#f59e0b" : "#7baed4" }}
                    aria-label="Like this story"
                  >
                    <Heart
                      size={16}
                      fill={s.liked ? "#f59e0b" : "none"}
                      stroke={s.liked ? "#f59e0b" : "#7baed4"}
                    />
                    {s.likes}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Share form */}
          <div className="bg-white rounded-2xl p-6 h-fit">
            <h3 className="text-[#1d3c6a] font-bold text-lg mb-4">
              Share Your Memory
            </h3>
            <form onSubmit={addStory} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                  placeholder="e.g. Ngozi A."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#7baed4]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="e.g. Abuja"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#7baed4]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1">
                  Your Memory *
                </label>
                <textarea
                  rows={4}
                  value={newMemory}
                  onChange={(e) => setNewMemory(e.target.value)}
                  required
                  placeholder="Tell us your favourite Okin memory…"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#7baed4] resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#1d3c6a] text-white font-semibold rounded-full hover:bg-[#2a4f8a] transition-colors text-sm"
              >
                <Send size={15} />
                {submitted ? "Posted! 🎉" : "Post Memory"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
