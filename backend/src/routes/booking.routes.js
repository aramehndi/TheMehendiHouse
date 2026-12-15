const express = require("express");
const crypto = require("crypto");
const Booking = require("../models/Booking");
const authenticate = require("../middleware/authenticate");

const router = express.Router();

// These prices must match frontend/src/data/services.js.
// The backend uses these values to calculate the final estimate.
const servicePrices = {
  "bridal-mehndi": { name: "Bridal Mehndi", price: 2999 },
  "engagement-mehndi": { name: "Engagement Mehndi", price: 1999 },
  "wedding-guest": { name: "Wedding Guest Mehndi", price: 799 },
  "arabic-mehndi": { name: "Arabic Mehndi", price: 999 },
  "rajasthani-mehndi": { name: "Rajasthani Mehndi", price: 2499 },
  "minimal-mehndi": { name: "Minimal Mehndi", price: 599 },
  "baby-shower": { name: "Baby Shower Mehndi", price: 1499 },
  "party-festival": { name: "Party & Festival Mehndi", price: 999 },
};

const packages = {
  classic: { name: "Classic", factor: 1 },
  signature: { name: "Signature", factor: 1.65 },
  royal: { name: "Royal", factor: 2.3 },
};

const artists = {
  "neha-sharma": "Neha Sharma",
  "riya-verma": "Riya Verma",
  "simran-singh": "Simran Singh",
  "pooja-kumari": "Pooja Kumari",
  "ankita-rao": "Ankita Rao",
  "aisha-khan": "Aisha Khan",
};

const slots = ["09:00 AM", "11:00 AM", "01:00 PM", "03:00 PM", "05:00 PM"];
const eventTypes = [
  "Wedding",
  "Engagement",
  "Baby shower",
  "Festival",
  "Birthday / party",
  "Other",
];

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function makeReference() {
  return `MH${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
}

// POST /api/bookings
router.post("/", authenticate, async (req, res, next) => {
  try {
    const {
      serviceId,
      packageId,
      artistId,
      date,
      time,
      eventType,
      people,
      customerName,
      phone,
      email,
      address,
      city,
      pin,
      notes,
      paymentPreference,
    } = req.body;

    const service = servicePrices[clean(serviceId)];
    const selectedPackage = packages[clean(packageId)];
    const artistName = artists[clean(artistId)];

    if (!service) {
      return res.status(400).json({
        success: false,
        message: "Please choose a valid service.",
      });
    }

    if (!selectedPackage) {
      return res.status(400).json({
        success: false,
        message: "Please choose a valid package.",
      });
    }

    if (!artistName) {
      return res.status(400).json({
        success: false,
        message: "Please choose a valid artist.",
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(clean(date))) {
      return res.status(400).json({
        success: false,
        message: "Please choose a valid event date.",
      });
    }

    const tomorrow = new Date();
   tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, "0"),
      String(tomorrow.getDate()).padStart(2, "0"),
    ].join("-");

    if (date < minDate) {
      return res.status(400).json({
        success: false,
        message: "Please choose a date from tomorrow onwards.",
      });
    }

    if (!slots.includes(clean(time))) {
      return res.status(400).json({
        success: false,
        message: "Please choose a valid time slot.",
      });
    }

    if (!eventTypes.includes(clean(eventType))) {
      return res.status(400).json({
        success: false,
        message: "Please choose a valid event type.",
      });
    }

    const guestCount = Number(people);

    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 100) {
      return res.status(400).json({
        success: false,
        message: "People count must be between 1 and 100.",
      });
    }

    const customer = clean(customerName);
    const mobile = clean(phone);
    const customerEmail = clean(email).toLowerCase();
    const eventAddress = clean(address);
    const eventCity = clean(city);
    const pincode = clean(pin);
    const specialNotes = clean(notes);
    const preference = clean(paymentPreference);

    if (!customer || customer.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid customer name.",
      });
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit Indian mobile number.",
      });
    }

    if (customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address.",
      });
    }

    if (
      !eventAddress ||
      eventAddress.length > 500 ||
      !eventCity ||
      eventCity.length > 100 ||
      !/^\d{6}$/.test(pincode)
    ) {
      return res.status(400).json({
        success: false,
        message: "Check your address, city and 6-digit pincode.",
      });
    }

    if (specialNotes.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Special instructions must be under 2000 characters.",
      });
    }

    if (!["advance", "full"].includes(preference)) {
      return res.status(400).json({
        success: false,
        message: "Choose advance or full payment preference.",
      });
    }

    // Calculate all prices on the server.
    const basePrice = service.price * selectedPackage.factor;
    const extrasPrice = Math.max(0, guestCount - 1) * 250;
    const travelCharge = eventCity.toLowerCase() === "patna" ? 0 : 300;
    const totalPrice = Math.round(basePrice + extrasPrice + travelCharge);
    const advanceAmount = Math.ceil(totalPrice * 0.3);

    const booking = await Booking.create({
      reference: makeReference(),
      user: req.user._id,
      serviceId,
      serviceName: service.name,
      packageId,
      packageName: selectedPackage.name,
      artistId,
      artistName,
      date,
      time,
      eventType,
      people: guestCount,
      customerName: customer,
      phone: mobile,
      email: customerEmail,
      address: eventAddress,
      city: eventCity,
      pin: pincode,
      notes: specialNotes,
      basePrice,
      extrasPrice,
      travelCharge,
      totalPrice,
      advanceAmount,
      paymentPreference: preference,
      status: "pending",
      paymentStatus: "unpaid",
    });

    return res.status(201).json({
      success: true,
      message: "Your booking request has been saved.",
      booking: {
        reference: booking.reference,
        service: booking.serviceName,
        package: booking.packageName,
        artist: booking.artistName,
        date: booking.date,
        time: booking.time,
        total: booking.totalPrice,
        advance: booking.advanceAmount,
        paymentPreference: booking.paymentPreference,
        status: booking.status,
        createdAt: booking.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/bookings/my-bookings
router.get("/my-bookings", authenticate, async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select(
        "reference serviceName packageName artistName date time totalPrice advanceAmount paymentPreference status paymentStatus createdAt",
      )
      .lean();

    return res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
