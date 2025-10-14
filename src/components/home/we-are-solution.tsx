import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, HandCoins, HeartHandshake, TrendingUp, Bitcoin, Sprout } from "lucide-react";

export function WeAreSolutionSection() {
  return (
    <section id="manifesto" className="relative py-12 bg-white">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[80%] rounded-full blur-3xl opacity-20 bg-green-300" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Manifesto Header Section - Outside Video */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <div className="flex justify-center mb-6">
            <img
              src="/images/depollute-logo-512.png"
              alt="Depollute Now Logo"
              className="h-36 md:h-16 w-auto"
              loading="lazy"
            />
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900">
            The Depollute Now Manifesto
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            While governments are still debating the UN Global Plastic Treaty,
            We{" "}
            <b className="text-gray-800">
              — Citizens, Entrepreneurs, Families, and Changemakers —
            </b>{" "}
            have decided not to wait.
          </p>

          <p className="mt-6 text-xl md:text-2xl text-gray-800 max-w-3xl mx-auto">
            No, we don't need to wait for Nations to agree to start cleaning up
            our
            <span className="text-red-500 font-bold"> Planet.</span> We can take
            it on Ourselves{" "}
            <span className="text-emerald-600 font-bold">NOW</span> while we
            generate real <span className="text-sky-600 font-bold">Wealth</span>
            .
          </p>
        </motion.div>
        {/* Video Section - Only Civil Society Content (full-bleed) */}
        <div className="relative w-screen -ml-[50vw] -mr-[50vw] left-1/2 right-1/2 h-[70vh] overflow-hidden mb-14">
          {/* Video background */}
          <div className="absolute inset-0 w-full h-full z-0">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-0"
            >
              <source src="/videos/trash-to-cash-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {/* Top gradient - using exact CSS variable format */}
            <div
              className="absolute top-0 left-0 w-full h-[15%] z-10 pointer-events-none"
              style={
                {
                  "--tw-gradient-from":
                    "#fff var(--tw-gradient-from-position, 0%)",
                  "--tw-gradient-to":
                    "rgb(255 255 255 / 0) var(--tw-gradient-to-position, 100%)",
                  "--tw-gradient-stops":
                    "var(--tw-gradient-from), var(--tw-gradient-to)",
                  backgroundImage:
                    "linear-gradient(to bottom, var(--tw-gradient-stops))",
                } as React.CSSProperties
              }
            />
            {/* Bottom gradient - extended blend from video into white background */}
            <div className="absolute bottom-0 left-0 w-full h-[10%] bg-gradient-to-t from-white from-0% via-white/80 via-60% to-transparent to-100% z-10 pointer-events-none" />
          </div>

          {/* Text content over video */}
          <div className="relative z-20 h-full flex flex-col items-center justify-start px-4 pt-8 pb-4">
            {/* Civil Society section */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative overflow-visible" style={{ zIndex: 10 }}>
                {/* Main Text */}
                <div className="relative z-20">
                  <h3
                    className="text-3xl md:text-4xl font-bold text-yellow-400"
                    style={{
                      textShadow:
                        "0 0 10px rgba(71, 174, 253, 0.8), 0 0 30px rgba(253, 224, 71, 0.6), 0 0 5px rgba(0,0,0,0.5)",
                      filter:
                        "drop-shadow(0 0 1pxCivil rgba(253, 224, 71, 0.8))",
                    }}
                  >
                    We Can Be the Change the World Needs —{" "}
                    <span
                      className="text-black text-5xl"
                      style={{
                        textShadow:
                          "0 0 15px rgba(255, 255, 255, 0.9), 0 0 30px rgba(255, 255, 255, 0.8)",
                        filter: "drop-shadow(0 0 5px rgba(255, 255, 255, 0.5))",
                      }}
                    >
                      Now!
                    </span>
                  </h3>
                </div>
                {/* Mirrored Text with Reflection Effect */}
                <div
                  className="absolute left-0 right-0 top-[70%] overflow-hidden"
                  style={{
                    transform: "scaleY(-1.2) translateY(-1px)",
                    zIndex: 5,
                  }}
                >
                  <div
                    className="text-3xl md:text-4xl font-bold text-yellow-400/60 text-center"
                    style={{
                      textShadow: "0 0 10px rgba(253, 224, 71, 0.6)",
                      filter: "blur(0.5px)",
                      transform: "scaleY(0.6) translateY(10px)",
                      transformOrigin: "top center",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 80%)",
                      maskImage:
                        "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 80%)",
                      height: "100%",
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "center",
                    }}
                  >
                    We Can Be the Change the World Needs —{" "}
                    <span
                      className="text-black/30"
                      style={{ fontSize: "1.3em" }}
                    >
                      Now!
                    </span>
                  </div>
                </div>
                <div className="h-8"></div>{" "}
                {/* This creates space after the reflection */}
              </div>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              className="text-4xl md:text-6xl font-bold text-white mb-8 text-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.span
                className="block text-6xl text-green-400 text-shadow-lg glow-green"
                style={{
                  textShadow:
                    "0 0 30px rgba(74, 222, 128, 0.9), 0 0 60px rgba(74, 222, 128, 0.6), 1.5px 1.5px 3px rgba(0,0,0,0.6), -0.75px -0.75px 0 rgba(0,0,0,0.3), 0.75px -0.75px 0 rgba(0,0,0,0.3), -0.75px 0.75px 0 rgba(0,0,0,0.3), 0.75px 0.75px 0 rgba(0,0,0,0.3)",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                We can
              </motion.span>
              <motion.span
                className="block text-7xl mt-4 text-yellow-400 glow-yellow"
                style={{
                  textShadow:
                    "0 0 30px rgba(250, 204, 21, 0.9), 0 0 60px rgba(250, 204, 21, 0.6), 1.5px 1.5px 3px rgba(0,0,0,0.6), -0.75px -0.75px 0 rgba(0,0,0,0.3), 0.75px -0.75px 0 rgba(0,0,0,0.3), -0.75px 0.75px 0 rgba(0,0,0,0.3), 0.75px 0.75px 0 rgba(0,0,0,0.3)",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                cash out
              </motion.span>
              <motion.span
                className="block text-8xl mt-2 text-blue-400 glow-blue"
                style={{
                  textShadow:
                    "0 0 30px rgba(96, 165, 250, 0.9), 0 0 60px rgba(96, 165, 250, 0.6), 1.5px 1.5px 3px rgba(0,0,0,0.6), -0.5px -0.5px 0 rgba(0,0,0,0.3), 0.5px -0.5px 0 rgba(0,0,0,0.3), -0.5px 0.5px 0 rgba(0,0,0,0.3), 0px 0.5px 0 rgba(0,0,0,0.3)",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                on trash
              </motion.span>
              <motion.span
                className="block mt-4 now-text leading-none tracking-tight whitespace-nowrap text-[clamp(5rem,10vw,11rem)] md:text-[clamp(7rem,12vw,13rem)] text-yellow-400 glow-yellow"
                style={{
                  textShadow:
                    "0 0 40px rgba(250, 204, 21, 1), 0 0 80px rgba(250, 204, 21, 0.7), 0 0 120px rgba(250, 204, 21, 0.4), 2px 2px 4px rgba(0,0,0,0.7), -1px -1px 0 rgba(0,0,0,0.4), 0.5px -1px 0 rgba(0,0,0,0.4), -1px 1px 0 rgba(0,0,0,0.4), 0px 1px 0 rgba(0,0,0,0.4)",
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8, type: "spring" }}
              >
                NOW!
              </motion.span>
            </motion.h1>
          </div>
        </div>
        
        {/* Top horizontal line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-12"></div>
        
        {/* Join Us Section */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-5xl mx-auto px-4">
          <p className="text-2xl md:text-3xl text-black/70 text-center md:text-left flex-1">
            Join us in creating real change through collective action and
            innovation.
          </p>
          <div className="flex-shrink-0">
            <a href="#presentation">
              <Button
                size="lg"
                className="min-w-[200px] bg-green-600 hover:bg-green-700 text-white transition-colors"
              >
                Join the Movement
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
        </div>
        
        {/* Bottom horizontal line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mt-12 mb-0"></div>
        <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: value proposition */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100"
          >
            <div className="mb-6">
              <img 
                src="/images/civil-society.jpg" 
                alt="Civil Society in Action" 
                className="w-full h-auto rounded-xl shadow-md object-cover max-h-64"
              />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
              Civil Society Can Act — Now!
            </h3>
            <p className="mt-4 text-gray-700 leading-relaxed">
              At Depollute Now!, we believe <b>civil society has the power to act
              NOW.</b> Through our transparent, measurable, and profitable model,
              we’ve turned <b>plastic waste removal into an opportunity</b> that
              empowers everyone to not only <b>be part of the Solution</b> but to also
              <b>build real transgenerational Wealth</b> - all starting today with
              waste.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-emerald-200/60 bg-emerald-50 p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-emerald-100 p-3">
                    <HandCoins className="h-10 w-10 text-emerald-600" />
                  </div>
                </div>
                <p className="text-emerald-700 font-medium">
                  Each action, each Plastic Neutrality Package (PNP)
                  purchased, directly funds real plastic waste removal from
                  the environment.
                </p>
              </div>
              <div className="rounded-2xl border border-sky-200/60 bg-sky-50 p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-sky-100 p-3">
                    <Bitcoin className="h-10 w-10 text-sky-600" />
                  </div>
                </div>
                <p className="text-sky-700 font-medium">
                  Generates original CSR credits that prove impact — recorded
                  on the Ethereum blockchain for full transparency, security,
                  and accountability.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200/60 bg-amber-50 p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-amber-100 p-3">
                    <HeartHandshake className="h-10 w-10 text-amber-600" />
                  </div>
                </div>
                <p className="text-amber-700 font-medium">
                  This is not charity. It's shared Responsibility.
                </p>
              </div>
              <div className="rounded-2xl border border-indigo-200/60 bg-indigo-50 p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-indigo-100 p-3">
                    <Sprout className="h-10 w-10 text-indigo-600" />
                  </div>
                </div>
                <p className="text-indigo-700 font-medium">
                  And most importantly, it's shared Prosperity for all of
                  Humanity.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: vision bullets */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-gradient-to-br from-green-900 via-green-800 to-green-900 rounded-2xl p-6 md:p-8 shadow-2xl"
          >
            <div className="flex justify-center mb-6">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-lg">
                <img 
                  src="/images/grow-together.jpg" 
                  alt="growing Together" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <h4 className="text-xl font-semibold text-white/90 text-center">
              We're building a world where:
            </h4>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white text-sm font-bold">
                  1
                </span>
                <span className="text-white/90">
                  The concept of “trash” becomes obsolete.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-white text-sm font-bold">
                  2
                </span>
                <span className="text-white/90">
                  Companies are held accountable through Corporate Societal
                  Responsibility (CSR).
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-white text-sm font-bold">
                  3
                </span>
                <span className="text-white/90">
                  Every person can benefit by being part of the Solution.
                </span>
              </li>
            </ul>
            <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5 text-white/90">
              <p>
                We are no longer waiting for governments to act. We are
                organizing, innovating, and acting — Together — through
                Heart-centered Business.
              </p>
              <p className="mt-3 text-emerald-300 font-semibold text-center">
                💚 We ARE the Solution.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
