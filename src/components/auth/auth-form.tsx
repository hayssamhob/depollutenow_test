import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { signIn, signUp, handleRedirectResult } from "@/lib/firebase/auth";
import { toast } from "sonner";
import { isTeamMember } from "@/lib/firebase/team-members";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { validateAmplivoUsername } from "@/lib/amplivo/validate";
import { checkUsernameExists } from '@/lib/firebase/username';

const createAuthSchema = (isRegister: boolean) => z.object({
  firstName: isRegister ? z.string().min(2, "First name is required") : z.string().optional(),
  lastName: isRegister ? z.string().min(2, "Last name is required") : z.string().optional(),
  username: isRegister ? z.string().min(3, "Username is required") : z.string().optional(),
  dateOfBirth: isRegister
    ? z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)")
    : z.string().optional(),
  gender: isRegister
    ? z.enum(["Male", "Female"], { message: "Gender is required" })
    : z.enum(["Male", "Female"]).optional(),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  hasAmplivoAccount: isRegister ? z.boolean() : z.boolean().optional(),
  amplivoUsername: isRegister
    ? z.string().optional().refine(
        (val) => !val || val.length >= 3,
        "Amplivo username must be at least 3 characters"
      )
    : z.string().optional(),
  rememberMe: z.boolean().optional(),
});

type AuthFormData = z.infer<ReturnType<typeof createAuthSchema>>;

const Butterfly = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2C9.5 4.5 7.5 6.5 6 9C4.5 11.5 3.5 14.5 4 17C4.5 19.5 6.5 21.5 9 22C11.5 22.5 14.5 21.5 16 19C17.5 16.5 17.5 13.5 16 11C14.5 8.5 12.5 6.5 12 2ZM12 2C14.5 4.5 16.5 6.5 18 9C19.5 11.5 20.5 14.5 20 17C19.5 19.5 17.5 21.5 15 22C12.5 22.5 9.5 21.5 8 19C6.5 16.5 6.5 13.5 8 11C9.5 8.5 11.5 6.5 12 2Z" />
  </svg>
);

