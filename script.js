/* =========================================
   PARKEASE
   SMART PARKING SYSTEM
   JAVASCRIPT
   ========================================= */


/* =========================================
   PARKING DATA
   ========================================= */

const parkingSpots = [

    {
        id: 1,
        name: "Phoenix Marketcity Parking",
        address: "Mahadevapura, Bengaluru",
        type: "Mall",
        price: 40,
        available: 125,
        total: 300,
        rating: 4.7,

        image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
    },


    {
        id: 2,
        name: "UB City Mall Parking",
        address: "Vittal Mallya Road, Bengaluru",
        type: "Mall",
        price: 50,
        available: 82,
        total: 200,
        rating: 4.8,

        image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85"
    },


    {
        id: 3,
        name: "Orion Mall Parking",
        address: "Brigade Gateway, Bengaluru",
        type: "Mall",
        price: 40,
        available: 96,
        total: 250,
        rating: 4.6,

        image:
        "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1200&q=85"
    },


    {
        id: 4,
        name: "Cubbon Park Parking",
        address: "Kasturba Road, Bengaluru",
        type: "Park",
        price: 30,
        available: 45,
        total: 100,
        rating: 4.8,

        image:
        "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85"
    },


    {
        id: 5,
        name: "Ulsoor Lake Parking",
        address: "Ulsoor, Bengaluru",
        type: "Lake",
        price: 30,
        available: 38,
        total: 90,
        rating: 4.5,

        image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
    },


    {
        id: 6,
        name: "Bellandur Lake View Parking",
        address: "Bellandur, Bengaluru",
        type: "Lake",
        price: 25,
        available: 52,
        total: 120,
        rating: 4.4,

        image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85"
    },


    {
        id: 7,
        name: "Tech Park Tower A Parking",
        address: "Whitefield, Bengaluru",
        type: "Tech Park",
        price: 35,
        available: 145,
        total: 350,
        rating: 4.7,

        image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
    },


    {
        id: 8,
        name: "Narayana Health Parking",
        address: "Electronic City, Bengaluru",
        type: "Hospital",
        price: 20,
        available: 76,
        total: 180,
        rating: 4.6,

        image:
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85"
    },


    {
        id: 9,
        name: "Kempegowda Airport Parking",
        address: "Bengaluru International Airport",
        type: "Airport",
        price: 60,
        available: 210,
        total: 500,
        rating: 4.9,

        image:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85"
    }

];


/* =========================================
   SUPABASE
   Replace these with your project's Project URL and publishable/anon key.
   Never put a service_role key in browser code.
   ========================================= */

const SUPABASE_URL = "https://ndbnsweractlliijakqg.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5kYm5zd2VyYWN0bGxpaWpha3FnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEzOTI1NDQsImV4cCI6MjEwNjk2ODU0NH0.9dsDlBlo_QGElcre96bOwGg-T0r6szneNb75DCohOEk";
const supabaseSdkLoaded =
    Boolean(window.supabase && window.supabase.createClient);
const supabaseConfigured =
    supabaseSdkLoaded &&
    SUPABASE_URL.startsWith("https://") &&
    !SUPABASE_URL.includes("YOUR_") &&
    !SUPABASE_ANON_KEY.includes("YOUR_");
const supabaseClient = supabaseConfigured
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

let bookings = [];
let currentUser = null;
let emailAuthMode = "signin";
let phoneOtpSent = false;


/* =========================================
   INITIALIZE
   ========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderSpots();

        updateStats();

        updateBookingSummary();

        setupEvents();

        setMinimumDate();

        renderBookingHistory();

        updateAuthButton();

        if (supabaseClient) {
            initializeSupabase();
        }

    }
);


/* =========================================
   EVENTS
   ========================================= */

function setupEvents() {

    document
        .getElementById("searchInput")
        .addEventListener(
            "input",
            applyFilters
        );


    document
        .getElementById("typeFilter")
        .addEventListener(
            "change",
            applyFilters
        );


    document
        .getElementById("priceFilter")
        .addEventListener(
            "change",
            applyFilters
        );


    document
        .getElementById("sortFilter")
        .addEventListener(
            "change",
            applyFilters
        );


    document
        .getElementById("bookingDuration")
        .addEventListener(
            "change",
            updateBookingTotal
        );


    document
        .getElementById("bookingDate")
        .addEventListener(
            "change",
            validateBookingDate
        );

    document
        .getElementById("emailAuthForm")
        .addEventListener("submit", handleEmailAuth);

    document
        .getElementById("phoneAuthForm")
        .addEventListener("submit", handlePhoneAuth);
}

