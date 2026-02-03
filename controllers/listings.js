const { model } = require("mongoose");
const Listing=require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient=mbxGeocoding({accessToken:mapToken});

module.exports.index = async (req, res) => {
  const { search } = req.query;

  let allListings;

  if (search) {
    const regex = new RegExp(search, "i");
    
    allListings = await Listing.find({
      $or: [
        { title: regex },
        { location: regex },
        { country: regex },
      ],
    });
  } else {
    allListings = await Listing.find({});
  }

  res.render("listings/index.ejs", {
    allListings,
    search,
  });
};


module.exports.renderNewform=(req, res) => {
  res.render("listings/new.ejs");
};
module.exports.newPost = async (req, res) => {
  const response = await geocodingClient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 1,
    })
    .send();

  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.geometry = response.body.features[0].geometry;


    newListing.image = {
      url: req.file.secure_url,//image URL
      filename: req.file.public_id,// image filename
      
    };
    console.log(req.file.path,"..",req.file.filename);
  

  await newListing.save();

  console.log(newListing); // TEMP DEBUG

  req.flash("success", "New listing Created");
  res.redirect("/listings");
};


module.exports.renderEditForm=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Listing you requested for  does not exist!");
      res.redirect("/listings");
    }
    let originalImageUrl= listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/w_250");
    res.render("listings/edit.ejs", { listing,originalImageUrl });
};

module.exports.editPut=async (req, res) => {
    let { id } = req.params;
    let listing =await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if(typeof req.file!=="undefined"){
    let url=req.file.secure_url;
    let filename=req.file.public_id;
    listing.image={url,filename};
    await listing.save();
    }
    req.flash("success", "Listing Updated");
    res.redirect(`/listings/${id}`);
};

module.exports.showRoute=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
      .populate({ path: "reviews", populate: { path: "author" } })
      .populate("owner");
    if (!listing) {
      req.flash("error", "Listing you requested for  does not exist!");
      res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};

module.exports.deleteRoute=async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "listing Deleted");
    res.redirect("/listings");
  };