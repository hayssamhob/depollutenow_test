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

interface AuthFormProps {
  mode?: 'login' | 'register';
}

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

export function AuthForm({ mode }: AuthFormProps) {
  const [searchParams] = useSearchParams();
  const isRegister = mode === 'register' || searchParams.get("mode") === "register";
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
        const usernameValid = await handleUsernameValidation(data.username);
        if (!usernameValid) {
          return;
        }

        const displayName = `${data.firstName || ""} ${data.lastName || ""}`.trim();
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

        // Déplacer la navigation avant la requête webhook
        navigate("/dashboard");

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
      <div className="min-h-screen relative flex flex-col items-center justify-center p-4">
        {/* Video Background with Overlay */}
        <div className="fixed inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://www.hayssamhoballah.com/depollute/plastic-wave-1080.mp4" type="video/mp4" />
            <source src="https://www.hayssamhoballah.com/depollute/plastic-wave-720.mp4" type="video/mp4" />
          </video>
          <div 
            className="absolute inset-0" 
            style={{ backgroundColor: 'rgb(17 24 39 / 0.95)' }} 
          />
        </div>

        {/* Content */}
        <div className="w-full max-w-md space-y-8 relative z-10">
          {/* Logo */}
          <div className="flex flex-col items-center">
            <Link to="/" className="mb-8">
              <img 
                src="/images/depollute-logo-512.png" 
                alt="DepolluteNow Logo" 
                className="h-48 w-auto mb-2" 
              />
            </Link>
            <h2 className="text-2xl font-bold text-white mb-2">
              Welcome Back
            </h2>
            <i className="text-gray-400 text-center max-w-sm">
              Continue your Journey towards making our Oceans cleaner.
            </i>
          </div>

          {/* Form Container */}
          <div className="bg-gray-800/30 backdrop-blur-sm p-8 rounded-lg shadow-xl space-y-6">
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Login
              </button>
            </form>

            <div className="text-center mt-6">
              <p className="text-gray-400">
                Don't have an account?{' '}
                <Link
                  to="/register"
                  className="text-green-500 hover:text-green-400 font-medium"
                >
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const steps = ['First Name & Last Name', 'Email Address & Password', 'Complete'];

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4">
      {/* Video Background with Overlay */}
      <div className="fixed inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://www.hayssamhoballah.com/depollute/plastic-wave-1080.mp4" type="video/mp4" />
          <source src="https://www.hayssamhoballah.com/depollute/plastic-wave-720.mp4" type="video/mp4" />
        </video>
        <div 
          className="absolute inset-0" 
          style={{ backgroundColor: 'rgb(17 24 39 / 0.95)' }} 
        />
      </div>

      {/* Content */}
      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center">
          <Link to="/" className="mb-8">
            <img 
              src="/images/depollute-logo-512.png" 
              alt="DepolluteNow Logo" 
              className="h-48 w-auto mb-2" 
            />
          </Link>
          <h2 className="text-2xl font-bold text-white mb-2">
            Join DepolluteNow
          </h2>
          <i className="text-gray-400 text-center max-w-sm">
            Join our mission to reduce plastic pollution and earn rewards.
          </i>
        </div>

        {/* Form Container */}
        <div className="bg-gray-800/30 backdrop-blur-sm p-8 rounded-lg shadow-xl space-y-6">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex justify-between relative">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className={`flex flex-col items-center ${
                    index <= currentStep ? 'text-green-500' : 'text-gray-500'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                    index <= currentStep ? 'border-green-500 bg-green-500/20' : 'border-gray-500'
                  }`}>
                    {index + 1}
                  </div>
                  <span className="text-sm mt-2">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Fields */}
          <form className="space-y-4">
            {currentStep === 0 && (
              <>
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </>
            )}
            
            {currentStep === 1 && (
              <>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </>
            )}

            <div className="flex justify-between gap-4">
              {currentStep > 0 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="flex-1 px-4 py-2 border border-gray-600 rounded-md text-white hover:bg-gray-700/50 transition-colors"
                >
                  Back
                </button>
              )}
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
              </button>
            </div>
          </form>

          {/* Login Link */}
          <div className="text-center mt-6">
            <p className="text-gray-400">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-green-500 hover:text-green-400 font-medium"
              >
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
