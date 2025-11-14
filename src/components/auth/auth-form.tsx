import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { signIn, signUp, handleRedirectResult } from "@/lib/firebase/auth";
import { toast } from "sonner";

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
  rememberMe: z.boolean().optional(),
});

type AuthFormData = z.infer<ReturnType<typeof createAuthSchema>>;

export function AuthForm() {
  const [searchParams] = useSearchParams();
  const isRegister = searchParams.get("mode") === "register";

  const authSchema = createAuthSchema(isRegister);

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    handleRedirectResult().catch(() => {
      // Error is already handled in the function
    });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      rememberMe: false,
      username: "",
      dateOfBirth: "",
      gender: undefined,
    },
    mode: "onSubmit",
  });

  const onSubmit = async (data: AuthFormData) => {
    console.log('Form submitted', { data, isRegister });
    try {
      if (isRegister) {
        const displayName = `${data.firstName || ""} ${data.lastName || ""}`.trim();
        const additionalInfo = {
          username: data.username,
          dateOfBirth: data.dateOfBirth,
          gender: data.gender,
        };
        console.log('Registering with:', { displayName, additionalInfo });
        await signUp(data.email, data.password, displayName);
        console.log('Registration successful');
      } else {
        console.log('Signing in with:', { email: data.email, rememberMe: data.rememberMe });
        await signIn(data.email, data.password, data.rememberMe);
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
    } catch (error: any) {
      console.error("Authentication error:", error);
      toast.error(error.message || "An error occurred. Please try again.");
    }
  };

  const onError = (errors: any) => {
    console.error('Form validation errors:', errors);
  };

  return (
    <div className="w-full max-w-md space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          {isRegister ? "Create an account" : "Welcome back"}
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          {isRegister ? "Already have an account? " : "Don't have an account? "}
          <Link
            to={isRegister ? "/auth" : "/auth?mode=register"}
            className="font-medium text-green-600 hover:text-green-500"
          >
            {isRegister ? "Sign in" : "Sign up"}
          </Link>
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-4" noValidate>
        {isRegister && (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                  First Name
                </label>
                <input
                  {...register("firstName")}
                  type="text"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                  Last Name
                </label>
                <input
                  {...register("lastName")}
                  type="text"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                Username
              </label>
              <input
                {...register("username")}
                type="text"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
              />
              {errors.username && (
                <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
                Date of Birth
              </label>
              <input
                {...register("dateOfBirth")}
                type="date"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
              />
              {errors.dateOfBirth && (
                <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth.message}</p>
              )}
            </div>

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
          </>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            {...register("email")}
            type="email"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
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
        </div>

        <Button 
          type="submit" 
          variant="primary"
          className="w-full mt-6" 
          disabled={isSubmitting}
        >
          {isSubmitting ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
