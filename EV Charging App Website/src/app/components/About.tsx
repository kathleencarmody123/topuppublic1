import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Zap, Map, CreditCard, Shield, Award, Users, TrendingUp, Split, Smile } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Map,
      title: 'Easy Station Finder',
      description: 'Locate the nearest charging stations with our intuitive map interface and real-time availability.'
    },
    {
      icon: CreditCard,
      title: 'Seamless Payments',
      description: 'Pay instantly through the app with multiple payment options. No need for multiple memberships.'
    },
    {
      icon: Zap,
      title: 'Charging your way',
      description: 'TopUp learns your preferences so you can charge the way you like - fast, overnight, while you shop, where its cheapest'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Bank-level security for all transactions and verified charging station partners.'
    },
    {
      icon: Award,
      title: 'Rewards Program',
      description: 'Earn points with every charge and redeem them for discounts and free charging sessions.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Join thousands of EV drivers and contribute to a sustainable future together.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About TopUp
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            A million phone apps for all those different EV chargers? We're fixing that!<br />
            We're making EV charging simpler, so that you know you can charge at any station with ease.
          </p>
        </div>

        {/* Image & Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative h-[300px] lg:h-[350px]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1656313900088-3db8e2afd78b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMGNoYXJnaW5nJTIwY2FibGUlMjBwbHVnfGVufDF8fHx8MTc2OTY1NTc1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Electric vehicle charging station"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Powering Your Journey
            </h3>
            <p className="text-gray-600 mb-4">
              Founded in 2025, TopUp Charging is on a mission to make driving EV's easier for Australians by making the charger experience....less of a hassle.
            </p>
            <p className="text-gray-600 mb-4">
              By 2030, we expect there to be about 1.5 million EV's on the road in Australia. That means heaps more charging infrastructure is being rolled out.
            </p>
            <p className="text-gray-600 mb-4">
              At the moment this is a really fragmented space, great for competition, but crippling for customer experience. Over time EV owners end up downloading more and more apps to connect to different charging stations, or they stick with one and risk overpayment or inconvenience.
            </p>
            <p className="text-gray-600">
              At TopUp we want to change that - we want customers to have the power to find, compare and pay for charging all in one place.
            </p>
          </div>
        </div>

        {/* Problem Statement Section */}
        <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl p-8 sm:p-12 mb-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Column 1 */}
            <div className="text-center flex flex-col items-center">
              <div className="mb-6 flex justify-center">
                <div className="bg-gray-800 w-16 h-16 rounded-lg flex items-center justify-center">
                  <TrendingUp className="size-8 text-white" />
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 min-h-[64px] flex items-center max-w-[280px]">
                EV Uptake in Australia is at a critical point
              </h4>
              <p className="text-gray-700 text-center">
                Electric vehicle uptake is gaining momentum in Australia, and with that so is demand for public charging infrastructure
              </p>
            </div>

            {/* Column 2 */}
            <div className="text-center flex flex-col items-center">
              <div className="mb-6 flex justify-center">
                <div className="bg-gray-800 w-16 h-16 rounded-lg flex items-center justify-center">
                  <Split className="size-8 text-white" />
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 min-h-[64px] flex items-center max-w-[280px]">
                Public Charging is fragmented
              </h4>
              <p className="text-gray-700 text-center">
                Australia has over 15 public charging providers, many requiring different payment methods via bespoke applications, resulting in a frustrating experience for customers
              </p>
            </div>

            {/* Column 3 */}
            <div className="text-center flex flex-col items-center">
              <div className="mb-6 flex justify-center">
                <div className="bg-gray-800 w-16 h-16 rounded-lg flex items-center justify-center">
                  <Smile className="size-8 text-white" />
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 min-h-[64px] flex items-center max-w-[280px]">
                Customers need an easier experience
              </h4>
              <p className="text-gray-700 text-center">
                There is no service in the Australian market that provides a single way to pay for the same charging service across providers. That's super frustrating for EV users.
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-12 text-center">
            Why Choose TopUp?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-[#003566]/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="size-7 text-[#003566]" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}