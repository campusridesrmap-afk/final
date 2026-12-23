import { useState, useMemo, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import LocationAutocomplete from "../components/LocationAutocomplete";
import RideCard from "../components/RideCard";
import HeroBannerCarousel from "../components/HeroBannerCarousel";
import PullToRefresh from "../components/PullToRefresh";
import { emitMobileToast } from "../components/MobileToast";
import { findMatchingStops } from "../lib/routeMatching";
import { supabase } from "../lib/supabase";
import {
  Clock,
  RefreshCw,
  Sparkles,
  Bell,
  Check,
  Lock,
  Star,
  SlidersHorizontal,
  X,
} from "lucide-react";

export default function FindRide({
  rides,
  onBookRide,
  user,
  profile,
  authLoading = false,
  requestedRideIds,
  userBookings = {},
  busy,
  dataLoading,
  ridesError = "",
  errorMessage = "",
  onRefresh,
  onOfferRideClick,
  onNavigateAuth,
  onSelectRide = null,
  appReviews = [],
  myAppReview = null,
  onOpenReview = null,
}) {
  const [pickupText, setPickupText] = useState("");
  const [dropoffText, setDropoffText] = useState("");
  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropoffCoords, setDropoffCoords] = useState(null);
  const [activeLocationField, setActiveLocationField] = useState(null);

  const [vehicleFilter, setVehicleFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [sheetDragY, setSheetDragY] = useState(0);
  const sheetStartYRef = useRef(null);

  function closeFilterSheet() {
    setSheetDragY(0);
    setShowFilterSheet(false);
  }

  function handleSheetTouchStart(e) {
    if (e.touches.length !== 1) return;
    if (e.target && e.target.closest && e.target.closest("input, select, textarea, button")) {
      return;
    }
    sheetStartYRef.current = e.touches[0].clientY;
  }

  function handleSheetTouchMove(e) {
    if (sheetStartYRef.current === null) return;
    const delta = e.touches[0].clientY - sheetStartYRef.current;
    if (delta > 0) {
      setSheetDragY(Math.min(delta, 240));
    }
  }

  function handleSheetTouchEnd() {
    if (sheetStartYRef.current === null) return;
    const shouldClose = sheetDragY >= 86;
    sheetStartYRef.current = null;
    if (shouldClose) {
      closeFilterSheet();
    } else {
      setSheetDragY(0);
    }
  }

  const activeExtraFilterCount = (vehicleFilter !== "All" ? 1 : 0) + (dateFilter ? 1 : 0);

  // Ride Alerts State with local cache for zero-flicker page reloads
  const [activeAlert, setActiveAlert] = useState(() => {
    if (user?.id) {
      try {
        const cached = localStorage.getItem(`campusride_active_alert_${user.id}`);
        return cached ? JSON.parse(cached) : null;
      } catch (_) {}
    }
    return null;
  });
  const [alertSubscribed, setAlertSubscribed] = useState(() => Boolean(activeAlert));
  const [alertLoading, setAlertLoading] = useState(false);
  const [alertNotice, setAlertNotice] = useState("");

  useEffect(() => {
    if (!alertNotice) return;
    const lower = String(alertNotice).toLowerCase();
    const type = lower.includes("could not") || lower.includes("error")
      ? "error"
      : lower.includes("migration")
      ? "warning"
      : lower.includes("turned off")
      ? "info"
      : "success";
    emitMobileToast(alertNotice, type);
  }, [alertNotice]);

  // Auto-dismiss alert notification toast
  useEffect(() => {
    if (!alertNotice) return;
    const timer = setTimeout(() => {
      setAlertNotice("");
    }, 4500);
    return () => clearTimeout(timer);
  }, [alertNotice]);

  // Check if current user already has an active alert
  useEffect(() => {
    if (!user) {
      setActiveAlert(null);
      setAlertSubscribed(false);
      return;
    }

    // Try immediate hydration from localStorage if not already in state
    try {
      const cached = localStorage.getItem(`campusride_active_alert_${user.id}`);
      if (cached) {
        const parsed = JSON.parse(cached);
        setActiveAlert(parsed);
        setAlertSubscribed(true);
      }
    } catch (_) {}

    let isCancelled = false;
    async function checkExistingAlert() {
      try {
        const { data, error } = await supabase
          .from("ride_alerts")
          .select("*")
          .eq("user_id", user.id)
          .eq("status", "active")
          .order("created_at", { ascending: false })
          .limit(1);

        if (isCancelled || error) return;

        if (data && data.length > 0) {
          setActiveAlert(data[0]);
          setAlertSubscribed(true);
          try {
            localStorage.setItem(`campusride_active_alert_${user.id}`, JSON.stringify(data[0]));
          } catch (_) {}
        } else {
          setActiveAlert(null);
          setAlertSubscribed(false);
          try {
            localStorage.removeItem(`campusride_active_alert_${user.id}`);
          } catch (_) {}
        }
      } catch (_) {
        // Table may not exist yet or network error
      }
    }

    checkExistingAlert();
    return () => {
      isCancelled = true;
    };
  }, [user]);

  async function handleCreateAlert() {
    if (!user) {
      if (onNavigateAuth) onNavigateAuth();
      return;
    }

    const fromLoc = pickupText.trim() || "SRM Campus";
    const toLoc = dropoffText.trim() || "All Routes";
    const studentName = profile?.full_name || user.user_metadata?.full_name || "SRM Student";

    setAlertLoading(true);
    setAlertNotice("");

    try {
      const { data, error } = await supabase
        .from("ride_alerts")
        .insert({
          user_id: user.id,
          user_email: user.email,
          user_name: studentName,
          from_location: fromLoc,
          to_location: toLoc,
          date_filter: "",
          status: "active",
        })
        .select()
        .single();

      if (error) {
        // If table doesn't exist yet, give friendly notice
        if (error.code === "PGRST205" || error.message?.includes("does not exist")) {
          setAlertNotice("Please run the ride_alerts database migration in Supabase SQL editor.");
          return;
        }
        throw error;
      }

      setActiveAlert(data);
      setAlertSubscribed(true);
      try {
        localStorage.setItem(`campusride_active_alert_${user.id}`, JSON.stringify(data));
      } catch (_) {}
      setAlertNotice("Alert activated! You will receive an email whenever any new ride is offered.");
    } catch (err) {
      console.error("Failed to create alert:", err);
      setAlertNotice("Could not set alert. Please try again.");
    } finally {
      setAlertLoading(false);
    }
  }

  async function handleCancelAlert() {
    if (!user || !activeAlert?.id) {
      setActiveAlert(null);
      setAlertSubscribed(false);
      return;
    }

    setAlertLoading(true);
    setAlertNotice("");

    try {
      const { error } = await supabase
        .from("ride_alerts")
        .update({ status: "cancelled" })
        .eq("id", activeAlert.id)
        .eq("user_id", user.id);

      if (error) throw error;

      setActiveAlert(null);
      setAlertSubscribed(false);
      try {
        localStorage.removeItem(`campusride_active_alert_${user.id}`);
      } catch (_) {}
      setAlertNotice("Ride alerts turned off. You won't receive emails for new rides.");
    } catch (err) {
      console.error("Failed to cancel alert:", err);
      setAlertNotice("Could not cancel alert. Please try again.");
    } finally {
      setAlertLoading(false);
    }
  }

  function handleSelectPickup(place) {
    setPickupText(place.name || place.label || "");
    if (place.lat && place.lng) {
      setPickupCoords({ lat: place.lat, lng: place.lng, name: place.name });
    }
  }

  function handleSelectDropoff(place) {
    setDropoffText(place.name || place.label || "");
    if (place.lat && place.lng) {
      setDropoffCoords({ lat: place.lat, lng: place.lng, name: place.name });
    }
  }

  function handleResetFilters() {
    setPickupText("");
    setDropoffText("");
    setPickupCoords(null);
    setDropoffCoords(null);
    setVehicleFilter("All");
    setDateFilter("");
    setActiveLocationField(null);
  }

  // Filter & Route Match Rides
  const matchedRides = useMemo(() => {
    const pTerm = pickupText.trim().toLowerCase();
    const dTerm = dropoffText.trim().toLowerCase();

    return rides
      .map((ride) => {
        let matchDetails = null;

        // Route matching algorithm if user specified both pickup and dropoff coordinates
        if (pickupCoords && dropoffCoords && Array.isArray(ride.stops) && ride.stops.length >= 2) {
          matchDetails = findMatchingStops(
            pickupCoords,
            dropoffCoords,
            ride.stops,
            8 // 8 km proximity threshold for Vijayawada/Guntur region
          );
        }

        // Text match score
        const fromStr = (ride.from_location || "").toLowerCase();
        const toStr = (ride.to_location || "").toLowerCase();

        const pickupMatches = !pTerm || fromStr.includes(pTerm) || (matchDetails != null);
        const dropoffMatches = !dTerm || toStr.includes(dTerm) || (matchDetails != null);

        const vehicleMatches =
          vehicleFilter === "All" ||
          (ride.vehicle_type || "").trim().toLowerCase() === vehicleFilter.trim().toLowerCase();

        let dateMatches = true;
        if (dateFilter) {
          const rideDate = new Date(ride.departure_at).toISOString().split("T")[0];
          dateMatches = rideDate === dateFilter;
        }

        const isVisible = pickupMatches && dropoffMatches && vehicleMatches && dateMatches;

        return {
          ...ride,
          matchDetails,
          isVisible,
        };
      })
      .filter((r) => r.isVisible)
      .sort((a, b) => {
        // Boost segment-matched rides to the top
        if (a.matchDetails && !b.matchDetails) return -1;
        if (!a.matchDetails && b.matchDetails) return 1;
        return new Date(a.departure_at) - new Date(b.departure_at);
      });
  }, [rides, pickupText, dropoffText, pickupCoords, dropoffCoords, vehicleFilter, dateFilter]);

  // Segregate active upcoming rides from expired rides (departure time passed)
  const { activeUpcomingRides, expiredRides } = useMemo(() => {
    const now = Date.now();
    const active = [];
    const expired = [];
    matchedRides.forEach((r) => {
      const depTime = new Date(r.departure_at).getTime();
      if (!isNaN(depTime) && depTime <= now) {
        // Expired trip: departure time reached or passed (not cancelled or completed)
        if (r.status !== "cancelled" && r.status !== "completed") {
          expired.push(r);
        }
      } else {
        // Active upcoming trip: departure time in future and status is open/active
        if (r.status === "open" || !r.status || r.status === "active") {
          active.push(r);
        }
      }
    });

    // Sort expired trips in descending departure-time order (newest / most recent departure first)
    expired.sort((a, b) => {
      const timeA = new Date(a.departure_at).getTime() || 0;
      const timeB = new Date(b.departure_at).getTime() || 0;
      if (timeB !== timeA) return timeB - timeA;
      return String(b.id || "").localeCompare(String(a.id || ""));
    });

    return { activeUpcomingRides: active, expiredRides: expired };
  }, [matchedRides]);

  return (
    <PullToRefresh onRefresh={onRefresh} disabled={dataLoading}>
      <div className="find-ride-page">
      {/* Hero Banner */}
      <HeroBannerCarousel>
        <h1>
          Find a ride. <span>Split costs.</span>
        </h1>
        <p>
          Students heading across Vijayawada, Guntur, Mangalagiri, Tadepalli, and campus.
        </p>

        <div className="hero-stats-row">
          <div className="stat-pill">
            <strong>{activeUpcomingRides.length}</strong> active rides
          </div>
          <div className="stat-pill">
            <strong>100%</strong> campus community
          </div>
          <div className="stat-pill">
            <strong>₹0</strong> booking fees
          </div>
        </div>
      </HeroBannerCarousel>

      {/* Search & Filter Toolbar */}
      <section className="search-section">
        <div className="section-heading">
          <div>
            <h2>Upcoming Rides</h2>
            <p>Search by pickup, stop, or destination.</p>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className={`button button-outline mobile-only-filter-btn ${activeExtraFilterCount > 0 ? "has-active" : ""}`}
              onClick={() => setShowFilterSheet(true)}
              aria-label="Open ride filters"
            >
              <SlidersHorizontal size={15} />
              <span>Filters{activeExtraFilterCount > 0 ? ` (${activeExtraFilterCount})` : ""}</span>
            </button>
            <button
              type="button"
              className="button button-outline"
              onClick={onRefresh}
              disabled={dataLoading}
              aria-label="Refresh available rides"
            >
              <RefreshCw size={15} className={dataLoading ? "animate-spin" : ""} />
              <span>{dataLoading ? "Refreshing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* Filter Card */}
        <div className="search-filter-card">
          <div className="search-inputs-grid">
            <LocationAutocomplete
              fieldId="pickup"
              activeField={activeLocationField}
              onSetActiveField={setActiveLocationField}
              label="From (Pickup)"
              value={pickupText}
              placeholder="e.g. SRM University - AP or Vijayawada"
              onChange={(val) => {
                setPickupText(val);
                setPickupCoords(null);
              }}
              onSelect={handleSelectPickup}
              showQuickChips={false}
            />

            <LocationAutocomplete
              fieldId="destination"
              activeField={activeLocationField}
              onSetActiveField={setActiveLocationField}
              label="To (Dropoff)"
              value={dropoffText}
              placeholder="e.g. Guntur or PNBS Bus Stand"
              onChange={(val) => {
                setDropoffText(val);
                setDropoffCoords(null);
              }}
              onSelect={handleSelectDropoff}
              showQuickChips={false}
            />

            <div className="filter-item">
              <label className="field-label">Vehicle</label>
              <select
                className="select-input"
                value={vehicleFilter}
                onChange={(e) => setVehicleFilter(e.target.value)}
              >
                <option value="All">All vehicles</option>
                <option value="Car">Cars & Cabs 🚗</option>
                <option value="Auto">Autos 🛺</option>
                <option value="Bike">Bikes only 🏍️</option>
              </select>
            </div>

            <div className="filter-item">
              <label className="field-label">Date</label>
              <input
                type="date"
                className="date-input"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
            </div>
          </div>

          {(pickupText || dropoffText || vehicleFilter !== "All" || dateFilter) && (
            <div className="active-filters-bar">
              <span>Filtering results</span>
              <button
                type="button"
                className="reset-filters-btn"
                onClick={handleResetFilters}
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Results Stream */}
        <div className="results-header">
          <div className="results-header-left">
            <span className="results-count">
              Showing <strong>{activeUpcomingRides.length}</strong> active ride{activeUpcomingRides.length === 1 ? "" : "s"}
            </span>
            {pickupCoords && dropoffCoords && (
              <span className="route-matching-active-badge">
                <Sparkles size={13} /> Multi-stop matching enabled
              </span>
            )}
          </div>

          <div className="results-header-right">
            {alertSubscribed ? (
              <button
                type="button"
                className="results-alert-btn active"
                onClick={handleCancelAlert}
                disabled={alertLoading}
                title="Alert active. Click to cancel."
              >
                <Check size={13} />
                <span>Alert Active</span>
                <span className="results-alert-cancel-hint">&times;</span>
              </button>
            ) : (
              <button
                type="button"
                className="results-alert-btn"
                onClick={handleCreateAlert}
                disabled={alertLoading}
                title="Get notified via email when someone offers a ride"
              >
                <Bell size={13} />
                <span>{alertLoading ? "Setting..." : "Notify Me"}</span>
              </button>
            )}
          </div>
        </div>

        {alertNotice && (
          <div className="results-alert-notice">
            <span>{alertNotice}</span>
            <button
              type="button"
              className="results-alert-notice-close"
              onClick={() => setAlertNotice("")}
              aria-label="Close"
            >
              &times;
            </button>
          </div>
        )}

        {dataLoading && rides.length === 0 ? (
          <div className="ride-skeleton-list" aria-busy="true" aria-label="Loading rides">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="ride-skeleton-card">
                <div className="ride-skeleton-row">
                  <span className="skeleton-bar skeleton-title" />
                  <span className="skeleton-bar skeleton-badge" />
                </div>
                <span className="skeleton-bar skeleton-line" />
                <span className="skeleton-bar skeleton-line short" />
                <div className="ride-skeleton-row">
                  <span className="skeleton-bar skeleton-pill" />
                  <span className="skeleton-bar skeleton-btn" />
                </div>
              </div>
            ))}
          </div>
        ) : ridesError && rides.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">⚠️</div>
            <h3>Unable to load rides</h3>
            <p>{ridesError}</p>
            {onRefresh && (
              <button
                type="button"
                className="button button-outline"
                onClick={onRefresh}
                style={{ marginTop: "12px" }}
              >
                <RefreshCw size={14} /> Try Again
              </button>
            )}
          </div>
        ) : (
          <>
            {ridesError && rides.length > 0 && (
              <div
                className="subtle-error-banner"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#fffbeb",
                  color: "#92400e",
                  border: "1px solid #fde68a",
                  borderRadius: "8px",
                  padding: "10px 16px",
                  marginBottom: "16px",
                  fontSize: "0.875rem",
                }}
              >
                <span>{ridesError}</span>
                {onRefresh && (
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={onRefresh}
                    style={{ fontSize: "0.75rem", padding: "4px 8px", marginLeft: "12px" }}
                  >
                    Retry
                  </button>
                )}
              </div>
            )}
            {activeUpcomingRides.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🚗</div>
                <h3>No active rides found</h3>
                <p>
                  Nobody is offering an upcoming ride for this route or date yet.
                </p>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={onOfferRideClick}
                  style={{ marginTop: "16px" }}
                >
                  + Offer a Ride
                </button>
              </div>
            ) : (
              <div className="ride-grid">
                {activeUpcomingRides.map((ride) => (
                  <RideCard
                    key={ride.id}
                    ride={ride}
                    onBook={onBookRide}
                    isRequested={requestedRideIds?.has(ride.id)}
                    bookingStatus={userBookings?.[ride.id]?.status || null}
                    isOwnRide={ride.provider_id === user?.id}
                    user={user}
                    authLoading={authLoading}
                    busy={busy}
                    matchDetails={ride.matchDetails}
                    onSelectRide={onSelectRide}
                  />
                ))}
              </div>
            )}

            {/* Separate section for expired / departed rides */}
            <div className="past-rides-section">
              <div className="past-rides-header">
                <Clock size={15} />
                <span className="past-rides-title">Expired Trips ({expiredRides.length})</span>
                <span className="past-rides-badge">
                  <Lock size={11} />
                  <span>Booking closed • Departure time passed</span>
                </span>
                {dataLoading && (
                  <span
                    className="revalidating-badge"
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--muted)",
                      marginLeft: "auto",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <RefreshCw size={11} className="animate-spin" /> Revalidating...
                  </span>
                )}
              </div>

              {ridesError && expiredRides.length > 0 && (
                <div
                  className="subtle-error-banner"
                  style={{
                    margin: "8px 0 14px",
                    padding: "8px 12px",
                    fontSize: "0.8rem",
                    background: "#fffbeb",
                    color: "#92400e",
                    borderRadius: "6px",
                    border: "1px solid #fde68a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span>Showing cached expired trips. Couldn't refresh data.</span>
                  {onRefresh && (
                    <button
                      type="button"
                      onClick={onRefresh}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#92400e",
                        textDecoration: "underline",
                        cursor: "pointer",
                        fontSize: "0.75rem",
                      }}
                    >
                      Retry
                    </button>
                  )}
                </div>
              )}

              {dataLoading && rides.length === 0 ? (
                <div className="empty-state" style={{ padding: "20px 16px", minHeight: "90px" }}>
                  <div
                    className="loading-spinner animate-spin"
                    style={{ width: "18px", height: "18px", borderWidth: "2px" }}
                  />
                  <p style={{ margin: "8px 0 0", fontSize: "0.825rem", color: "var(--muted)" }}>
                    Checking for past trips...
                  </p>
                </div>
              ) : ridesError && expiredRides.length === 0 ? (
                <div className="empty-state" style={{ padding: "18px 16px", minHeight: "80px" }}>
                  <p style={{ color: "var(--red)", fontSize: "0.85rem", margin: 0 }}>
                    Unable to load expired trips ({ridesError}).
                  </p>
                </div>
              ) : expiredRides.length === 0 ? (
                <div className="empty-state" style={{ padding: "20px 16px", minHeight: "80px", textAlign: "center" }}>
                  <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--muted)" }}>No expired trips found.</p>
                </div>
              ) : (
                <div className="expired-rides-scroll-container">
                  <div className="expired-rides-row">
                    {expiredRides.map((ride) => (
                      <div key={ride.id} className="expired-ride-card-wrapper">
                        <RideCard
                          ride={ride}
                          onBook={onBookRide}
                          isRequested={requestedRideIds?.has(ride.id)}
                          bookingStatus={userBookings?.[ride.id]?.status || null}
                          isOwnRide={ride.provider_id === user?.id}
                          user={user}
                          authLoading={authLoading}
                          busy={busy}
                          matchDetails={ride.matchDetails}
                          onSelectRide={onSelectRide}
                          isExpired={true}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </section>

      {/* Mobile Filter Bottom Sheet (Portaled to body to avoid transform/scroll containment) */}
      {showFilterSheet &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="mobile-sheet-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Filter rides"
            onClick={closeFilterSheet}
          >
            <div
              className={`mobile-sheet-card ${sheetDragY > 0 ? "is-dragging" : ""}`}
              style={
                sheetDragY > 0
                  ? { transform: `translateY(${Math.round(sheetDragY)}px)` }
                  : undefined
              }
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleSheetTouchStart}
              onTouchMove={handleSheetTouchMove}
              onTouchEnd={handleSheetTouchEnd}
              onTouchCancel={handleSheetTouchEnd}
            >
              <div className="mobile-sheet-handle" aria-hidden="true" />
              <div className="mobile-sheet-header">
                <h3>Filter Rides</h3>
                <button
                  type="button"
                  className="mobile-sheet-close"
                  onClick={closeFilterSheet}
                  aria-label="Close filters"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mobile-sheet-body">
                <div className="mobile-sheet-field">
                  <label className="field-label">Vehicle Type</label>
                  <div className="mobile-filter-pills">
                    {[
                      { value: "All", label: "All" },
                      { value: "Car", label: "🚗 Car" },
                      { value: "Auto", label: "🛺 Auto" },
                      { value: "Bike", label: "🏍️ Bike" },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`mobile-filter-pill ${vehicleFilter === opt.value ? "is-active" : ""}`}
                        onClick={() => setVehicleFilter(opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mobile-sheet-field">
                  <label className="field-label" htmlFor="mobile-filter-date">Travel Date</label>
                  <input
                    id="mobile-filter-date"
                    type="date"
                    className="date-input"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                  />
                </div>
              </div>

              <div className="mobile-sheet-actions">
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => {
                    setVehicleFilter("All");
                    setDateFilter("");
                  }}
                >
                  Clear
                </button>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={closeFilterSheet}
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
    </PullToRefresh>
  );
}
