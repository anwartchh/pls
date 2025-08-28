import { Button } from './ui/button';
import heroBg from '@/assets/background.jpeg';

const HeroSection = () => {
  return (
    <section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-black text-foreground mb-6 leading-tight">
            UNLEASH YOUR
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              GAMING POWER
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
            Get exclusive access to premium mobile game content, unlimited resources, 
            and special rewards that will dominate the battlefield!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Button variant="cta" size="xl" className="text-xl px-12 py-6" asChild>
              <a href="https://d2jgih9urxpa47.cloudfront.net/public/locker.php?it=4530848&key=86140" target="_blank" rel="noopener noreferrer">
                🚀 START DOMINATING NOW
              </a>
            </Button>
            <Button variant="outline" size="xl" className="text-xl px-12 py-6" asChild>
              <a href="https://d2jgih9urxpa47.cloudfront.net/public/locker.php?it=4530848&key=86140" target="_blank" rel="noopener noreferrer">
                ⚡ View Special Offers
              </a>
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary">90K+</div>
              <div className="text-muted-foreground">Happy Gamers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-success">100%</div>
              <div className="text-muted-foreground">Safe & Secure</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-warning">24/7</div>
              <div className="text-muted-foreground">Support</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">5★</div>
              <div className="text-muted-foreground">Rating</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary rounded-full opacity-60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;