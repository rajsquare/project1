"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import UpcomingEvents from "@/components/UpcomingEvents";
import PastGatherings from "@/components/PastGatherings";
import Philosophy from "@/components/Philosophy";
import Testimonials from "@/components/Testimonials";
import RSVPModal from "@/components/RSVPModal";
import Footer from "@/components/Footer";

export default function InteractiveShell() {
  const [isRSVPOpen, setIsRSVPOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const handleRSVP = (eventId: string) => {
    setSelectedEventId(eventId);
    setIsRSVPOpen(true);
  };

  const handleCloseRSVP = () => {
    setIsRSVPOpen(false);
    setSelectedEventId(null);
  };

  return (
    <SmoothScroll>
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <UpcomingEvents onRSVP={handleRSVP} />
        <PastGatherings />
        <Philosophy />
        <Testimonials />
      </main>
      <Footer />
      <RSVPModal
        isOpen={isRSVPOpen}
        onClose={handleCloseRSVP}
        selectedEventId={selectedEventId}
      />
    </SmoothScroll>
  );
}
