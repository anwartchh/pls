import { Card } from './ui/card';

interface TestimonialCardProps {
  name: string;
  avatar: string;
  rating: number;
  text: string;
  game: string;
  timeAgo: string;
}

const TestimonialCard = ({ name, avatar, rating, text, game, timeAgo }: TestimonialCardProps) => {
  return (
    <Card className="bg-card border-border p-6 hover:shadow-glow transition-all duration-300">
      <div className="flex items-start gap-4">
        <img 
          src={avatar} 
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold text-foreground">{name}</h4>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span 
                  key={i} 
                  className={`text-sm ${i < rating ? 'text-warning' : 'text-muted-foreground'}`}
                >
                  ⭐
                </span>
              ))}
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-3 leading-relaxed">"{text}"</p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-medium text-primary">{game}</span>
            <span>{timeAgo}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TestimonialCard;