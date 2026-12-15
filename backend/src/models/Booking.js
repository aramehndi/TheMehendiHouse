const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    reference: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // The authenticated customer who created this booking
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Service and package details
    serviceId: {
      type: String,
      required: true,
      trim: true,
    },
    serviceName: {
      type: String,
      required: true,
      trim: true,
    },
    packageId: {
      type: String,
      required: true,
      trim: true,
    },
    packageName: {
      type: String,
      required: true,
      trim: true,
    },

    // Artist selection is optional
    artistId: {
      type: String,
      default: "",
      trim: true,
    },
    artistName: {
      type: String,
      default: "",
      trim: true,
    },

    // Event schedule
    date: {
      type: String,
      required: true,
      trim: true,
    },
    time: {
      type: String,
      required: true,
      trim: true,
    },
    eventType: {
      type: String,
      required: true,
      trim: true,
    },
    people: {
      type: Number,
      required: true,
      min: 1,
      max: 500,
    },

    // Customer and event location details
    customerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 254,
      default: "",
    },
    address: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    city: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    pin: {
      type: String,
      required: true,
      trim: true,
      maxlength: 12,
    },
    notes: {
      type: String,
      default: "",
      trim: true,
      maxlength: 2000,
    },

    // Final prices in INR, calculated by the backend
    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },
    extrasPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    travelCharge: {
      type: Number,
      required: true,
      min: 0,
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    advanceAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    paymentPreference: {
      type: String,
      enum: ["advance", "full"],
      default: "advance",
    },

    // Creating a booking does not mean payment has been received
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "pending", "paid", "failed", "refunded"],
      default: "unpaid",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Booking", bookingSchema);
