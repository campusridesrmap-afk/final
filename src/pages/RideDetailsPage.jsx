import { useState } from "react";
import { ArrowLeft, Check, Clock, Lock } from "lucide-react";
import { formatDate, formatCost, formatTotalCost } from "../components/RideCard";

export default function RideDetailsPage({
  ride,
  user,
  authLoading = false,
  dataLoading = false,
  busy = false,
  isRequested = false,
  bookingStatus = null,
  onBack,
  onBook,
}) {
  const [requestedSeats, setRequestedSeats] = useState(1);

  if (!ride) {
    if (dataLoading) {
      return (
        <div className="ride-details-page">
          <div className="empty-state" style={{ marginTop: "16px" }}>
            <div className="loading-spinner animate-spin" />
            <h3>Loading ride...</h3>
          </div>
        </div>
      );
    }
    return (
      <div className="ride-details-page">
        <button type="button" className="button button-outline" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>Back</span>
        </button>
        <div className="empty-state" style={{ marginTop: "16px" }}>
          <h3>Ride not found</h3>
          <p>This ride may have been removed.</p>
        </div>
      </div>
    );
  }

  const isOwnRide = Boolean(user?.id && ride.provider_id === user.id);
  const seatsAvailable = Number(ride.available_seats) || 0;
  const isBike = ride.vehicle_type === "Bike";
  const maxSelectableSeats = isBike ? 1 : Math.max(1, Math.min(seatsAvailable, 7));

  const stops = Array.isArray(ride.stops) && ride.stops.length >= 2 ? ride.stops : null;
  const firstStopMeta = Array.isArray(ride.stops) && ride.stops[0] ? ride.stops[0] : null;
  const isBookedAuto = firstStopMeta?.booked_type === "Booked Auto";
  const isBookedCab = firstStopMeta?.booked_type === "Booked Cab";
  const isBookedRide =
    isBookedAuto || isBookedCab || Boolean(firstStopMeta?.is_booked_vehicle);

  const totalFare =
    firstStopMeta?.total_fare ||
    (isBookedRide && Number(ride.cost_per_seat) > 0
      ? Math.round(Number(ride.cost_per_seat) * (Number(ride.total_seats || ride.available_seats || 3) + 1))
      : null);

  const departureTimestamp = new Date(ride.departure_at).getTime();
  const isDeparturePassed = !isNaN(departureTimestamp) && departureTimestamp <= Date.now();
  const isExpiredTrip =
    isDeparturePassed || ride.status === "completed" || ride.status === "cancelled";

  const effectiveStatus = bookingStatus || (isRequested ? "pending" : null);
  const hasActiveRequest = effectiveStatus === "pending" || effectiveStatus === "accepted";

  const sharerName =
    ride.provider_name ||
    ride.provider_profile?.full_name ||
    (isOwnRide ? user?.user_metadata?.full_name : null) ||
    "SRM Student";

  const sharerRegNo =
    ride.provider_reg_no ||
    ride.provider_profile?.registration_number ||
    "—";

  const sharerGender = (
    ride.provider_gender ||
    ride.provider_profile?.gender ||
    (isOwnRide ? user?.user_metadata?.gender : "") ||
    ""
  ).trim();

  const vehicleLabel = isBookedAuto
    ? "Booked Auto"
    : isBookedCab
    ? "Booked Cab"
    : ride.vehicle_type || "Vehicle";

  return (
    <div className="ride-details-page">
      <div className="ride-details-topbar">
        <button type="button" className="button button-outline button-small" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>Back</span>
        </button>
      </div>

      <div className="ride-details-card">
        <div className="ride-details-header">
          <h1>
            {ride.from_location} → {ride.to_location}
          </h1>

          <div className="ride-details-status-wrap">
            {ride.status === "completed" ? (
              <span className="seat-count-badge status-completed">
                <strong>Ended</strong>
              </span>
            ) : ride.status === "cancelled" ? (
              <span className="seat-count-badge status-cancelled">
                <strong>Cancelled</strong>
              </span>
            ) : isDeparturePassed ? (
              <span className="seat-count-badge status-booking-closed">
                <Lock size={12} />
                <strong>Closed</strong>
              </span>
            ) : (
              <span className={`seat-count-badge ${seatsAvailable <= 1 ? "seat-low" : ""}`}>
                <strong>{seatsAvailable}</strong> {seatsAvailable === 1 ? "seat left" : "seats left"}
              </span>
            )}
          </div>
        </div>

        {/* Clean Flat Key-Value Details */}
        <div className="ride-details-rows">
          <div className="ride-detail-row">
            <span className="row-label">Offered by</span>
            <strong className="row-value">{sharerName}</strong>
          </div>
          <div className="ride-detail-row">
            <span className="row-label">Roll No.</span>
            <strong className="row-value">{sharerRegNo}</strong>
          </div>
          {sharerGender && (
            <div className="ride-detail-row">
              <span className="row-label">Gender</span>
              <strong className="row-value">{sharerGender}</strong>
            </div>
          )}
          <div className="ride-detail-row">
            <span className="row-label">Departure</span>
            <strong className="row-value">{formatDate(ride.departure_at)}</strong>
          </div>
          <div className="ride-detail-row">
            <span className="row-label">Vehicle</span>
            <strong className="row-value">{vehicleLabel}</strong>
          </div>
          <div className="ride-detail-row">
            <span className="row-label">Fare</span>
            <strong className="row-value">
              {formatCost(ride.cost_per_seat != null ? ride.cost_per_seat : ride.price_per_seat)}
              {isBookedRide && totalFare ? ` (Total ₹${totalFare})` : ""}
            </strong>
          </div>
        </div>

        {/* Route & Stops */}
        <div className="ride-details-route-section">
          <h3>Route</h3>
          <div className="route-timeline">
            <div className="timeline-point start">
              <div className="timeline-dot dot-start" />
              <div className="timeline-info">
                <small>FROM</small>
                <strong>{ride.from_location}</strong>
              </div>
            </div>

            {stops &&
              stops.slice(1, -1).map((stop, idx) => (
                <div key={idx} className="timeline-point stop">
                  <div className="timeline-dot dot-stop" />
                  <div className="timeline-info">
                    <small>STOP {idx + 1}</small>
                    <strong>{stop.name || stop.label || stop.location}</strong>
                  </div>
                </div>
              ))}

            <div className="timeline-point end">
              <div className="timeline-dot dot-end" />
              <div className="timeline-info">
                <small>TO</small>
                <strong>{ride.to_location}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Action */}
        <div className="ride-details-actions">
          {isOwnRide ? (
            <span className="status-pill status-open">Your ride</span>
          ) : isExpiredTrip ? (
            <span className="status-pill status-expired">
              {ride.status === "completed"
                ? "Ride ended"
                : ride.status === "cancelled"
                ? "Cancelled"
                : "Closed"}
            </span>
          ) : hasActiveRequest ? (
            <span className={`status-pill status-${effectiveStatus}`}>
              {effectiveStatus === "accepted" ? <Check size={14} /> : <Clock size={14} />}
              <span>{effectiveStatus === "accepted" ? "Confirmed" : "Requested"}</span>
            </span>
          ) : seatsAvailable <= 0 ? (
            <span className="status-pill status-full">Full</span>
          ) : (
            <div className="ride-details-book-row">
              {!isBike && maxSelectableSeats > 1 && (
                <select
                  className="seat-select"
                  value={requestedSeats}
                  onChange={(e) => setRequestedSeats(Number(e.target.value))}
                  disabled={busy || authLoading}
                  aria-label="Number of seats"
                >
                  {Array.from({ length: maxSelectableSeats }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "seat" : "seats"}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                className="button button-primary"
                disabled={busy || authLoading}
                onClick={() => onBook?.(ride, requestedSeats)}
              >
                <span>
                  Request {requestedSeats} {requestedSeats === 1 ? "Seat" : "Seats"} •{" "}
                  {formatTotalCost(
                    ride.cost_per_seat != null ? ride.cost_per_seat : ride.price_per_seat,
                    requestedSeats
                  )}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
