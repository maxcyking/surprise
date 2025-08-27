'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Gift, Heart, Sparkles, Cake, PartyPopper, Wind, Scissors } from 'lucide-react';

export default function BirthdaySurprise() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [step, setStep] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [showCakeButton, setShowCakeButton] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);
  const [showKnife, setShowKnife] = useState(false);

  const surpriseSteps = [
    "Click the gift to start the surprise! 🎁",
    "Happy Birthday! �",
    "Hope your day is filled with joy! ✨",
    "Make a wish! 🕯️",
    "Celebrate! 🎊"
  ];

  const handleGiftClick = () => {
    setShowSurprise(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const nextStep = () => {
    if (step < surpriseSteps.length - 1) {
      setStep(step + 1);
    }
  };

  const blowCandles = () => {
    setCandlesLit(false);
    setTimeout(() => {
      setShowCakeButton(true);
    }, 1500);
  };

  const cutCake = () => {
    setShowKnife(true);
    setTimeout(() => {
      setCakeCut(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 overflow-hidden relative">
      {/* Simple Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 50 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'][i % 5],
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ 
                scale: 1, 
                opacity: 0,
                y: Math.random() * 500 + 200,
                x: (Math.random() - 0.5) * 200
              }}
              transition={{ duration: 3, ease: "easeOut" }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        <AnimatePresence mode="wait">
          {!showSurprise ? (
            <motion.div
              key="initial"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center"
            >
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="mb-8"
              >
                <Gift
                  size={120}
                  className="text-yellow-400 cursor-pointer hover:text-yellow-300 transition-colors mx-auto"
                  onClick={handleGiftClick}
                />
              </motion.div>

              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-4xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
              >
                Special Surprise Awaits!
              </motion.h1>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-xl text-gray-300 mb-8"
              >
                Click the gift above to reveal your birthday surprise! 🎁
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <Button
                  onClick={handleGiftClick}
                  size="lg"
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Sparkles className="mr-2" size={20} />
                  Open Surprise
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="surprise"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center max-w-4xl w-full"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="order-2 lg:order-1">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
                    className="mb-6"
                  >
                    <Badge variant="secondary" className="mb-4 text-lg px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                      <PartyPopper className="mr-2" size={16} />
                      Birthday Celebration
                    </Badge>
                  </motion.div>

                  <motion.h1
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="text-5xl md:text-7xl font-bold text-white mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent"
                  >
                    Happy Birthday!
                  </motion.h1>

                  <motion.p
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="text-xl text-gray-300 mb-8 leading-relaxed"
                  >
                    {surpriseSteps[step]}
                  </motion.p>

                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                    className="flex flex-wrap gap-4 justify-center"
                  >
                    <Button
                      onClick={nextStep}
                      disabled={step >= surpriseSteps.length - 1}
                      className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      <Heart className="mr-2" size={16} />
                      Continue Surprise
                    </Button>

                    <Button
                      onClick={() => {
                        setShowConfetti(true);
                        setTimeout(() => setShowConfetti(false), 3000);
                      }}
                      variant="outline"
                      className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      <Cake className="mr-2" size={16} />
                      More Confetti!
                    </Button>
                  </motion.div>
                </div>

                <div className="order-1 lg:order-2">
                  <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
                    <CardContent className="p-6">
                      {/* Simple Birthday Scene */}
                      <div className="w-full h-96 flex flex-col items-center justify-center bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-lg relative overflow-hidden">
                        {/* Background Stars */}
                        <div className="absolute inset-0">
                          {Array.from({ length: 20 }, (_, i) => (
                            <motion.div
                              key={i}
                              className="absolute w-1 h-1 bg-yellow-400 rounded-full"
                              style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                              }}
                              animate={{
                                opacity: [0.3, 1, 0.3],
                                scale: [1, 1.2, 1],
                              }}
                              transition={{
                                duration: 2 + Math.random() * 2,
                                repeat: Infinity,
                                delay: Math.random() * 2,
                              }}
                            />
                          ))}
                        </div>

                        {/* Main Scene Container */}
                        <div className="relative z-10 flex items-center justify-center space-x-8 mb-8">
                          {/* Birthday Cake */}
                          <motion.div
                            className="relative"
                            animate={{
                              rotate: [0, 2, -2, 0],
                            }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          >
                            {/* Cake Base */}
                            <div className="w-24 h-12 bg-gradient-to-b from-amber-700 to-amber-900 rounded-lg relative">
                              {/* Cake Top */}
                              <div className="absolute -top-3 left-1 right-1 h-6 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-lg border-2 border-yellow-300"></div>
                              
                              {/* Cake Cut Animation */}
                              <AnimatePresence>
                                {cakeCut && (
                                  <motion.div
                                    className="absolute top-0 left-1/2 w-0.5 h-full bg-gray-400 z-10"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "100%", opacity: 1 }}
                                    transition={{ duration: 1, ease: "easeInOut" }}
                                  />
                                )}
                              </AnimatePresence>
                              
                              {/* Candles */}
                              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
                                {Array.from({ length: 3 }, (_, i) => (
                                  <div key={i} className="relative">
                                    <div className="w-1 h-4 bg-yellow-400 rounded-sm"></div>
                                    <AnimatePresence>
                                      {candlesLit && (
                                        <motion.div
                                          className="absolute -top-1 left-1/2 transform -translate-x-1/2"
                                          exit={{ 
                                            scale: 0, 
                                            opacity: 0,
                                            y: -10,
                                          }}
                                          transition={{ 
                                            duration: 0.5,
                                            delay: i * 0.2,
                                            ease: "easeOut"
                                          }}
                                        >
                                          {/* Flame */}
                                          <motion.div
                                            className="w-2 h-3 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 rounded-full relative"
                                            animate={{
                                              scale: [1, 1.2, 1],
                                              opacity: [0.8, 1, 0.8],
                                            }}
                                            transition={{
                                              duration: 0.8,
                                              repeat: Infinity,
                                              delay: i * 0.2,
                                            }}
                                          >
                                            {/* Glow Effect */}
                                            <div className="absolute inset-0 bg-yellow-300 rounded-full blur-sm opacity-60 animate-pulse"></div>
                                          </motion.div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                    
                                    {/* Smoke after blowing */}
                                    <AnimatePresence>
                                      {!candlesLit && (
                                        <motion.div
                                          className="absolute -top-2 left-1/2 transform -translate-x-1/2"
                                          initial={{ opacity: 0, scale: 0 }}
                                          animate={{ 
                                            opacity: [0, 0.6, 0],
                                            scale: [0, 1, 1.5],
                                            y: [0, -20, -40]
                                          }}
                                          transition={{ 
                                            duration: 2,
                                            delay: i * 0.3,
                                            ease: "easeOut"
                                          }}
                                        >
                                          <div className="w-1 h-1 bg-gray-400 rounded-full opacity-60"></div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>

                          {/* Floating Balloon */}
                          <motion.div
                            className="relative"
                            animate={{
                              y: [0, -10, 0],
                              rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          >
                            <div className="w-12 h-16 bg-gradient-to-b from-pink-400 to-pink-600 rounded-full relative">
                              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-px h-8 bg-gray-600"></div>
                              <motion.div
                                className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full opacity-60"
                                animate={{
                                  scale: [1, 1.1, 1],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                }}
                              />
                            </div>
                          </motion.div>

                          {/* Animated Knife */}
                          <AnimatePresence>
                            {showKnife && (
                              <motion.div
                                className="absolute top-0 left-1/2 transform -translate-x-1/2 z-20"
                                initial={{ 
                                  x: -100, 
                                  y: -50, 
                                  rotate: -45,
                                  opacity: 0 
                                }}
                                animate={{ 
                                  x: 0, 
                                  y: 20, 
                                  rotate: 0,
                                  opacity: 1 
                                }}
                                transition={{ 
                                  duration: 1.5,
                                  ease: "easeInOut"
                                }}
                              >
                                <div className="relative">
                                  {/* Knife Handle */}
                                  <div className="w-1 h-6 bg-amber-800 rounded-sm"></div>
                                  {/* Knife Blade */}
                                  <div className="w-8 h-1 bg-gradient-to-r from-gray-300 to-gray-500 rounded-sm -mt-0.5 ml-1"></div>
                                  {/* Blade Shine */}
                                  <motion.div
                                    className="absolute top-0 right-0 w-2 h-0.5 bg-white opacity-60 rounded-sm"
                                    animate={{
                                      opacity: [0.6, 1, 0.6],
                                    }}
                                    transition={{
                                      duration: 1,
                                      repeat: Infinity,
                                    }}
                                  />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Interactive Buttons */}
                        <div className="relative z-20 flex flex-col items-center space-y-4">
                          <AnimatePresence>
                            {candlesLit && (
                              <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                              >
                                <Button
                                  onClick={blowCandles}
                                  className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white font-semibold py-2 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                                >
                                  <Wind className="mr-2" size={16} />
                                  Blow Candles
                                </Button>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <AnimatePresence>
                            {showCakeButton && !cakeCut && (
                              <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                              >
                                <Button
                                  onClick={cutCake}
                                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-2 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                                >
                                  <Scissors className="mr-2" size={16} />
                                  Cut the Cake
                                </Button>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <AnimatePresence>
                            {cakeCut && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, type: "spring" }}
                                className="text-center"
                              >
                                <motion.h3
                                  className="text-xl font-bold text-yellow-400 mb-1"
                                  animate={{
                                    scale: [1, 1.1, 1],
                                  }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  }}
                                >
                                  🎉 Cake Cut! Enjoy! 🎉
                                </motion.h3>
                                <p className="text-gray-300 text-sm">Hope your birthday is as sweet as this cake!</p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Instructions */}
                        <AnimatePresence>
                          {candlesLit && (
                            <motion.div
                              className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-center"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ delay: 1, duration: 0.8 }}
                            >
                              <p className="text-gray-300 text-xs">🎂 Make a wish and blow out the candles! 🎂</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}