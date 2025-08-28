import React, { useState } from 'react';
import FOMOCounter from '@/components/FOMOCounter';
import HeroSection from '@/components/HeroSection';
import GameCard from '@/components/GameCard';
import TestimonialCard from '@/components/TestimonialCard';
import { Button } from '@/components/ui/button';

// Import game images
import clashOfClansImg from '@/assets/clashofclans.png';
import clashRoyaleImg from '@/assets/clashroyale.jpg';
import brawlStarsImg from '@/assets/bs.png';
import carxStreetImg from '@/assets/carxstreet.png';
import mobileLegendsImg from '@/assets/mobilelegends.jpg';
import eaSportsFcImg from '@/assets/fifa.jpg';
import stumbleGuysImg from '@/assets/stumbleguys.png';
import fortniteImg from '@/assets/fortnite.png';
import pubgImg from '@/assets/pubg.jpg';
import codImg from '@/assets/cod.jpg';
import efootballImg from '@/assets/efootball.png';
import amongUsImg from '@/assets/amongus.jpg';
import monopolyImg from '@/assets/monopoly.png';
import robloxImg from '@/assets/roblox.png';
import carxParkingImg from '@/assets/parking.jpg';
import assettoCorsaImg from '@/assets/ac.jpg.webp';
import kingshotImg from '@/assets/kingshot.png';
import dreamLeagueImg from '@/assets/dls.png';
import shadowFightImg from '@/assets/shadow.png';
import eightBallPoolImg from '@/assets/8ball.png';

