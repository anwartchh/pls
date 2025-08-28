import { Button } from './ui/button';
import { Card } from './ui/card';

interface GameCardProps {
  title: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink?: string;
  originalPrice?: string;
  currentPrice: string;
  bonus?: string;
}

const GameCard = ({ title, description, image, ctaText, ctaLink, originalPrice, currentPrice, bonus }: GameCardProps) => {
  return (
    <Card className="bg-card border-border overflow-hidden group hover:shadow-glow transition-all duration-300">
      <div className="relative overflow-hidden bg-muted flex items-center justify-center" style={{height: '120px'}}>
        <img 
          src={image} 
          alt={title}
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        {bonus && (
          <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold animate-pulse">
            {bonus}
          </div>
        )}
      </div>
      
      <div className="p-3 sm:p-4">
        <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
        <Button variant="cta" size="xl" className="w-full" asChild>
          <a href={ctaLink} target="_blank" rel="noopener noreferrer">
            {ctaText}
          </a>
        </Button>
      </div>
    </Card>
  );
};

export default GameCard;