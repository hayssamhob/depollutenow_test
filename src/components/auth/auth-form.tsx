import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { signIn, signUp, handleRedirectResult } from "@/lib/firebase/auth";
import { sendPasswordResetEmail } from "@/lib/firebase/auth/email";
import { toast } from "sonner";
import { isTeamMember } from "@/lib/firebase/team-members";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { validateAmplivoUsername } from "@/lib/amplivo/validate";
import { checkUsernameExists, getUserEmailByUsername } from '@/lib/firebase/username';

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
  emailOrUsername: !isRegister ? z.string().min(1, "Email or username is required") : z.string().optional(),
  email: isRegister ? z.string().email("Invalid email address") : z.string().optional(),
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

export function AuthForm({ mode = 'login' }: AuthFormProps) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const authSchema = createAuthSchema(mode === 'register');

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

  const onSubmit = async (data: AuthFormData) => {
    console.log('Form submitted', { data, mode });
    try {
      if (mode === 'register') {
        // Validate username first
        const usernameValid = await handleUsernameValidation(data.username);
        if (!usernameValid) {
          return;
        }

        const displayName = `${data.firstName || ""} ${data.lastName || ""}`.trim();
        let hasLowFees = false;

        // Check if user is a team member if they have an Amplivo account
        if (data.hasAmplivoAccount && data.amplivoUsername) {
          // Validate Amplivo username first
          const isValidAmplivoUser = await validateAmplivoUsername(data.amplivoUsername);
          if (!isValidAmplivoUser) {
            toast.error("Invalid Amplivo username. Please check and try again.");
            return;
          }

          // Check if user is eligible for low fees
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

        console.log('Registering with:', { displayName, additionalInfo });
        await signUp(data.email, data.password, displayName, additionalInfo);
        console.log('Registration successful');

        // Show appropriate welcome message based on team membership
        if (hasLowFees) {
          toast.success("Welcome to the team! You've been granted the special 10% rate.");
        }
      } else {
        // Login mode - handle both email and username
        const loginIdentifier = data.emailOrUsername;
        // Check if the input is an email
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginIdentifier);
        let email = loginIdentifier;
        
        if (!isEmail) {
          // If not an email, fetch the email associated with the username
          const userEmail = await getUserEmailByUsername(loginIdentifier);
          if (!userEmail) {
            toast.error("Invalid username or password");
            return;
          }
          email = userEmail;
        }

        console.log('Signing in with:', { email, rememberMe: data.rememberMe });
        await signIn(email, data.password, data.rememberMe);
        console.log('Sign in successful');
      }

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

      // Send data to webhook after navigation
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
        // Do not block navigation if webhook fails
      }
    } catch (error: any) {
      console.error("Authentication error:", error);
      toast.error(error.message || "An error occurred. Please try again.");
    }
  };

  const handleUsernameValidation = async (username: string) => {
    try {
      const exists = await checkUsernameExists(username);
      
      if (exists) {
        toast.error("Username is already taken. Please choose another one.");
        return false;
      }
      return true;
    } catch (error) {
      console.error("Error validating username:", error);
      toast.error("Error checking username availability. Please try again.");
      return false;
    }
  };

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

      {/* Return Home Link */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 text-gray-300 hover:text-white transition-colors flex items-center gap-2 z-20"
      >
        <ArrowLeft className="w-4 h-4" />
        Return Home
      </Link>

      {/* Content */}
      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Logo and Welcome Text */}
        <div className="flex flex-col items-center">
          <img 
            src="/images/depollute-logo-512.png" 
            alt="DepolluteNow Logo" 
            className="h-48 w-auto mb-6" 
          />
          <h2 className="text-2xl font-bold text-white mb-2">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-400 text-center max-w-sm">
            {mode === 'login' 
              ? 'Continue your Journey towards making our Oceans cleaner'
              : 'Join our mission to reduce plastic pollution and earn rewards'}
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-gray-800/30 backdrop-blur-sm p-8 rounded-lg shadow-xl space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {mode === 'register' ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    {...register("firstName")}
                    className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    {...register("lastName")}
                    className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Username"
                  {...register("username")}
                  className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                    Gender
                  </label>
                  <select
                    {...register("gender")}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                  {errors.gender && (
                    <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>
                  )}
                </div>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      {...register("hasAmplivoAccount")}
                      type="checkbox"
                      id="hasAmplivoAccount"
                      className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                    <label htmlFor="hasAmplivoAccount" className="ml-2 block text-sm text-gray-700">
                      I already have an Amplivo account
                    </label>
                  </div>

                  {watch("hasAmplivoAccount") && (
                    <div>
                      <label htmlFor="amplivoUsername" className="block text-sm font-medium text-gray-700">
                        Amplivo Username
                      </label>
                      <input
                        {...register("amplivoUsername")}
                        type="text"
                        placeholder="Enter your Amplivo username"
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
                      />
                      {errors.amplivoUsername && (
                        <p className="mt-1 text-sm text-red-600">{errors.amplivoUsername.message}</p>
                      )}
                    </div>
                  )}
                </div>
              </>
            ) : null}
            
            {mode === 'login' ? (
              <input
                type="text"
                placeholder="Email or Username"
                {...register("emailOrUsername")}
                className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            ) : (
              <input
                type="email"
                placeholder="Email Address"
                {...register("email")}
                className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            )}
            <div className="relative">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                {...register("password")}
                type="password"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
              )}
              
              {mode === 'login' && (
                <div className="mt-2 text-right">
                  <button
                    type="button"
                    onClick={async () => {
                      const emailOrUsername = watch('emailOrUsername');
                      
                      // Determine if input is email or username
                      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailOrUsername);
                      let email = emailOrUsername;

                      if (!isEmail) {
                        // If username, try to get associated email
                        try {
                          const userEmail = await getUserEmailByUsername(emailOrUsername);
                          if (!userEmail) {
                            toast.error("Please enter a valid email or username first");
                            return;
                          }
                          email = userEmail;
                        } catch (error) {
                          console.error('Error finding user email:', error);
                          toast.error("Error finding user email. Please try again.");
                          return;
                        }
                      }

                      try {
                        await sendPasswordResetEmail(email);
                        toast.success("Password reset email sent. Check your inbox.");
                      } catch (error: any) {
                        console.error('Password reset error:', error);
                        toast.error(error.message || "Failed to send password reset email. Please try again.");
                      }
                    }}
                    className="text-sm text-green-600 hover:text-green-500 hover:underline"
                  >
                    Forgot your password?
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors flex items-center justify-center"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                mode === 'login' ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          {/* Auth Toggle Link */}
          <div className="text-center mt-6">
            <p className="text-gray-400">
              {mode === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <Link to="/register" className="text-green-500 hover:text-green-400 font-medium">
                    Register here
                  </Link>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <Link to="/login" className="text-green-500 hover:text-green-400 font-medium">
                    Sign in
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
