import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Phone, Lock } from "lucide-react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [rememberMe, setRememberMe] = useState(true);
  const { login, continueAsGuest } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await login(data);
      toast.success("Welcome back to Medorex Clinic!");
      navigate("/");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Invalid phone number or password");
    }
  };

  const handleGuest = () => {
    continueAsGuest();
    toast("Continuing as guest", { icon: "👋" });
    navigate("/");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-1">Welcome back</h1>
      <p className="text-sm text-navy-400 mb-8">Login to manage your medicines and appointments.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <Input
          label="Phone Number"
          type="tel"
          icon={Phone}
          placeholder="98765 43210"
          error={errors.phone?.message}
          {...register("phone", {
            required: "Phone number is required",
            pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit phone number" },
          })}
        />
        <Input
          label="Password"
          type="password"
          icon={Lock}
          placeholder="Enter your password"
          error={errors.password?.message}
          {...register("password", { required: "Password is required", minLength: { value: 6, message: "Minimum 6 characters" } })}
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-navy-500">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-navy-200 text-primary-600 focus:ring-primary-400"
            />
            Remember Me
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-primary-600 hover:underline">
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-navy-100" />
        <span className="text-xs text-navy-300">OR</span>
        <div className="h-px flex-1 bg-navy-100" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 rounded-full border border-navy-100 py-2.5 text-sm font-medium text-navy-600 hover:border-primary-300">
          <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Google
        </button>
        <button className="flex items-center justify-center gap-2 rounded-full border border-navy-100 py-2.5 text-sm font-medium text-navy-600 hover:border-primary-300">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.36-1.9 2.75-3.4 2.78-1.454.03-1.92-.86-3.577-.86-1.657 0-2.19.83-3.57.89-1.444.06-2.55-1.47-3.5-2.82-1.94-2.75-3.4-7.75-1.44-11.14.98-1.68 2.72-2.75 4.62-2.78 1.42-.03 2.75.95 3.577.95.82 0 2.44-1.17 4.11-1 .7.03 2.65.28 3.9 2.11-3.1 1.7-2.6 6.14.72 8.75z"/></svg>
          Apple
        </button>
      </div>

      <p className="mt-6 text-center text-sm text-navy-400">
        Don't have an account?{" "}
        <Link to="/signup" className="font-semibold text-primary-600 hover:underline">
          Create Account
        </Link>
      </p>

      <button onClick={handleGuest} className="mt-4 w-full text-center text-sm font-medium text-navy-400 hover:text-primary-600">
        Continue as Guest →
      </button>
    </div>
  );
}