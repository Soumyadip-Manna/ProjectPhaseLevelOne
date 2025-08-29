import express from 'express';
const listingRouter = express.Router();
import Listing from '../models/listing.js';

//Index Route
//@route -- /listings
listingRouter.get('/', async (req, res) => {
  const allListings = await Listing.find({});
  res.render('listings/index.ejs', { allListings });
});

//New Route
//@route -- /listings/new
listingRouter.get('/new', (req, res) => {
  res.render('listings/new.ejs');
});

//Show Route
//@route -- /listings/:id
listingRouter.get('/:id', async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  res.render('listings/show.ejs', { listing });
});

//create Route
//@route -- /listings
listingRouter.post('/', async (req, res) => {
  console.log(req.body.listing);
  const newChat = new Listing(req.body.listing);
  await newChat.save();
  res.redirect('/listings');
});

//Edit route
//@route -- /listings/:id/edit
listingRouter.get('/:id/edit', async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  res.render('listings/edit.ejs', { listing });
});

//Update route
//@route -- /listings/:id
listingRouter.put('/:id', async (req, res) => {
  let { id } = req.params;
  const updateListing = await Listing.findByIdAndUpdate(
    id,
    { ...req.body.listing },
    {
      new: true,
      runValidators: true,
    }
  );
  console.log(updateListing);
  res.redirect(`/listings/${id}`);
});

//Delete route
//@route -- /listings/:id
listingRouter.delete('/:id', async (req, res) => {
  let { id } = req.params;
  const deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  res.redirect('/listings');
});

export default listingRouter;
