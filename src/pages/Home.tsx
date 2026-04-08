import { useEffect, useState } from 'react';
import { Code2, Users, Rocket, Award, Zap, Cpu, Globe, ArrowRight } from 'lucide-react';
import homeImage1 from '../../pictures/home_page/1.jpeg';
import homeImage2 from '../../pictures/home_page/2.jpeg';
import homeImage3 from '../../pictures/home_page/3.jpeg';
import homeImage4 from '../../pictures/home_page/4.jpeg';
import homeImage5 from '../../pictures/home_page/5.jpeg';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const HOME_BACKGROUND_IMAGES = [homeImage1, homeImage2, homeImage3, homeImage4, homeImage5];
const BACKGROUND_SLIDE_INTERVAL_MS = 5000;

export default function Home({ onNavigate }: HomeProps) {
  const [activeBackgroundIndex, setActiveBackgroundIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveBackgroundIndex((currentIndex) => (currentIndex + 1) % HOME_BACKGROUND_IMAGES.length);
    }, BACKGROUND_SLIDE_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const programs = [
    {
      icon: <Code2 className="w-10 h-10" />,
      title: 'Learn to Code',
      description: 'Master programming languages and modern development frameworks',
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: 'Collaborate',
      description: 'Work with passionate peers on exciting projects',
    },
    {
      icon: <Rocket className="w-10 h-10" />,
      title: 'Build Projects',
      description: 'Create real-world applications that matter',
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: 'Compete',
      description: 'Participate in hackathons and coding competitions',
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: 'Innovate',
      description: 'Experiment with cutting-edge technologies',
    },
    {
      icon: <Cpu className="w-10 h-10" />,
      title: 'Deep Tech',
      description: 'Understand algorithms, architecture, and system design',
    },
  ];

  const stats = [
    { label: 'Active Members', value: '150+' },
    { label: 'Events Hosted', value: '10+' },
    { label: 'Projects Built', value: '50+' },
  ];

  return (
    <div className="relative text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-20">
          {HOME_BACKGROUND_IMAGES.map((image, index) => (
            <div
              key={image}
              className="absolute inset-0 transition-opacity duration-1000"
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: index === activeBackgroundIndex ? 0.3 : 0,
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-900/70 to-slate-950/80" />
        </div>

        {/* Gradient Orbs */}
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-600 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute bottom-0 right-40 w-96 h-96 bg-cyan-600 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            {/* Logo */}
            <div className="flex justify-center animate-fadeInUp">
              <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-glow-lg">
                <img
                  src="/logo.jpeg"
                  alt="Udaan Logo"
                  className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover"
                />
              </div>
            </div>

            {/* Heading */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-4 gradient-text leading-tight">
                Udaan
              </h1>
              <p className="text-xl sm:text-2xl text-gray-300 font-light">The Endless Journey</p>
            </div>

            {/* Tagline */}
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              Empower yourself through technology, innovation, and collaborative learning. Join a community of passionate builders and creators.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6 animate-fadeInUp absolute left-[37%] z-10" style={{ animationDelay: '0.3s' }} >
              <button
                onClick={() => {
              console.log("hello")
              onNavigate('about')}}

                className="btn-primary group"

              >
                Discover More
                <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('events')}
                className="btn-secondary"
              >
                View Events
              </button>

            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 sm:mb-20 animate-fadeInUp">
            <h2 className="section-title mb-4">What We Offer</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Comprehensive programs designed to transform your technical journey
            </p>
          </div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="glass-dark p-8 rounded-2xl card-hover group animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4 inline-block p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-colors">
                  <div className="text-blue-400 group-hover:text-cyan-400 transition-colors">
                    {program.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                  {program.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-20 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fadeInUp"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="text-4xl sm:text-5xl font-black gradient-text mb-2">
                  {stat.value}
                </div>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-28 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20 animate-fadeInUp">
            <h2 className="section-title mb-4">Why Choose Udaan?</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              A unique ecosystem for growth and innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-dark p-8 rounded-2xl text-center animate-fadeInUp">
              <Zap className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Accelerated Growth</h3>
              <p className="text-gray-400">
                Fast-track your learning with intensive workshops and real projects
              </p>
            </div>

            <div className="glass-dark p-8 rounded-2xl text-center animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              <Cpu className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Technical Excellence</h3>
              <p className="text-gray-400">
                Deep dive into algorithms, system design, and cutting-edge tech
              </p>
            </div>

            <div className="glass-dark p-8 rounded-2xl text-center animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <Globe className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Global Community</h3>
              <p className="text-gray-400">
                Connect with talented individuals and explore international opportunities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 animate-fadeInUp">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-lg text-gray-400 mb-10 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            Join Udaan and become part of a community of innovators and creators
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="btn-primary animate-fadeInUp"
            style={{ animationDelay: '0.2s' }}
          >
            Get In Touch
            <ArrowRight className="inline-block ml-2 w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