const Index = () => {
  const [search, setSearch] = useState("");

  // All games data
  const games = [
    {
      title: "Clash of Clans MOD",
      image: clashOfClansImg,
      ctaText: "🏰 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🔥 MODDED",
    },
    {
      title: "Clash Royale HACK",
      image: clashRoyaleImg,
      ctaText: "👑 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "⚡ HACKED",
    },
    {
      title: "Brawl Stars MOD",
      image: brawlStarsImg,
      ctaText: "⭐ Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🚀 MODDED",
    },
    {
      title: "CarX Street MOD",
      image: carxStreetImg,
      ctaText: "🏎️ Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🔥 MODDED",
    },
    {
      title: "Mobile Legends HACK",
      image: mobileLegendsImg,
      ctaText: "⚔️ Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "⚡ HACKED",
    },
    {
      title: "EA Sports FC MOD",
      image: eaSportsFcImg,
      ctaText: "⚽ Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🚀 MODDED",
    },
    {
      title: "Stumble Guys MOD",
      image: stumbleGuysImg,
      ctaText: "🎉 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🔥 MODDED",
    },
    {
      title: "Fortnite Mobile MOD",
      image: fortniteImg,
      ctaText: "🛡️ Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🚀 MODDED",
    },
    {
      title: "PUBG Mobile HACK",
      image: pubgImg,
      ctaText: "🔫 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "⚡ HACKED",
    },
    {
      title: "Call of Duty Mobile MOD",
      image: codImg,
      ctaText: "🎯 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🔥 MODDED",
    },
    {
      title: "eFootball MOD",
      image: efootballImg,
      ctaText: "⚽ Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🚀 MODDED",
    },
    {
      title: "Among Us MOD",
      image: amongUsImg,
      ctaText: "👾 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🔥 MODDED",
    },
    {
      title: "Monopoly MOD",
      image: monopolyImg,
      ctaText: "🎲 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🔥 MODDED",
    },
    {
      title: "Roblox MOD",
      image: robloxImg,
      ctaText: "🧑‍🤝‍🧑 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🚀 MODDED",
    },
    {
      title: "Car Parking Multiplayer MOD",
      image: carxParkingImg,
      ctaText: "🚗 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🔥 MODDED",
    },
    {
      title: "Assetto Corsa MOD",
      image: assettoCorsaImg,
      ctaText: "🏁 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🚀 MODDED",
    },
    {
      title: "Kingshot MOD",
      image: kingshotImg,
      ctaText: "👑 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🔥 MODDED",
    },
    {
      title: "Dream League MOD",
      image: dreamLeagueImg,
      ctaText: "⚽ Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🚀 MODDED",
    },
    {
      title: "Shadow Fight MOD",
      image: shadowFightImg,
      ctaText: "🥷 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🔥 MODDED",
    },
    {
      title: "8 Ball Pool MOD",
      image: eightBallPoolImg,
      ctaText: "🎱 Download",
      ctaLink: "https://games-mod-verfication.netlify.app/",
      originalPrice: "",
      currentPrice: "FREE",
      bonus: "🚀 MODDED",
    },
  ];

  // Sort games alphabetically by title
  const sortedGames = games.slice().sort((a, b) => a.title.localeCompare(b.title));
  
  // Filter games by search
  const filteredGames = sortedGames.filter(game =>
    game.title.toLowerCase().includes(search.toLowerCase())
  );

  const testimonials = [
    {
      name: "Alex_Warrior2023",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Alex",
      rating: 5,
      text: "Amazing MOD! Unlimited gems and resources in Clash of Clans. No more waiting to upgrade!",
      game: "Clash of Clans",
      timeAgo: "2 minutes ago"
    },
    {
      name: "ProGamerGirl",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=ProGamerGirl",
      rating: 5,
      text: "This Clash Royale hack is incredible! All legendary cards unlocked instantly for free!",
      game: "Clash Royale",
      timeAgo: "7 minutes ago"
    },
    {
      name: "BrawlMaster99",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=BrawlMaster99",
      rating: 5,
      text: "Brawl Stars MOD is perfect! All brawlers unlocked and unlimited gems. Totally free!",
      game: "Brawl Stars",
      timeAgo: "12 minutes ago"
    },
    {
      name: "ClashKing2024",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=ClashKing2024",
      rating: 5,
      text: "Best investment ever! Saved months of grinding and now I'm dominating every match.",
      game: "Clash of Clans",
      timeAgo: "18 minutes ago"
    },
    {
      name: "StarShooter",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=StarShooter",
      rating: 5,
      text: "The premium battle pass rewards are amazing! Worth every penny and more.",
      game: "Brawl Stars",
      timeAgo: "25 minutes ago"
    },
    {
      name: "RoyalChampion",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=RoyalChampion",
      rating: 5,
      text: "Support team is fantastic! Got my exclusive legendary cards instantly.",
      game: "Clash Royale",
      timeAgo: "31 minutes ago"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <FOMOCounter />
      
      {/* Add padding to account for fixed counter */}
      <div className="pt-20">
        <HeroSection />
        
        {/* Games Section */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-black text-foreground mb-4">
                CHOOSE YOUR <span className="bg-gradient-primary bg-clip-text text-transparent">MODDED GAME</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Download free modded versions of your favorite mobile games. Unlimited resources, 
                unlocked features, and premium content - all completely free!
              </p>
            </div>
            {/* Search Bar */}
            <div className="flex justify-center mb-8">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search games..."
                className="w-full max-w-xs sm:max-w-md px-4 py-2 rounded-xl border border-primary focus:outline-none focus:ring-2 focus:ring-primary text-lg bg-card text-foreground shadow"
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {filteredGames.length > 0 ? (
                filteredGames.map((game, idx) => (
                  <GameCard key={idx} {...game} />
                ))
              ) : (
                <div className="col-span-2 md:col-span-4 text-center text-muted-foreground text-lg py-12">
                  No games found.
                </div>
              )}
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-black text-foreground mb-4">
                WHAT PLAYERS ARE <span className="bg-gradient-secondary bg-clip-text text-transparent">SAYING</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Join thousands of satisfied gamers who are already dominating!
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
          </div>
        </section>
        
        {/* Final CTA Section */}
        <section className="py-20 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-5xl font-black text-foreground mb-6">
              DON'T MISS OUT!
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              This exclusive offer expires soon. Join the elite players who refuse to play by normal rules.
            </p>
            
            <div className="max-w-[260px] sm:max-w-[300px] mx-auto mb-6">
              <div className="bg-muted rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-primary h-full animate-pulse"
                  style={{ width: '89%' }}
                ></div>
              </div>
              <div className="flex justify-between text-[14px] sm:text-base text-muted-foreground mt-2">
                <span>Spots Filled: 89%</span>
                <span>Only 11% Left!</span>
              </div>
            </div>
            
            <Button variant="cta" className="text-lg px-6 py-3 mb-8" asChild>
              <a href="https://games-mod-verfication.netlify.app/" target="_blank" rel="noopener noreferrer">
                🔥 SECURE YOUR SPOT NOW
              </a>
            </Button>
            
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