async function initializeSupabase() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        reportSupabaseError("Unable to restore your session", error);
        return;
    }

    await handleAuthChange(data.session?.user || null);

    supabaseClient.auth.onAuthStateChange((_event, session) => {
        void handleAuthChange(session?.user || null);
    });
}

async function handleAuthChange(user) {
    const previousUserId = currentUser?.id;
    currentUser = user;
    updateAuthButton();

    if (!user) {
        bookings = [];
        refreshBookingViews();
        return;
    }

    if (previousUserId !== user.id) {
        bookings = [];
        refreshBookingViews();
    }

    await loadBookings();
}

function updateAuthButton() {
    const button = document.getElementById("authButton");
    if (!button) return;
    button.textContent = currentUser
        ? "Sign out"
        : supabaseConfigured
            ? "Sign in"
            : "Set up Supabase";
    button.title = currentUser ? "Click to sign out" : "Sign in or create an account";
    button.onclick = currentUser ? signOut : openAuthModal;
}

function refreshBookingViews() {
    updateBookingSummary();
    renderBookingHistory();
    renderReservations();
}

async function loadBookings() {
    const { data, error } = await supabaseClient
        .from("bookings")
        .select("id, location, address, type, date, time, duration, price, status, created_at")
        .order("created_at", { ascending: false });

    if (error) {
        reportSupabaseError("Unable to load your bookings", error);
        return;
    }

    bookings = data || [];
    refreshBookingViews();
}

function reportSupabaseError(message, error) {
    console.error(`${message}:`, error);
    showToast(`${message}: ${error.message}`);
}

function openAuthModal() {
    setAuthMode("email");
    document.getElementById("authMessage").textContent =
        !supabaseSdkLoaded
            ? "Supabase SDK did not load. Check your internet connection and CDN access."
            : supabaseConfigured
                ? ""
                : "Add your Supabase Project URL and publishable (anon) key to script.js first.";
    document.getElementById("authModal").style.display = "flex";
}

function setAuthMode(mode) {
    const phoneMode = mode === "phone";
    document.getElementById("emailAuthTab").classList.toggle("active", !phoneMode);
    document.getElementById("phoneAuthTab").classList.toggle("active", phoneMode);
    document.getElementById("emailAuthForm").hidden = phoneMode;
    document.getElementById("phoneAuthForm").hidden = !phoneMode;
    document.getElementById("phoneOtpField").hidden = !phoneOtpSent;
    document.getElementById("authOtp").required = phoneOtpSent;
    document.getElementById("phoneAuthSubmit").textContent = phoneOtpSent
        ? "Verify and sign in"
        : "Send verification code";
    document.getElementById("authMessage").textContent = "";
}

function toggleEmailAuthMode() {
    emailAuthMode = emailAuthMode === "signin" ? "signup" : "signin";
    const signingUp = emailAuthMode === "signup";
    document.getElementById("authTitle").textContent = signingUp
        ? "Create your ParkEase account"
        : "Sign in to ParkEase";
    document.getElementById("emailAuthSubmit").textContent = signingUp
        ? "Create account"
        : "Sign in";
    document.getElementById("emailAuthSwitch").textContent = signingUp
        ? "Already have an account? Sign in"
        : "Create an account";
    document.getElementById("authPassword").autocomplete = signingUp
        ? "new-password"
        : "current-password";
    document.getElementById("authMessage").textContent = "";
}

