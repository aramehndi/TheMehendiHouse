const express = require("express");
const crypto = require("crypto");
const mongoose = require("mongoose");

const Booking = require("../models/Booking");
const authenticate = require("../middleware/authenticate");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

// These prices must match frontend/src/data/services.js.
const servicePrices = {
  "bridal-mehendi": { name: "Bridal Mehendi", price: 2999 },
  "engagement-mehendi": { name: "Engagement Mehendi", price: 1999 },
  "wedding-guest": { name: "Wedding Guest Mehendi", price: 799 },
  "festival-mehendi": { name: "Festival Mehendi", price: 999 },
  "arabic-mehendi": { name: "Festival Mehendi", price: 999 },
  "rajasthani-mehendi": { name: "Rajasthani Mehendi", price: 2499 },
  "minimal-mehendi": { name: "Minimal Mehendi", price: 599 },
  "baby-shower": { name: "Baby Shower Mehendi", price: 1499 },
  "party-festival": { name: "Party & Festival Mehendi", price: 999 },
};

const packages = {
  classic: { name: "Classic", factor: 1 },
  signature: { name: "Signature", factor: 1.65 },
  royal: { name: "Royal", factor: 2.3 },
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

const bookingStatuses = ["pending", "confirmed", "cancelled", "completed"];

const paymentStatuses = ["unpaid", "pending", "paid", "failed", "refunded"];

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function makeReference() {
  return `MH${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// --------------------------------------------------
// CUSTOMER: CREATE BOOKING
// POST /api/bookings
// --------------------------------------------------

router.post("/", authenticate, async (req, res, next) => {
  try {
    const {
      serviceId,
      packageId,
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

      serviceId: clean(serviceId),
      serviceName: service.name,
      packageId: clean(packageId),
      packageName: selectedPackage.name,

      // Artist selection has been removed.
      artistId: "",
      artistName: "",

      date: clean(date),
      time: clean(time),
      eventType: clean(eventType),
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

// --------------------------------------------------
// CUSTOMER: VIEW OWN BOOKINGS
// GET /api/bookings/my-bookings
// --------------------------------------------------

router.get("/my-bookings", authenticate, async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select(
        "reference serviceName packageName date time totalPrice advanceAmount paymentPreference status paymentStatus createdAt",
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

// --------------------------------------------------
// ADMIN: VIEW ALL BOOKINGS
// GET /api/bookings/admin/all
// Optional query: status, paymentStatus, search, page, limit
// --------------------------------------------------

router.get("/admin/all", authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { status, paymentStatus, search } = req.query;

    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 20),
    );

    const filter = {};

    if (status) {
      if (!bookingStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking status filter.",
        });
      }

      filter.status = status;
    }

    if (paymentStatus) {
      if (!paymentStatuses.includes(paymentStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid payment status filter.",
        });
      }

      filter.paymentStatus = paymentStatus;
    }

    if (typeof search === "string" && search.trim()) {
      const searchRegex = new RegExp(
        escapeRegex(search.trim().slice(0, 100)),
        "i",
      );

      filter.$or = [
        { reference: searchRegex },
        { customerName: searchRegex },
        { phone: searchRegex },
        { email: searchRegex },
        { serviceName: searchRegex },
        { city: searchRegex },
      ];
    }

    const [bookings, total] = await Promise.all([
      Booking.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Booking.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      bookings,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

// --------------------------------------------------
// ADMIN: VIEW ONE BOOKING
// GET /api/bookings/admin/:id
// --------------------------------------------------

router.get("/admin/:id", authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    const booking = await Booking.findById(id).lean();

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    return res.json({
      success: true,
      booking,
    });
  } catch (error) {
    next(error);
  }
});

// --------------------------------------------------
// ADMIN: UPDATE BOOKING STATUS
// PATCH /api/bookings/admin/:id/status
// Body: { "status": "confirmed" }
// --------------------------------------------------

router.patch(
  "/admin/:id/status",
  authenticate,
  requireAdmin,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const status = clean(req.body.status);

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking ID.",
        });
      }

      if (!bookingStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Choose a valid booking status.",
        });
      }

      const booking = await Booking.findByIdAndUpdate(
        id,
        { $set: { status } },
        { new: true, runValidators: true },
      );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found.",
        });
      }

      return res.json({
        success: true,
        message: "Booking status updated successfully.",
        booking,
      });
    } catch (error) {
      next(error);
    }
  },
);

// --------------------------------------------------
// ADMIN: UPDATE PAYMENT STATUS
// PATCH /api/bookings/admin/:id/payment
// Body: { "paymentStatus": "paid" }
// --------------------------------------------------

router.patch(
  "/admin/:id/payment",
  authenticate,
  requireAdmin,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const paymentStatus = clean(req.body.paymentStatus);

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking ID.",
        });
      }

      if (!paymentStatuses.includes(paymentStatus)) {
        return res.status(400).json({
          success: false,
          message: "Choose a valid payment status.",
        });
      }

      const booking = await Booking.findByIdAndUpdate(
        id,
        { $set: { paymentStatus } },
        { new: true, runValidators: true },
      );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found.",
        });
      }

      return res.json({
        success: true,
        message: "Payment status updated successfully.",
        booking,
      });
    } catch (error) {
      next(error);
    }
  },
);

module.exports = router;
