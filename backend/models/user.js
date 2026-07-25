const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  // Basic Info
  name: { 
    type: String, 
    required: true, 
    trim: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    lowercase: true,
    trim: true
  },
  password: { 
    type: String, 
    required: true 
  },  
  phone: { 
    type: String, 
    required: true,
    unique: true
  },
  role: { 
    type: String, 
    enum: ['user', 'admin'], 
    default: 'user' 
  },

  // Profile
  profileImage: { 
    type: String, 
    default: null 
  },
  gender: { 
    type: String, 
    enum: ['male', 'female', 'other'], 
    default: null 
  },
  dateOfBirth: { 
    type: Date, 
    default: null 
  },

  // Address
  address: {
    street:  { type: String, default: null },
    city:    { type: String, default: null },
    state:   { type: String, default: null },
    pincode: { type: String, default: null }
  },

  // Location
  location: {
    latitude:  { type: Number, default: null },
    longitude: { type: Number, default: null }
  },

  // Emergency Contact
  emergencyContact: {
    name:  { type: String, default: null },
    phone: { type: String, default: null },
    relation: { type: String, default: null }
  },

  // Account Status
  isVerified:  { type: Boolean, default: false },
  isActive:    { type: Boolean, default: true  },
  isBanned:    { type: Boolean, default: false },

  // Stats
  totalRequests:   { type: Number, default: 0 },
  completedRequests: { type: Number, default: 0 },
  cancelledRequests: { type: Number, default: 0 },

  // Auth
  otp:           { type: String,  default: null },
  otpExpiry:     { type: Date,    default: null },
  resetToken:    { type: String,  default: null },
  resetTokenExpiry: { type: Date, default: null },
  lastLogin:     { type: Date,    default: null }

}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// Compare password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);



/////////////Review.js///////////////////////////////

const reviewSchema = new mongoose.Schema({
  // People Involved
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  providerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'ServiceProvider', 
    required: true 
  },
  requestId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'ServiceRequest', 
    required: true,
    unique: true  // one review per request
  },

  // Rating
  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },

  // Detailed Ratings
  detailedRatings: {
    punctuality:  { type: Number, min: 1, max: 5, 
      default: null },
    behavior:     { type: Number, min: 1, max: 5,
       default: null },
    workQuality:  { type: Number, min: 1, max: 5, 
      default: null },
    pricing:      { type: Number, min: 1, max: 5, 
      default: null }
  },

  // Review Content
  comment: { 
    type: String, 
    default: null 
  },
  images: [{ type: String }], // proof photos

  // Privacy
  isAnonymous: { 
    type: Boolean, 
    default: false 
  },

  // Provider Reply
  providerReply: {
    comment:   { type: String, default: null },
    repliedAt: { type: Date,   default: null }
  },

  // Helpful Count
  helpful: { type: Number, default: 0 },

  // Status
  isActive: { type: Boolean, default: true }

}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);




 