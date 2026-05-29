import NewsLitter from "@/common/NewsLitter";
import FixedBanner from "@/components/Home/FixedBanner";
import GrowNaturally from "@/components/Home/GrowNaturally";
import LeaderShip from "@/components/Home/LeaderShip";
import Services from "@/components/Home/Services";
import WeAreCommitted from "@/components/cards/WeAreCommitted";
import WhoWeAre from "@/components/cards/WhoWeAre";
import WhyUs from "@/components/cards/WhyUs";
import React from "react";

const Home = () => {
  return (
    <div>
      <video
        src="/videos/banner_vdo.mp4"
        autoPlay
        loop
        muted
        className="w-[500px] md:w-full h-[500px] md:h-screen object-cover"
      ></video>
      <Services/>
      <WhoWeAre/>
      <WhyUs/>
      <GrowNaturally/>
      <WeAreCommitted/>
      <FixedBanner/>
      <LeaderShip/>
      <NewsLitter/>
    </div>
  );
};

export default Home;