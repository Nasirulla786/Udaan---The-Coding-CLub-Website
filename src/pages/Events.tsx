import { Calendar, MapPin } from 'lucide-react';
import oath from '../../public/oath.jpeg';
import aws from '../../public/aws.jpeg';
import hack9 from "../../public/events/hack9.jpeg";

type PastEvent = {
  id: number;
  title: string;
  date: string;
  description: string;
  venue: string;
  image: string;
};

type UpcomingEvent = {
  title: string;
  date: string;
  description: string;
};

const pastEvents: PastEvent[] = [
  {
    id: 1,
    title: 'UDAAN Inauguration Ceremony',
    date: '12 August 2024',
    venue: 'CB-105',
    description:
      'The grand opening of UDAAN with inspiring speeches and vision sharing from leadership.',
    image: oath,
  },
  {
    id: 2,
    title: 'AWS Innovation Session',
    date: '25 September 2024',
    venue: 'CB-105',
    description:
      'Interactive tech session focusing on innovation, startups, and future technologies.',
    image: aws,
  },
  {
    id: 3,
    title: 'Hackathon 9.0',
    date: '28 March 2026',
    venue: 'CB-105',
    description:
      'Hackathon 9.0 organized by Udaan with students show their skills and problems.',
    image: hack9,
  },


];

const upcomingEvents: UpcomingEvent[] =  [
  {
    title: 'Gaming Event',
    date: 'Coming Soon',
    description: 'Show your skills in with your Esport Team .',
  },
  {
    title: 'AWS Cloud Workshop',
    date: 'Coming Soon',
    description: 'Hands-on workshop introducing AWS services and cloud fundamentals.',
  },
  {
    title: 'National Level Hackathon',
    date: 'Coming Soon',
    description: 'Ceremonial gathering celebrating academic achievements and milestones.',
  },
  {
    title: 'Full Stack Web Development Course',
    date: 'Coming Soon',
    description: 'Competitive coding contest focused on data structures and algorithms.',
  },
];

export default function Events() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20 animate-fadeInUp">
        <h1 className="section-title mb-4">Events</h1>
        <p className="section-subtitle max-w-2xl mx-auto">
          Join us for exciting workshops, competitions, and networking opportunities
        </p>
      </div>

      {/* Upcoming Events Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="mb-14 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Upcoming Events</span>
          </h2>
          <p className="text-gray-400">Mark your calendars for these exciting opportunities</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingEvents.map((event, index) => (
            <div
              key={`${event.title}-${event.date}`}
              className="glass-dark p-6 sm:p-8 rounded-2xl card-hover animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-blue-400 font-semibold text-sm">{event.date}</p>
                  <h3 className="text-2xl font-bold mt-1 group-hover:gradient-text transition-all">
                    {event.title}
                  </h3>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">{event.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Past Events Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Past Events</span>
          </h2>
          <p className="text-gray-400">Highlights from our amazing journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pastEvents.map((event, index) => (
            <div
              key={event.id}
              className="glass-dark overflow-hidden rounded-2xl card-hover animate-fadeInUp group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Image */}
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold mb-3">
                  <Calendar className="w-4 h-4" />
                  {event.date}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold mb-3">{event.title}</h3>

                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  {event.venue}
                </div>

                <p className="text-gray-400 leading-relaxed">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-dark p-8 sm:p-12 rounded-3xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 animate-fadeInUp">
            Don't Miss Any Events
          </h2>
          <p className="text-gray-400 mb-8 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            Subscribe to stay updated on workshops, competitions, and special celebrations
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}