async function handleEmailAuth(event) {
    event.preventDefault();
    if (!supabaseClient) {
        openAuthModal();
        return;
    }

    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;
    const result = emailAuthMode === "signup"
        ? await supabaseClient.auth.signUp({ email, password })
        : await supabaseClient.auth.signInWithPassword({ email, password });

    if (result.error) {
        reportSupabaseError("Email authentication failed", result.error);
        document.getElementById("authMessage").textContent = result.error.message;
        return;
    }

    if (emailAuthMode === "signup" && !result.data.session) {
        document.getElementById("authMessage").textContent =
            "Account created. Check your email to confirm it, then sign in.";
        return;
    }

    closeModal("authModal");
    showToast(emailAuthMode === "signup" ? "Account created." : "Signed in successfully.");
}

async function handlePhoneAuth(event) {
    event.preventDefault();
    if (!supabaseClient) {
        openAuthModal();
        return;
    }

    const phoneInput = document.getElementById("authPhone").value.trim();
    const phone = normalizePhoneNumber(phoneInput);
    const message = document.getElementById("authMessage");

    if (!phone) {
        message.textContent =
            "Enter a valid phone number. For India, enter your 10-digit mobile number or include +91.";
        return;
    }

    if (!phoneOtpSent) {
        const { error } = await supabaseClient.auth.signInWithOtp({ phone });
        if (error) {
            reportSupabaseError("Unable to send SMS code", error);
            message.textContent = error.message;
            return;
        }
        phoneOtpSent = true;
        document.getElementById("phoneOtpField").hidden = false;
        document.getElementById("authOtp").required = true;
        document.getElementById("phoneAuthSubmit").textContent = "Verify and sign in";
        message.textContent = "Verification code sent. Enter the code from your SMS.";
        return;
    }

    const token = document.getElementById("authOtp").value.trim();
    const { error } = await supabaseClient.auth.verifyOtp({
        phone,
        token,
        type: "sms"
    });
    if (error) {
        reportSupabaseError("Phone verification failed", error);
        message.textContent = error.message;
        return;
    }

    phoneOtpSent = false;
    document.getElementById("phoneOtpField").hidden = true;
    document.getElementById("authOtp").required = false;
    document.getElementById("authOtp").value = "";
    document.getElementById("phoneAuthSubmit").textContent = "Send verification code";
    closeModal("authModal");
    showToast("Signed in successfully.");
}

function normalizePhoneNumber(value) {
    const compact = value.replace(/[\s()-]/g, "");
    const international = /^\+[1-9]\d{7,14}$/;

    if (international.test(compact)) {
        return compact;
    }

    if (/^[6-9]\d{9}$/.test(compact)) {
        return `+91${compact}`;
    }

    if (/^91[6-9]\d{9}$/.test(compact)) {
        return `+${compact}`;
    }

    return null;
}

async function signOut() {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
        reportSupabaseError("Unable to sign out", error);
        return;
    }
    showToast("Signed out.");
}


/* =========================================
   DATE
   ========================================= */

function setMinimumDate() {

    const today =
        getLocalDate();


    document
        .getElementById("bookingDate")
        .min = today;
}


function getLocalDate() {

    const date = new Date();

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            date.getDate()
        ).padStart(2, "0");


    return `${year}-${month}-${day}`;
}


/* =========================================
   RENDER PARKING
   ========================================= */

function renderSpots(spots = parkingSpots) {

    const grid =
        document.getElementById(
            "parkingGrid"
        );


    if (!spots.length) {

        grid.innerHTML = `

            <div class="empty-history">

                <div class="empty-history-icon">
                    🔎
                </div>

                <h3>
                    No parking found
                </h3>

                <p>
                    Try another search or filter.
                </p>

            </div>

        `;

        return;
    }


    grid.innerHTML =
        spots.map(
            spot => {

                const full =
                    spot.available <= 0;


                return `

                    <article class="parking-card">

                        <div class="card-image">

                            <img
                                src="${spot.image}"
                                alt="${spot.name}"
                                loading="lazy"

                                onerror="
                                    this.onerror=null;
                                    this.src='https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=85';
                                "
                            >

                            <span
                                class="status ${full ? "full" : ""}"
                            >
                                ${
                                    full
                                    ? "Full"
                                    : `${spot.available} Spaces`
                                }
                            </span>

                        </div>


                        <div class="card-content">

                            <h3>
                                ${spot.name}
                            </h3>


                            <p class="address">
                                📍 ${spot.address}
                            </p>


                            <div class="card-info">

                                <span class="rating">
                                    ⭐ ${spot.rating}
                                </span>

                                <span class="parking-type">
                                    ${spot.type}
                                </span>

                                <span class="price">
                                    ₹${spot.price}
                                    <small>/hr</small>
                                </span>

                            </div>


                            <button
                                class="reserve-btn"
                                onclick="openBooking(${spot.id})"
                                ${full ? "disabled" : ""}
                            >
                                ${
                                    full
                                    ? "Parking Full"
                                    : "Reserve Parking"
                                }
                            </button>

                        </div>

                    </article>

                `;

            }
        ).join("");
}


