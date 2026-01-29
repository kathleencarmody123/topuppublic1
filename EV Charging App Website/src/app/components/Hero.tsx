import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Battery, MapPin, Clock } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="pt-16">
      <div className="relative h-[600px] lg:h-[700px]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1765778525172-30174528c5b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbGVlayUyMGVsZWN0cmljJTIwY2FyJTIwY29hc3RhbCUyMGhpZ2h3YXl8ZW58MXx8fHwxNzY5NjU2MDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Electric Vehicle on Australian Road"
          className="w-full h-full object-cover brightness-110 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-blue-400/20" />
        
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                TopUp Charging
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                The only app you need for your EV journey
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('about')}
                  className="bg-[#003566] text-white px-8 py-4 rounded-lg hover:bg-[#002647] transition-colors text-lg font-semibold"
                >
                  About Us
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-lg hover:bg-white/20 transition-colors text-lg font-semibold"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}