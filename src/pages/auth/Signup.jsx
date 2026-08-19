import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { User, Phone, Lock } from "lucide-react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";

export default function Signup() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();
  const navigate = useNavigate();
  const password = watch("password");
  const { signup } = useAuth();

  const onSubmit = async (data) => {
    try {
      await signup({ fullName: data.fullName, phone: data.phone, password: data.password });
      toast.success("Account created! Welcome to Medorex Clinic.");
      navigate("/");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Signup failed. Please try again.");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-1">Create your account</h1>
      <p className="text-sm text-navy-400 mb-8">Join Medorex Clinic for faster checkout and personalized care.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <Input
          label="Full Name"
          icon={User}
          placeholder="Aarav Patel"
          error={errors.fullName?.message}
          {...register("fullName", { required: "Full name is required", minLength: { value: 2, message: "Name is too short" } })}
        />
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
          placeholder="Create a password"
          error={errors.password?.message}
          {...register("password", { required: "Password is required", minLength: { value: 6, message: "Minimum 6 characters" } })}
        />
        <Input
          label="Confirm Password"
          type="password"
          icon={Lock}
          placeholder="Re-enter your password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword", {
            required: "Please confirm your password",
            validate: (value) => value === password || "Passwords do not match",
          })}
        />

        <label className="flex items-start gap-2.5 text-sm text-navy-500">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-navy-200 text-primary-600 focus:ring-primary-400"
            {...register("terms", { required: "Please accept the terms to continue" })}
          />
          <span>
            I agree to the{" "}
            <Link to="/terms" className="font-medium text-primary-600 hover:underline">
              Terms & Conditions
            </Link>{" "}
            and{" "}
            <Link to="/privacy-policy" className="font-medium text-primary-600 hover:underline">
              Privacy Policy
            </Link>
          </span>
        </label>
        {errors.terms && <p className="text-xs text-danger -mt-3">{errors.terms.message}</p>}

        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-navy-400">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary-600 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}