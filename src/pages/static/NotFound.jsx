import { Link } from "react-router-dom";
import { HeartPulse, Home, Search } from "lucide-react";
import Button from "../../components/common/Button";

export default function NotFound() {
  return (
    <div className="container-app flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary-50">
        <HeartPulse size={44} className="text-primary-500" />
      </div>
      <h1 className="font-display text-6xl font-extrabold text-navy">404</h1>
      <h2 className="mt-2 text-xl font-semibold text-navy">Page not found</h2>
      <p className="mt-2 max-w-sm text-sm text-navy-400">
        The page you're looking for may have moved or doesn't exist. Let's get you back to good health.
      </p>
      <div className="mt-8 flex gap-3">
        <Link to="/">
          <Button icon={Home}>Back to Home</Button>
        </Link>
        <Link to="/medicines">
          <Button variant="outline" icon={Search}>Browse Medicines</Button>
        </Link>
      </div>
    </div>
  );
}
