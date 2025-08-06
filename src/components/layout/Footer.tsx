import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border/50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-center text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PanditaVerse. All rights reserved.</p>
          <p className="mt-1 flex items-center">
            Designed with <Heart className="w-4 h-4 mx-1 text-primary" /> by a friendly AI.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
