"use client";

import { useEffect, useState } from "react";

export default function AnimatedApologyText() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Premium Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-rose-50 to-purple-50" />

      {/* Soft blur circles for depth */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-gradient-to-br from-rose-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      {/* Animated Hearts Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${i * 0.15}s`,
            }}
          >
            <svg
              width={40 + Math.random() * 40}
              height={40 + Math.random() * 40}
              viewBox="0 0 60 60"
              fill="none"
              className="opacity-15 hover:opacity-30 transition-opacity duration-300"
            >
              <defs>
                <linearGradient
                  id={`gradient-${i}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor={
                      i % 4 === 0
                        ? "#ec4899"
                        : i % 4 === 1
                        ? "#f43f5e"
                        : i % 4 === 2
                        ? "#a855f7"
                        : "#db2777"
                    }
                  />
                  <stop
                    offset="100%"
                    stopColor={
                      i % 4 === 0
                        ? "#f43f5e"
                        : i % 4 === 1
                        ? "#a855f7"
                        : i % 4 === 2
                        ? "#db2777"
                        : "#ec4899"
                    }
                  />
                </linearGradient>
              </defs>
              <path
                d="M30 50C30 50 5 35 5 20C5 12 10 5 15 5C20 5 25 10 30 15C35 10 40 5 45 5C50 5 55 12 55 20C55 35 30 50 30 50Z"
                fill={`url(#gradient-${i})`}
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4">
        <div className="space-y-8">
          {/* Animated Text with Premium Font */}
          <div className="space-y-6">
            <h1
              className={`text-7xl md:text-8xl font-serif font-bold transition-all duration-1000 tracking-tight ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{
                background:
                  "linear-gradient(135deg, #ec4899 0%, #f43f5e 25%, #a855f7 50%, #ec4899 75%, #f43f5e 100%)",
                backgroundSize: "200% 200%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: isVisible
                  ? "gradient-shift 8s ease infinite"
                  : "none",
                letterSpacing: "-0.02em",
              }}
            >
              Sorry na
            </h1>
            <p
              className={`text-6xl md:text-7xl font-serif font-bold transition-all duration-1000 delay-300 tracking-tight ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{
                background:
                  "linear-gradient(135deg, #a855f7 0%, #ec4899 25%, #f43f5e 50%, #a855f7 75%, #ec4899 100%)",
                backgroundSize: "200% 200%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: isVisible
                  ? "gradient-shift 8s ease infinite 0.3s"
                  : "none",
                letterSpacing: "-0.02em",
              }}
            >
              Preeti
            </p>
          </div>

          {/* Decorative Hearts */}
          <div className="flex justify-center gap-6 mt-12">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`transition-all duration-1000 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"
                }`}
                style={{
                  transitionDelay: `${500 + i * 200}ms`,
                }}
              >
                <svg
                  width="50"
                  height="50"
                  viewBox="0 0 60 60"
                  fill="none"
                  className="animate-pulse"
                >
                  <defs>
                    <linearGradient
                      id={`heart-${i}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor={
                          i === 0 ? "#ec4899" : i === 1 ? "#f43f5e" : "#a855f7"
                        }
                      />
                      <stop
                        offset="100%"
                        stopColor={
                          i === 0 ? "#f43f5e" : i === 1 ? "#a855f7" : "#ec4899"
                        }
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d="M30 50C30 50 5 35 5 20C5 12 10 5 15 5C20 5 25 10 30 15C35 10 40 5 45 5C50 5 55 12 55 20C55 35 30 50 30 50Z"
                    fill={`url(#heart-${i})`}
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-40px) rotate(15deg);
          }
        }

        @keyframes gradient-shift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
