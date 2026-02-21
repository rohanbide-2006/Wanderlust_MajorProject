const Listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
};

module.exports.trendingListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Trending" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No trending listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.roomListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Rooms" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No rooms listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.iconicListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Iconic cities" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No iconic city listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.mountainListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Mountains" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No mountain listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.castleListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Castles" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No castle listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.poolListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Amazing pools" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No amazing pools listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.campingListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Camping" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No camping listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.farmListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Farms" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No farms listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.arcticListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Arctic" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No arctic listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.domeListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Dome" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No dome listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.boatListings = async (req, res) => {
  const allListings = await Listing.find({ category: "Boats" });
  if (allListings.length === 0) {
    req.flash("error", "Sorry! No boat listings found.");
    return res.redirect("/listings");
  }
  res.render("listings/index.ejs", { allListings });
};

module.exports.searchListings = async (req, res) => {
  let { location } = req.query;

  if (!location || location.trim() === "") {
    req.flash("error", "Please enter a location to search.");
    return res.redirect("/listings");
  }

  location = location.trim();

  const allListings = await Listing.find({
    location: { $regex: location, $options: "i" },
  });

  if (allListings.length === 0) {
    req.flash("error", `No listings found in "${location}".`);
    return res.redirect("/listings");
  }

  res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new");
};

module.exports.createListing = async (req, res, next) => {
  let location = req.body.listing.location;

  const geoURL = `https://nominatim.openstreetmap.org/search?format=json&q=${location}`;
  const geoRes = await fetch(geoURL);
  const geoData = await geoRes.json();

  if (!geoData.length) return res.send("Location not found");

  const lat = geoData[0].lat;
  const lon = geoData[0].lon;

  let url = req.file.path;
  let filename = req.file.filename;
  let newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };
  newListing.geometry = {
    type: "Point",
    coordinates: [lon, lat],
  };
  let savedListing = await newListing.save();
  console.log(savedListing);
  req.flash("success", "New listing created!");
  res.redirect("/listings");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing you are requested dose not exist!");
    return res.redirect("/listings");
  }
  res.render("listings/show.ejs", { listing });
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing you are requested dose not exist!");
    return res.redirect("/listings");
  }
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
  res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let existedListing = await Listing.findById(id);
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  let location = req.body.listing.location;
  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }
  if (location && location !== existedListing.location) {
    const geoURL = `https://nominatim.openstreetmap.org/search?format=json&q=${location}`;
    const geoRes = await fetch(geoURL);
    const geoData = await geoRes.json();

    if (!geoData.length) return res.send("Location not found");

    const lat = geoData[0].lat;
    const lon = geoData[0].lon;
    listing.geometry = {
      type: "Point",
      coordinates: [lon, lat],
    };
    await listing.save();
    console.log("Location Updated");
  }
  req.flash("success", "Listing was updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", "Listing was deleted!");
  res.redirect("/listings");
};