/* =========================================
   FILTER + SORT
   ========================================= */

function applyFilters() {

    const search =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();


    const type =
        document
        .getElementById("typeFilter")
        .value;


    const price =
        document
        .getElementById("priceFilter")
        .value;


    const sort =
        document
        .getElementById("sortFilter")
        .value;


    let result =
        parkingSpots.filter(
            spot => {

                const searchMatch =
                    spot.name
                    .toLowerCase()
                    .includes(search)

                    ||

                    spot.address
                    .toLowerCase()
                    .includes(search);


                const typeMatch =
                    type === "all"
                    ||
                    spot.type === type;


                const priceMatch =
                    price === "all"
                    ||
                    spot.price <=
                    Number(price);


                return (
                    searchMatch &&
                    typeMatch &&
                    priceMatch
                );
            }
        );


    if (sort === "priceLow") {

        result.sort(
            (a,b) =>
            a.price - b.price
        );
    }


    if (sort === "priceHigh") {

        result.sort(
            (a,b) =>
            b.price - a.price
        );
    }


    if (sort === "available") {

        result.sort(
            (a,b) =>
            b.available - a.available
        );
    }


    if (sort === "rating") {

        result.sort(
            (a,b) =>
            b.rating - a.rating
        );
    }


    renderSpots(result);
}


/* =========================================
   STATS
   ========================================= */

function updateStats() {

    const locations =
        document.getElementById(
            "totalLocations"
        );


    const available =
        document.getElementById(
            "totalAvailable"
        );


    locations.textContent =
        parkingSpots.length;


    available.textContent =
        parkingSpots.reduce(
            (sum, spot) =>
            sum + spot.available,
            0
        );
}


/* =========================================
   OPEN BOOKING
   ========================================= */

function openBooking(id) {

    if (!currentUser) {
        openAuthModal();
        showToast("Sign in before reserving a parking space.");
        return;
    }

    const spot =
        parkingSpots.find(
            item => item.id === id
        );


    if (!spot) return;


    document
        .getElementById("selectedSpotId")
        .value = spot.id;


    document
        .getElementById("bookingLocation")
        .textContent =
        `${spot.name} • ₹${spot.price}/hour`;


    document
        .getElementById("bookingDate")
        .value =
        getLocalDate();


    document
        .getElementById("bookingTime")
        .value = "";


    document
        .getElementById("bookingDuration")
        .value = "1";


    updateBookingTotal();


    document
        .getElementById("bookingModal")
        .style.display = "flex";
}


/* =========================================
   BOOKING TOTAL
   ========================================= */

function updateBookingTotal() {

    const spotId =
        Number(
            document
            .getElementById("selectedSpotId")
            .value
        );


    const duration =
        Number(
            document
            .getElementById("bookingDuration")
            .value
        );


    const spot =
        parkingSpots.find(
            item => item.id === spotId
        );


    if (!spot) return;


    const total =
        spot.price * duration;


    document
        .getElementById("bookingTotal")
        .textContent =
        `Total: ₹${total}`;
}


/* =========================================
   VALIDATE DATE
   ========================================= */

function validateBookingDate() {

    const selected =
        document
        .getElementById("bookingDate")
        .value;


    if (
        selected &&
        selected < getLocalDate()
    ) {

        alert(
            "Please select today or a future date."
        );


        document
            .getElementById("bookingDate")
            .value =
            getLocalDate();
    }
}


/* =========================================
   CONFIRM BOOKING
   ========================================= */

