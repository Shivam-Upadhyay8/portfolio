import { Briefcase, Code } from "lucide-react"; // Install lucide-react for icons

export default function AboutMe() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white px-6 py-16">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-cyan-400">About Me</h2>
        <p className="text-gray-400 text-lg">
          Here's a quick snapshot of my journey and what I love building.
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
        {/* Experience Card */}
        <div className="bg-gray-800 rounded-xl p-6 flex items-center shadow-lg hover:shadow-cyan-500/30 transition">
          <div className="p-4 bg-cyan-600 rounded-full mr-5">
            <Briefcase size={32} />
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-1">Experience</h3>
            <p className="text-gray-300">
              1+ years of experience building React web applications using modern frameworks and tools.
            </p>
          </div>
        </div>

        {/* Projects Card */}
        <div className="bg-gray-800 rounded-xl p-6 flex items-center shadow-lg hover:shadow-cyan-500/30 transition">
          <div className="p-4 bg-cyan-600 rounded-full mr-5">
            <Code size={32} />
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-1">Projects</h3>
            <p className="text-gray-300">
              4+ personal and client projects delivered with attention to detail, clean UI, and performance.
            </p>
          </div>
        </div>
      </div>

      {/* About Paragraph */}
      <div className="max-w-3xl mx-auto text-center text-gray-300 text-lg leading-relaxed">
        <p>
          I'm <span className="text-cyan-400 font-semibold">Shivam Upadhyay</span>, a developer who loves crafting clean, scalable, and meaningful digital experiences.
          Whether it’s building beautiful interfaces , I’m passionate about to create best Website  with code.
          <br /><br />
          My journey in tech began with curiosity and grew into a full-blown passion for building impactful solutions. I'm constantly learning and evolving with new tools and technologies to deliver the best results in every project I take on.
        </p>
      </div>
    </div>
  );
}
