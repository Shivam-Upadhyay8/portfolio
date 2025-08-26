export default function Introduction() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex items-center justify-center px-4">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Text Section */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-400 mb-2">
            Welcome to my Portfolio
          </h2>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Shivam Upadhyay
          </h1>
          <p className="text-base md:text-lg text-gray-300">
            I am a passionate frontend developer focused on building scalable,
            high-performance web applications. I love transforming ideas into
            reality using modern technologies.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex justify-center">
          <img
            src="src/assets/images (1).jpg" // Replace with your actual image path
            alt="Shivam Upadhyay"
            className="w-96 h-96 object-cover rounded-2xl border-2 border-cyan-400 shadow-lg 
               transform transition duration-500 hover:scale-105 hover:shadow-cyan-500/50"
          />
        </div>
      </div>
    </div>
  );
}
