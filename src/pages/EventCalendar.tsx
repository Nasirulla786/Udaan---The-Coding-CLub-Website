type EventItem = {
  title: string;
  date: string;
  description: string;
};

const upcomingEvents: EventItem[] = [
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

export default function EventCalendar() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Event Calendar
          </h2>
          <p className="text-gray-300 mt-4 text-lg">
            Upcoming activities planned for Udaan members
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingEvents.map(event => (
            <article
              key={`${event.title}-${event.date}`}
              className="rounded-2xl border border-cyan-500/30 bg-slate-800/70 p-6 shadow-xl"
            >
              <p className="text-cyan-300 font-semibold text-sm">{event.date}</p>
              <h3 className="text-2xl font-bold mt-1">{event.title}</h3>
              <p className="text-gray-300 mt-2 text-sm">{event.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
