import wlBackground from './assets/wl-background-blue_tan.png'
import wlScreenshot from './assets/wl-screenshot-1.png'
import wlTreeBookStack from './assets/wl-tree-book-stack.png'
import wlRightBookStack from './assets/wl-right-book-stack.png'
import mobileBackground from './assets/abstract-blue-light-gradient-blurred-colorful-gradient-background_558873-58166.avif'

function App() {
  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background - Full screen coverage */}
      <div 
        className="fixed inset-0 w-screen h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${wlBackground})` }}
      />
      
      {/* Mobile Background - Overlay for mobile only */}
      <div 
        className="fixed inset-0 w-screen h-screen bg-cover bg-center bg-no-repeat sm:hidden"
        style={{ backgroundImage: `url(${mobileBackground})` }}
      />
      
      {/* Content Container */}
      <div className="relative z-10 min-h-screen w-full flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-12">
          
          {/* Mobile Layout */}
          <div className="w-full sm:hidden flex flex-col items-center space-y-8">
            {/* Mobile Title */}
            <div className="text-center w-full">
              <h1 className="text-6xl font-black text-gray-800 mb-4 tracking-tight font-['Inter']">
                Reading Tree
              </h1>
              <p className="text-2xl font-semibold text-gray-700 mb-3">
                Grow trees while you read.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed max-w-md mx-auto">
                Design your forest, track your progress, join book clubs, and bring your bookshelf to life.
              </p>
            </div>
            
            {/* Mobile Screenshot */}
            <div className="w-full flex justify-center">
              <img 
                src={wlScreenshot} 
                alt="Reading Tree App Screenshot" 
                className="w-80 h-auto drop-shadow-2xl"
                style={{ imageRendering: 'crisp-edges' }}
              />
            </div>
            
            {/* Mobile Form */}
            <div className="w-full max-w-sm">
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
                  className="w-full px-6 py-4 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-500 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all shadow-lg"
                />
                
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email address"
                  className="w-full px-6 py-4 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-500 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all shadow-lg"
                />
                
                <button
                  type="submit"
                  className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-2xl transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:scale-105"
                >
                  Join the Waitlist
                </button>
              </form>
              
              <p className="text-gray-500 text-sm mt-4 text-center font-medium">
                No spam, ever. Unsubscribe anytime.
              </p>
            </div>
          </div>
          
          {/* Desktop Layout */}
          <div className="hidden sm:flex w-full items-center justify-between gap-12">
            {/* Left Side - Text and Form */}
            <div className="flex-1 max-w-lg pl-8 lg:pl-12 xl:pl-16">
              <div className="text-left">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-800 mb-6 tracking-tight">
                  Reading Tree
                </h1>
                <p className="text-xl sm:text-2xl lg:text-3xl font-medium text-gray-700 mb-6 leading-relaxed">
                  Grow trees while you read.
                </p>
                <p className="text-lg sm:text-xl text-gray-600 font-normal mb-8 leading-relaxed">
                  Design your forest, track your progress, join book clubs, and bring your bookshelf to life.
                </p>
                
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
                      className="w-full px-6 py-4 bg-white/90 backdrop-blur-sm border border-gray-300 rounded-2xl text-gray-800 placeholder-gray-500 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                    />
                    
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Email address"
                      className="w-full px-6 py-4 bg-white/90 backdrop-blur-sm border border-gray-300 rounded-2xl text-gray-800 placeholder-gray-500 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                    />
                    
                    <button
                      type="submit"
                      className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-semibold text-lg rounded-2xl transition-all duration-200 shadow-lg"
                    >
                      Join the Waitlist
                    </button>
                  </form>
                  
                  <p className="text-gray-500 text-sm mt-4 font-medium">
                    No spam, ever. Unsubscribe anytime.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Center - Phone Screenshot */}
            <div className="flex-1 flex justify-center pl-8 lg:pl-12 xl:pl-16">
              <img 
                src={wlScreenshot} 
                alt="Reading Tree App Screenshot" 
                className="w-56 sm:w-64 lg:w-72 xl:w-80 h-auto drop-shadow-2xl"
                style={{ imageRendering: 'crisp-edges' }}
              />
            </div>
          </div>
          
          {/* Right Side - Tree Book Stack */}
          <div className="hidden sm:block fixed right-8 lg:right-12 xl:right-16 top-1/2 transform -translate-y-1/2 z-20">
            <div className="flex flex-col items-end">
              <div className="w-56 sm:w-64 lg:w-72 xl:w-80 h-auto opacity-90 mt-16 lg:mt-24">
                <img 
                  src={wlTreeBookStack} 
                  alt="" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
      {/* Far Right Book Stack - Half visible, half out of view */}
      <div className="hidden sm:block fixed right-[-15%] top-3/4 transform -translate-y-1/2 z-20">
        <img 
          src={wlRightBookStack} 
          alt="" 
          className="w-[40vw] max-w-[28rem] h-auto opacity-100"
        />
      </div>
      
    </div>
  );
}

export default App;
