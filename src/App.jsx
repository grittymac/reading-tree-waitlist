import wlBackground from './assets/wl-background-blue_tan.png'
import wlScreenshot from './assets/wl-screenshot-1.png'

function App() {
  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background - Full screen coverage */}
      <div 
        className="fixed inset-0 w-screen h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${wlBackground})` }}
      />
      
      {/* Content Container */}
      <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-6 py-12">
        
        {/* Header Section */}
        <div className="text-center mb-16 max-w-2xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-white mb-6 tracking-tight">
            Reading Tree
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl font-light text-white/90 mb-8 leading-relaxed">
            Grow with every page.
          </p>
          <p className="text-lg sm:text-xl text-white/80 font-light max-w-xl mx-auto leading-relaxed">
            Read with friends, track your progress, and watch your digital tree grow as you explore new worlds together.
          </p>
        </div>
        
        {/* Phone Screenshot */}
        <div className="mb-16">
          <img 
            src={wlScreenshot} 
            alt="Reading Tree App Screenshot" 
            className="w-64 sm:w-72 lg:w-80 h-auto drop-shadow-2xl"
          />
        </div>
        
        {/* Signup Form */}
        <div className="w-full max-w-md">
          <form
            action="https://formspree.io/f/mrblqepy"
            method="POST"
            className="space-y-4"
          >
            <input type="hidden" name="_subject" value="Reading Tree Waitlist Signup" />
            
            <input
              type="text"
              name="name"
              placeholder="Your name"
              className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/60 font-light text-lg focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all"
            />
            
            <input
              type="email"
              name="email"
              required
              placeholder="Email address"
              className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/60 font-light text-lg focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all"
            />
            
            <button
              type="submit"
              className="w-full py-4 bg-white text-gray-900 font-medium text-lg rounded-2xl hover:bg-white/90 transition-all duration-200 shadow-lg"
            >
              Join the Waitlist
            </button>
          </form>
          
          <p className="text-white/60 text-sm text-center mt-4 font-light">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
        
      </div>
    </div>
  );
}

export default App;
