import { Link } from "react-router-dom";
import { Briefcase, Clock } from "lucide-react";
import Card from "../common/Card";
import Badge from "../common/Badge";
import RatingStars from "../common/RatingStars";
import Button from "../common/Button";
import { formatCurrency, getInitials } from "../../utils/format";

export default function DoctorCard({ doctor }) {
  return (
    <Card className="flex flex-col overflow-hidden h-full">
      <div className="flex gap-4 p-5">
        <div
          className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-brand-gradient text-lg font-bold text-white"
          aria-hidden="true"
        >
          {getInitials(doctor.name)}
        </div>
        <div className="min-w-0">
          <Link to={`/doctors/${doctor.id}`}>
            <h3 className="font-semibold text-navy hover:text-primary-700 truncate">{doctor.name}</h3>
          </Link>
          <p className="text-sm text-primary-600 truncate">{doctor.specialization}</p>
          <div className="mt-1">
            <RatingStars rating={doctor.rating} reviewsCount={doctor.reviewsCount} />
          </div>
        </div>
      </div>

      <div className="px-5 flex items-center gap-4 text-xs text-navy-400 flex-wrap">
        <span className="flex items-center gap-1">
          <Briefcase size={13} /> {doctor.experience} yrs exp
        </span>
        {doctor.availableToday && (
          <Badge variant="success">
            <Clock size={12} /> Available Today
          </Badge>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-navy-50 px-5 py-4">
        <div>
          <p className="text-xs text-navy-400">Consultation Fee</p>
          <p className="font-bold text-navy">{formatCurrency(doctor.fees)}</p>
        </div>
        <Link to={`/book-appointment/${doctor.id}`}>
          <Button size="sm">Book Appointment</Button>
        </Link>
      </div>
    </Card>
  );
}