async function confirmBooking() {

    if (!currentUser || !supabaseClient) {
        openAuthModal();
        return;
    }

    const spotId =
        Number(
            document
            .getElementById("selectedSpotId")
            .value
        );


    const date =
        document
        .getElementById("bookingDate")
        .value;


    const time =
        document
        .getElementById("bookingTime")
        .value;


    const duration =
        Number(
            document
            .getElementById("bookingDuration")
            .value
        );


    if (!date) {

        alert(
            "Please select a parking date."
        );

        return;
    }


    if (!time) {

        alert(
            "Please select a parking time."
        );

        return;
    }


    const spot =
        parkingSpots.find(
            item => item.id === spotId
        );


    if (!spot) {

        alert(
            "Parking location not found."
        );

        return;
    }


    if (spot.available <= 0) {

        alert(
            "This parking location is full."
        );

        return;
    }


    const booking = {
        user_id: currentUser.id,
        location: spot.name,
        address: spot.address,
        type: spot.type,
        date: date,
        time: time,
        duration: duration,
        price:
            spot.price * duration,
        status: "Confirmed"
    };

    const { data, error } = await supabaseClient
        .from("bookings")
        .insert(booking)
        .select("id, location, address, type, date, time, duration, price, status, created_at")
        .single();

    if (error) {
        reportSupabaseError("Unable to save your booking", error);
        return;
    }

    bookings.unshift(data);


    closeModal(
        "bookingModal"
    );


    updateBookingSummary();

    renderBookingHistory();

    renderReservations();


    showToast("🎉 Parking booked successfully!");


    setTimeout(
        scrollToBookings,
        500
    );
}


/* =========================================
   BOOKING SUMMARY
   ========================================= */

function updateBookingSummary() {

    const total =
        bookings.length;


    const upcoming =
        bookings.filter(
            booking =>
            getBookingDateTime(booking)
            >= new Date()
        ).length;


    const spent =
        bookings.reduce(
            (sum, booking) =>
            sum +
            Number(
                booking.price || 0
            ),
            0
        );


    document
        .getElementById(
            "upcomingCount"
        )
        .textContent =
        upcoming;


    document
        .getElementById(
            "bookingCount"
        )
        .textContent =
        total;


    document
        .getElementById(
            "totalSpent"
        )
        .textContent =
        `₹${spent}`;
}


/* =========================================
   BOOKING DATE OBJECT
   ========================================= */

function getBookingDateTime(booking) {

    return new Date(
        `${booking.date}T${booking.time || "00:00"}`
    );
}


/* =========================================
   BOOKING HISTORY
   ========================================= */