export function AuthForm() {
  const [searchParams] = useSearchParams();
  const isRegister = searchParams.get("mode") === "register";
  const [showPassword, setShowPassword] = useState(false);
  const [hasAmplivoAccount, setHasAmplivoAccount] = useState(false);
  const [amplivoUsername, setAmplivoUsername] = useState("");
  const [amplivoValidationStatus, setAmplivoValidationStatus] = useState<'idle' | 'loading' | 'valid' | 'invalid'>('idle');
  const [usernameValidationStatus, setUsernameValidationStatus] = useState<'idle' | 'loading' | 'valid' | 'invalid'>('idle');
  const [currentStep, setCurrentStep] = useState(isRegister ? 1 : 0);
  const navigate = useNavigate();

  const butterflyGifs = [
    "/images/butterflies/butterfly1.gif",  // Premier papillon
    "/images/butterflies/butterfly2.gif",  // Deuxième papillon
    "/images/butterflies/butterfly3.gif",  // Troisième papillon
    "/images/butterflies/butterfly4.gif"   // Quatrième papillon
  ];

  const butterflyPositions = [
    {
      startX: window.innerWidth + 100,  // Commence à droite
      endX: -100,  // Termine à gauche
      y: '20%',
      width: 80,
      height: 80,
      rotate: -10,
      duration: 25,
      delay: 0,
      gifIndex: 0,
      floatY: 40  // Amplitude du mouvement vertical
    },
    {
      startX: -100,  // Commence à gauche
      endX: window.innerWidth + 100,  // Termine à droite
      y: '40%',
      width: 70,
      height: 70,
      rotate: 10,
      duration: 28,
      delay: 7,
      gifIndex: 1,
      floatY: 30
    },
    {
      startX: window.innerWidth + 100,
      endX: -100,
      y: '65%',
      width: 90,
      height: 90,
      rotate: -15,
      duration: 30,
      delay: 14,
      gifIndex: 0,
      floatY: 50
    },
    {
      startX: -100,
      endX: window.innerWidth + 100,
      y: '85%',
      width: 75,
      height: 75,
      rotate: 12,
      duration: 27,
      delay: 21,
      gifIndex: 1,
      floatY: 35
    }
  ];

  const pageVariants = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  };

  const authSchema = createAuthSchema(isRegister);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      rememberMe: false,
      username: "",
      dateOfBirth: "",
      gender: undefined,
      hasAmplivoAccount: false,
      amplivoUsername: "",
    },
    mode: "onSubmit",
  });

  const watchHasAmplivoAccount = watch("hasAmplivoAccount");

  const handleAmplivoSubmit = async () => {
    if (!amplivoUsername.trim()) {
      toast.error("Please enter your Amplivo username");
      return;
    }

    setAmplivoValidationStatus('loading');
    const loadingToast = toast.loading("Verifying Amplivo username...");

    try {
      const { exists, error } = await validateAmplivoUsername(amplivoUsername.trim());

      // Dismiss loading toast
      toast.dismiss(loadingToast);

      if (error) {
        console.error('Validation error:', error);
        toast.error(error);
        setAmplivoValidationStatus('idle');
        return;
      }

      if (!exists) {
        setAmplivoValidationStatus('invalid');
        toast.error("This Amplivo Username does not exist. Please double check your input and try again.");
        return;
      }

      // Username exists, proceed to next step
      setAmplivoValidationStatus('valid');
      setCurrentStep(3);
      toast.success("Amplivo username verified!");
    } catch (error) {
      // Dismiss loading toast
      toast.dismiss(loadingToast);

      console.error('Submission error:', error);
      toast.error("Failed to verify Amplivo username. Please try again.");
      setAmplivoValidationStatus('idle');
    }
  };

  const handleUsernameValidation = async (username: string) => {
    if (!username.trim()) {
      return;
    }

    setUsernameValidationStatus('loading');

    try {
      const exists = await checkUsernameExists(username.trim());

      if (exists) {
        setUsernameValidationStatus('invalid');
        toast.error("This username is already taken. Please choose another one.");
        return false;
      }

      setUsernameValidationStatus('valid');
      return true;
    } catch (error) {
      console.error('Username validation error:', error);
      toast.error("Failed to validate username. Please try again.");
      setUsernameValidationStatus('idle');
      return false;
    }
  };

  const onSubmit = async (data: AuthFormData) => {
    try {
      if (isRegister) {
        // Validate username first
        const username = data.username || "";
        const usernameValid = await handleUsernameValidation(username);
        if (!usernameValid) {
          return;
        }

        const displayName = `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim();
        let hasLowFees = false;

        // Check if user is a team member if they have an Amplivo account
        if (data.hasAmplivoAccount && data.amplivoUsername) {
          hasLowFees = await isTeamMember(data.email, data.amplivoUsername);
        }

        const additionalInfo = {
          username: data.username,
          dateOfBirth: data.dateOfBirth,
          gender: data.gender,
          hasAmplivoAccount: data.hasAmplivoAccount,
          amplivoUsername: data.amplivoUsername,
          hasLowFees,
        };

        await signUp(data.email, data.password, displayName, additionalInfo);

        // Show appropriate welcome message based on team membership
        if (hasLowFees) {
          toast.success("Welcome to the team! You've been granted the special 10% rate.");
        } else if (data.hasAmplivoAccount) {
          toast.success("Welcome! As an Amplivo member, you'll have a 15% rate.");
        } else {
          toast.success("Welcome to Depollute.Now!");
        }

        navigate("/dashboard");
      } else {
        console.log('Signing in with:', { email: data.email, rememberMe: data.rememberMe });
        await signIn(data.email, data.password, data.rememberMe);
        console.log('Sign in successful');

        // Get redirect URL from query params or default to dashboard
        const redirectParam = searchParams.get('redirect');
      let redirect = '/dashboard';

      if (redirectParam) {
        // Decode the URL and extract the actual redirect path
        const decodedUrl = decodeURIComponent(redirectParam);
        // If the decoded URL is itself a redirect to auth, extract its redirect parameter
        if (decodedUrl.startsWith('/auth?redirect=')) {
          redirect = decodeURIComponent(new URLSearchParams(decodedUrl.split('?')[1]).get('redirect') || '');
        } else {
          redirect = decodedUrl;
        }
      }

      console.log('Navigating to:', redirect);
      navigate(redirect);

        // Envoyer les données au webhook après la navigation
        try {
          await fetch(
            "https://webhook.latenode.com/17307/prod/sing_up_form",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(data),
            }
          );
          console.log("Data sent to webhook successfully");
        } catch (webhookError) {
          console.error("Error sending data to webhook:", webhookError);
          // Ne pas bloquer la navigation si le webhook échoue
        }
      }
    } catch (error: any) {
      console.error("Authentication error:", error);
      toast.error(error.message || "An error occurred. Please try again.");
    }
  };

  const onError = (errors: any) => {
    console.error('Form validation errors:', errors);
  };

  // If not registering, show normal login form
  if (!isRegister) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative w-full overflow-hidden">
        <div className="w-full max-w-4xl relative">
          <div className="w-full max-w-md p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700/50 backdrop-blur-xl relative z-20 bg-white bg-opacity-10 p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Login to DepolluteNow</h2>
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50"
              />
              <Button className="w-full bg-green-500 hover:bg-green-600">
                Login
              </Button>
            </form>
            <p className="mt-4 text-center text-gray-400">
              Don't have an account?{" "}
              <Link to="/auth?mode=register" className="text-green-400 hover:text-green-300">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative w-full overflow-hidden">
      {/* Container pour centrer le contenu */}
      <div className="w-full max-w-4xl relative">
        {/* Contenu du formulaire */}
        <div className="relative bg-gray-800/90 p-8 rounded-lg backdrop-blur-sm shadow-xl z-10">
          {/* Floating Butterfly */}
          {/* <motion.div
            className="absolute top-10 right-10"
            variants={butterflyVariants}
            animate="animate"
          >
            <Bug className="w-6 h-6 text-green-400" />
          </motion.div> */}

          {/* DepolluteNow Logo and Taglines */}
          <div className="flex flex-col items-center space-y-6 mb-12">
            <motion.img
              src="/images/depollute-logo-512.png"
              alt="DepolluteNow Logo"
              className="h-32 w-auto mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            <motion.div
              className="text-center space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-white">
                The <span className="text-green-400">TIME</span> to <span className="text-green-400">DEPOLLUTE</span> is <span className="text-green-400">NOW!</span>
              </h2>
              <p className="text-gray-400">
                Let's get you started on your journey to a cleaner future
              </p>
            </motion.div>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex justify-between relative">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className="flex flex-col items-center relative z-10"
                >
                  <motion.div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                      currentStep >= step
                        ? "border-green-500 bg-green-500/20"
                        : "border-gray-600 bg-gray-700"
                    }`}
                    initial={false}
                    animate={{
                      scale: currentStep === step ? [1, 1.1, 1] : 1,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <span className="text-sm font-medium text-white">{step}</span>
                  </motion.div>
                  <span className="mt-2 text-xs text-gray-400">
                    {step === 1 ? "Start" : step === 2 ? "Verify" : "Complete"}
                  </span>
                </div>
              ))}
              {/* Progress line */}
              <div className="absolute top-5 left-0 w-full h-[2px] bg-gray-700">
                <motion.div
                  className="h-full bg-green-500"
                  initial={{ width: "0%" }}
                  animate={{
                    width: currentStep === 1 ? "0%" : currentStep === 2 ? "50%" : "100%"
                  }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <div className="space-y-4">
                  <motion.div
                    className="p-4 rounded-xl bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-500/20 cursor-pointer hover:bg-green-500/20 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setHasAmplivoAccount(true);
                      setCurrentStep(2);
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                      <div>
                        <h3 className="font-medium text-white">I ALREADY have an Amplivo Account</h3>
                        <p className="text-sm text-gray-400">Connect with your existing Amplivo account</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/20 cursor-pointer hover:bg-blue-500/20 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setHasAmplivoAccount(false);
                      setCurrentStep(2);
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <ArrowRight className="w-6 h-6 text-blue-500" />
                      <div>
                        <h3 className="font-medium text-white">Create a new account</h3>
                        <p className="text-sm text-gray-400">Start fresh with a new account</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                {hasAmplivoAccount ? (
                  <div className="space-y-4">
                    <div className="text-center mb-6">
                      <img
                        src="https://amplivo.com/images/logo21/logo-am-21-white.svg"
                        alt="Amplivo Logo"
                        className="h-16 w-auto mx-auto mb-4"
                      />
                      <h2 className="text-2xl font-bold text-white">Connect your Amplivo Account</h2>
                      <p className="text-gray-400">Enter your Amplivo username to continue</p>
                    </div>
                    <div className="space-y-4">
                      <div className="relative">
                        <input
                          type="text"
                          value={amplivoUsername}
                          onChange={(e) => setAmplivoUsername(e.target.value)}
                          placeholder="Amplivo Username"
                          className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50"
                        />
                      </div>
                      <div className="flex justify-between">
                        <Button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className="flex items-center space-x-2 text-gray-400 hover:text-white"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Back</span>
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setCurrentStep(3)}
                          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2"
                        >
                          <span>Continue</span>
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold text-white">Create Your Account</h2>
                      <p className="text-gray-400">Fill in your details to get started</p>
                    </div>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="First Name"
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50"
                      />
                      <input
                        type="text"
                        placeholder="Last Name"
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50"
                      />
                      <div className="flex justify-between">
                        <Button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className="flex items-center space-x-2 text-gray-400 hover:text-white"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Back</span>
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setCurrentStep(3)}
                          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2"
                        >
                          <span>Continue</span>
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <div className="text-center">
                  <div className="inline-block p-3 rounded-full bg-green-500/20 mb-4">
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Almost Done!</h2>
                  <p className="text-gray-400">Just a few more steps to complete your registration</p>
                </div>
                <div className="space-y-4">
                  <input
                    type="password"
                    placeholder="Create Password"
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50"
                  />
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50"
                  />
                  <div className="flex justify-between">
                    <Button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="flex items-center space-x-2 text-gray-400 hover:text-white"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </Button>
                    <Button
                      type="button"
                      className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2"
                    >
                      <span>Complete</span>
                      <CheckCircle2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Papillons */}
        {butterflyPositions.map((position, index) => {
          const imageUrl = butterflyGifs[position.gifIndex];
          return (
            <motion.img
              key={index}
              src={imageUrl}
              alt="Butterfly animation"
              style={{
                position: 'absolute',
                width: position.width,
                height: position.height,
                top: position.y,
                rotate: `${position.rotate}deg`,
                zIndex: 9999,
                objectFit: 'contain'
              }}
              initial={{
                x: position.startX,
                y: position.y
              }}
              animate={{
                x: position.endX,
                y: [
                  position.y,  // Position initiale
                  `calc(${position.y} - ${position.floatY}px)`,  // Monte
                  position.y,  // Revient
                  `calc(${position.y} + ${position.floatY}px)`,  // Descend
                  position.y   // Revient
                ],
                rotate: [
                  position.rotate - 5,
                  position.rotate + 5,
                  position.rotate - 3,
                  position.rotate + 3,
                  position.rotate
                ]
              }}
              transition={{
                x: {
                  duration: position.duration,
                  delay: position.delay,
                  repeat: Infinity,
                  ease: "linear"
                },
                y: {
                  duration: position.duration / 3,
                  delay: position.delay,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotate: {
                  duration: position.duration / 4,
                  delay: position.delay,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
