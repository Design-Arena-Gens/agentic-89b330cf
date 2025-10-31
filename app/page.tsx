'use client';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <div className="text-center space-y-8 p-8">
        <h1 className="text-8xl font-bold text-white animate-fade-in">
          Hello
        </h1>
        <p className="text-2xl text-white/90 animate-slide-up">
          Welcome to your new application
        </p>
        <div className="flex gap-4 justify-center animate-slide-up-delayed">
          <button className="px-8 py-3 bg-white text-purple-600 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg">
            Get Started
          </button>
          <button className="px-8 py-3 bg-white/10 text-white rounded-full font-semibold hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/30">
            Learn More
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        :global(.animate-fade-in) {
          animation: fadeIn 0.8s ease-out;
        }

        :global(.animate-slide-up) {
          animation: slideUp 0.8s ease-out 0.3s both;
        }

        :global(.animate-slide-up-delayed) {
          animation: slideUp 0.8s ease-out 0.6s both;
        }
      `}</style>
    </main>
  );
}