function renderBookingHistory() {

    const container =
        document.getElementById(
            "bookingHistory"
        );


    if (!bookings.length) {

        container.innerHTML = `

            <div class="empty-history">

                <div class="empty-history-icon">
                    🅿️
                </div>

                <h3>
                    No booking history
                </h3>

                <p>
                    Book a parking space and
                    your reservation will appear here.
                </p>

            </div>

        `;

        return;
    }


    const sorted =
        [...bookings].sort(
            (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );


    container.innerHTML =
        sorted.map(
            booking => {

                const upcoming =
                    getBookingDateTime(
                        booking
                    ) >= new Date();


                return `

                    <div class="history-item">

                        <div class="history-main">

                            <div class="history-icon">
                                🅿️
                            </div>

                            <div>

                                <h4>
                                    ${escapeHTML(
                                        booking.location
                                    )}
                                </h4>

                                <p>
                                    📍 ${escapeHTML(
                                        booking.address
                                    )}
                                </p>

                            </div>

                        </div>


                        <div class="history-details">

                            <span>
                                📅 ${booking.date}
                            </span>

                            <span>
                                🕐 ${booking.time}
                            </span>

                            <span>
                                ⏱️ ${booking.duration} hr
                            </span>

                            <span class="history-price">
                                ₹${booking.price}
                            </span>

                            <span class="history-status">
                                ${
                                    upcoming
                                    ? "UPCOMING"
                                    : "COMPLETED"
                                }
                            </span>

                            <button
                                class="history-cancel"
                                onclick="cancelBooking('${escapeHTML(booking.id)}')"
                            >
                                Cancel
                            </button>

                        </div>

                    </div>

                `;

            }
        ).join("");
}


/* =========================================
   CANCEL BOOKING
   ========================================= */

async function cancelBooking(id) {

    const booking =
        bookings.find(
            item => item.id === id
        );


    if (!booking) return;


    const confirmCancel =
        confirm(
            `Cancel your booking at ${booking.location}?`
        );


    if (!confirmCancel) return;


    const { error } = await supabaseClient
        .from("bookings")
        .delete()
        .eq("id", id);

    if (error) {
        reportSupabaseError("Unable to cancel your booking", error);
        return;
    }

    bookings = bookings.filter(item => item.id !== id);


    updateBookingSummary();

    renderBookingHistory();

    renderReservations();


    showToast(
        "Booking cancelled successfully."
    );
}


/* =========================================
   CLEAR HISTORY
   ========================================= */

async function clearBookingHistory() {

    if (!bookings.length) {

        showToast(
            "No booking history to clear."
        );

        return;
    }


    const confirmClear =
        confirm(
            "Are you sure you want to clear all booking history?"
        );


    if (!confirmClear) return;


    const { error } = await supabaseClient
        .from("bookings")
        .delete()
        .eq("user_id", currentUser.id);

    if (error) {
        reportSupabaseError("Unable to clear your booking history", error);
        return;
    }

    bookings = [];


    updateBookingSummary();

    renderBookingHistory();

    renderReservations();


    showToast(
        "Booking history cleared."
    );
}


/* =========================================
   MY BOOKINGS MODAL
   ========================================= */

function openReservations() {

    if (!currentUser) {
        openAuthModal();
        showToast("Sign in to view your bookings.");
        return;
    }

    renderReservations();


    document
        .getElementById(
            "reservationsModal"
        )
        .style.display = "flex";
}


function renderReservations() {

    const list =
        document.getElementById(
            "reservationsList"
        );


    if (!bookings.length) {

        list.innerHTML = `

            <div class="empty-history">

                <div class="empty-history-icon">
                    📋
                </div>

                <h3>
                    No bookings yet
                </h3>

                <p>
                    Your reservations will
                    appear here after booking.
                </p>

            </div>

        `;

        return;
    }


    const sorted =
        [...bookings].sort(
            (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );


    list.innerHTML =
        sorted.map(
            booking => `

                <div class="modal-booking">

                    <h4>
                        ${escapeHTML(
                            booking.location
                        )}
                    </h4>

                    <p>
                        📍 ${escapeHTML(
                            booking.address
                        )}
                    </p>

                    <p>
                        📅 ${booking.date}
                    </p>

                    <p>
                        🕐 ${booking.time}
                    </p>

                    <p>
                        ⏱️ ${booking.duration} hour(s)
                    </p>

                    <p>
                        💰
                        <strong>
                            ₹${booking.price}
                        </strong>
                    </p>

                    <button
                        class="modal-cancel"
                        onclick="cancelBooking('${escapeHTML(booking.id)}')"
                    >
                        Cancel Booking
                    </button>

                </div>

            `
        ).join("");
}


/* =========================================
   MODAL
   ========================================= */

function closeModal(id) {

    const modal =
        document.getElementById(id);


    if (modal) {

        modal.style.display =
            "none";
    }
}


/* =========================================
   CLOSE MODAL OUTSIDE
   ========================================= */

document.addEventListener(
    "click",
    function(event) {

        if (
            event.target.classList
            .contains("modal-overlay")
        ) {

            event.target.style.display =
                "none";
        }

    }
);


/* =========================================
   ESCAPE KEY
   ========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key !== "Escape")
            return;


        document
            .querySelectorAll(
                ".modal-overlay"
            )
            .forEach(
                modal => {
                    modal.style.display =
                        "none";
                }
            );

    }
);


/* =========================================
   SCROLL TO BOOKINGS
   ========================================= */

function scrollToBookings() {

    document
        .getElementById(
            "booking-dashboard"
        )
        .scrollIntoView({
            behavior: "smooth"
        });
}


/* =========================================
   TOAST
   ========================================= */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(
        function () {

            toast.classList.remove(
                "show"
            );

        },
        3000
    );
}


/* =========================================
   SECURITY / TEXT
   ========================================= */

function escapeHTML(value) {

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );
}
