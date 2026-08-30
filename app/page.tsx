import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HistoryTimeline from "@/components/HistoryTimeline";
import DistributorPortal from "@/components/DistributorPortal";
import CommunityWall from "@/components/CommunityWall";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <HistoryTimeline />
        <DistributorPortal />
        <CommunityWall />
        <Contact />
      </main>
      <footer className="bg-[#1d3c6a] text-[#7baed4] text-center py-6 text-sm">
        © {new Date().getFullYear()} Okin Industries Ltd · Ijagbo, Kwara State,
        Nigeria · All rights reserved.
      </footer>
    </div>
  );
}
