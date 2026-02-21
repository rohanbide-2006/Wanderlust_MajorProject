const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/")
  .get(wrapAsync(listingController.index)) //INDEX ROUTE
  //CREATE ROUTE
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing),
  );

// Trending route
router.get("/trending", wrapAsync(listingController.trendingListings));

// Room route
router.get("/rooms", wrapAsync(listingController.roomListings));

// Iconic route
router.get("/iconic_cities", wrapAsync(listingController.iconicListings));

// Mountain route
router.get("/mountains", wrapAsync(listingController.mountainListings));

// Castle route
router.get("/castles", wrapAsync(listingController.castleListings));

// Pool route
router.get("/amazingpools", wrapAsync(listingController.poolListings));

// Camping route
router.get("/camping", wrapAsync(listingController.campingListings));

// Farm route
router.get("/farms", wrapAsync(listingController.farmListings));

// Arctic route
router.get("/arctic", wrapAsync(listingController.arcticListings));

// Dome route
router.get("/dome", wrapAsync(listingController.domeListings));

// Boat route
router.get("/boats", wrapAsync(listingController.boatListings));

// search
router.get("/search", wrapAsync(listingController.searchListings));

// New route
router.get("/new", isLoggedIn, listingController.renderNewForm);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing)) //SHOW ROUTE
  //UPDATE ROUTE
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing),
  )
  //DELETE ROUTE
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// Edit route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm),
);

module.exports = router;
