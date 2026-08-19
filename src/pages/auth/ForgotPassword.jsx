import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Phone, Lock } from "lucide-react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";

export default function ForgotPassword() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();
  const navigate = useNavigate();
  const newPassword = watch("newPassword");
  const { resetPassword } = useAuth();

  const onSubmit = async (data) => {
    try {
      await resetPassword({ phone: data.phone, newPassword: data.newPassword });
      toast.success("Password reset successfully. Please log in.");
      navigate("/login");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Couldn't reset password. Check the phone number and try again.");
    }
  };

  return (
    <div>
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50">
        <Phone size={26} className="text-primary-600" />
      </div>
      <h1 className="text-2xl font-bold text-navy mb-1">Reset your password</h1>
      <p className="text-sm text-navy-400 mb-8">Enter your registered phone number and choose a new password.</p>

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
          label="New Password"
          type="password"
          icon={Lock}
          placeholder="Enter new password"
          error={errors.newPassword?.message}
          {...register("newPassword", { required: "New password is required", minLength: { value: 6, message: "Minimum 6 characters" } })}
        />
        <Input
          label="Confirm Password"
          type="password"
          icon={Lock}
          placeholder="Re-enter new password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword", {
            required: "Please confirm your new password",
            validate: (value) => value === newPassword || "Passwords do not match",
          })}
        />
        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? "Resetting..." : "Reset Password"}
        </Button>
      </form>

      <Link to="/login" className="mt-6 block text-center text-sm font-medium text-navy-400 hover:text-primary-600">
        ← Back to Login
      </Link>
    </div>
  );
}