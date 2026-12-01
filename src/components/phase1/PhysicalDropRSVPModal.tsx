"use client";

import React from "react";
import {
  X,
  MessageCircle,
  Instagram,
  ExternalLink,
} from "lucide-react";
import { BrandCollabLogo } from "@/components/ui/BrandCollabLogo";

interface PhysicalDropRSVPModalProps {
  onClose: () => void;
}

export const PhysicalDropRSVPModal: React.FC<PhysicalDropRSVPModalProps> = ({ onClose }) => {
    const handleFollowTaestClub = () => {
      // Retrieve player phone from localStorage if stored from landing page
      let playerPhone = "";
      try {
        playerPhone = localStorage.getItem("bandhunt_player_phone") || "";
      } catch { }

      // Track this Fred Tour Claim in database
      try {
        fetch("/api/submissions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            contact: playerPhone || "Registered Player",
            suggestedCity: "Mumbai",
            source: "mumbai_offline_registration",
            submittedBy: "Fred Tour Claim (Follow taest.club)",
            levelUnlocked: 2,
          }),
      }).catch ((e) => console.warn("Claim tracking error:", e));
    } catch { }

    window.open("https://instagram.com/taest.club", "_blank");
  };

    const handleJoinFredFans = () => {
      window.open("https://chat.whatsapp.com/EM12Mf0PE6J007pdF1w1Ne?s=cl&p=a&mlu=4&ilr=4", "_blank");
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-150 overflow-y-auto">
        <div className="relative w-full max-w-md bg-white border-[3.5px] border-[#1C1C1C] rounded-3xl p-5 sm:p-7 shadow-[8px_8px_0px_#1C1C1C] overflow-hidden flex flex-col items-center gap-3.5 sm:gap-4 my-auto text-center">
          {/* Top Header: Centered BrandCollabLogo & Close Button */}
          <div className="relative w-full flex items-center justify-between border-b-2 border-[#1C1C1C]/15 pb-2.5">
            <div className="w-6" /> {/* Spacer for symmetry */}

            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
              <BrandCollabLogo size="md" />
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white text-[#1C1C1C] border-2 border-[#1C1C1C] hover:bg-[#FF2E9A] hover:text-white transition-colors cursor-pointer shadow-[2px_2px_0px_#1C1C1C]"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Main Title & Unlocked Announcement */}
          <div className="flex flex-col gap-1.5 text-center items-center w-full">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded bg-[#CFFF04] text-[#1C1C1C] border border-[#1C1C1C] shadow-[1.5px_1.5px_0px_#1C1C1C]">
                2 Fred Bands Found!
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-black font-sans uppercase tracking-tight text-[#1C1C1C] leading-snug">
              Congratulations! You're all set to attend Fred's India Tour Show.
            </h2>
          </div>

              {/* Stake your claim in 3 steps (Joined 3-Box Container) */}
              <div className="w-full flex flex-col gap-1.5">
                <span className="text-xs sm:text-[13px] font-sans font-black uppercase text-[#1C1C1C] tracking-wide text-center">
                  Stake your claim in 3 steps.
                </span>

                <div className="w-full bg-[#F8FAFC] border-[2.5px] border-[#1C1C1C] rounded-2xl shadow-[3.5px_3.5px_0px_#1C1C1C] overflow-hidden divide-y-2 divide-[#1C1C1C] text-left">
                  {/* Box 1: Follow taest.club on IG */}
                  <div className="p-3 sm:p-3.5 bg-white flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#FFE600] border border-[#1C1C1C] font-mono font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5 text-[#1C1C1C]">
                      1
                    </span>
                    <span className="text-xs sm:text-[13px] font-sans font-bold text-[#1C1C1C] leading-snug">
                      Follow <span className="font-black text-[#5D00FF]">taest.club</span> on IG
                    </span>
                  </div>

                {/* Box 2: Upload reaction video and tag */}
                <div className="p-3 sm:p-3.5 bg-[#F8FAFC] flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#CFFF04] border border-[#1C1C1C] font-mono font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5 text-[#1C1C1C]">
                    2
                  </span>
                  <span className="text-xs sm:text-[13px] font-sans font-bold text-[#1C1C1C] leading-snug">
                    Upload your reaction video to the game and tag <span className="font-black text-[#5D00FF]">taest.club</span> on the post.
                  </span>
                </div>

                    {/* Box 3: Tag concert +1 in comments */}
                    <div className="p-3 sm:p-3.5 bg-white flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#FF2E9A] text-white border border-[#1C1C1C] font-mono font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </span>
                      <span className="text-xs sm:text-[13px] font-sans font-bold text-[#1C1C1C] leading-snug">
                        Tag your concert +1 in the comments.
                      </span>
                    </div>
                  </div>
                </div>

                  {/* 2 Buttons of Same Size/Dimensions Stacked */}
                  <div className="w-full flex flex-col gap-2.5 mt-1">
                    {/* Button 1: Follow TAEST.CLUB */}
                    <button
                      type="button"
                      onClick={handleFollowTaestClub}
                      className="w-full py-3.5 px-4 rounded-xl bg-[#CFFF04] hover:bg-[#bcf000] text-[#1C1C1C] font-black text-sm uppercase border-[2.5px] border-[#1C1C1C] shadow-[3.5px_3.5px_0px_#1C1C1C] flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 y2k-btn-bounce"
                    >
                      <Instagram className="w-4 h-4 stroke-[2.5]" />
                      <span>Follow TAEST.CLUB</span>
                      <ExternalLink className="w-4 h-4 stroke-[2.5]" />
                    </button>

                      {/* Button 2: Join Fred Fans */}
          <button
                      type="button"
                      onClick={handleJoinFredFans}
                      className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-sm uppercase border-[2.5px] border-[#1C1C1C] shadow-[3.5px_3.5px_0px_#1C1C1C] flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 y2k-btn-bounce"
                    >
                    <MessageCircle className="w-4 h-4 stroke-[2.5]" />
                    <span>Join Fred Fans</span>
                    <ExternalLink className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
          </div>
          );
};
