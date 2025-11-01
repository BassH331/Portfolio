import React from 'react'

const CartoonElements = () => {
  return (
    <>
      {/* Floating Code Symbols */}
      <div className="fixed top-20 left-10 text-cartoon-blue text-4xl animate-float opacity-20 pointer-events-none z-0">
        {'{}'}
      </div>
      <div className="fixed top-40 right-20 text-cartoon-green text-3xl animate-bounce-slow opacity-20 pointer-events-none z-0" style={{ animationDelay: '1s' }}>
        {'</>'}
      </div>
      <div className="fixed bottom-40 left-20 text-cartoon-orange text-5xl animate-wiggle opacity-20 pointer-events-none z-0" style={{ animationDelay: '2s' }}>
        {'()'}
      </div>
      <div className="fixed bottom-20 right-10 text-cartoon-pink text-3xl animate-pulse-color opacity-20 pointer-events-none z-0" style={{ animationDelay: '3s' }}>
        {'[]'}
      </div>
      
      {/* Cartoon Robot Face */}
      <div className="fixed top-1/2 right-5 transform -translate-y-1/2 opacity-10 pointer-events-none z-0">
        <div className="relative w-16 h-16">
          {/* Robot Head */}
          <div className="w-16 h-16 bg-cartoon-cyan rounded-lg animate-wiggle">
            {/* Eyes */}
            <div className="flex justify-center items-center pt-2 space-x-2">
              <div className="w-2 h-2 bg-cartoon-yellow rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-cartoon-yellow rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
            {/* Mouth */}
            <div className="flex justify-center mt-2">
              <div className="w-6 h-1 bg-cartoon-green rounded-full"></div>
            </div>
          </div>
          {/* Antenna */}
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0.5 h-3 bg-cartoon-purple"></div>
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-cartoon-red rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Floating Geometric Shapes */}
      <div className="fixed top-1/3 left-5 w-8 h-8 bg-cartoon-lime rotate-45 animate-float opacity-15 pointer-events-none z-0"></div>
      <div className="fixed bottom-1/3 right-1/4 w-6 h-6 bg-cartoon-indigo rounded-full animate-bounce-slow opacity-15 pointer-events-none z-0" style={{ animationDelay: '1.5s' }}></div>
      <div className="fixed top-2/3 left-1/3 w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-cartoon-red animate-wiggle opacity-15 pointer-events-none z-0" style={{ animationDelay: '2.5s' }}></div>
    </>
  )
}

export default CartoonElements
