import mainDB from '../config/dbConn.js';
import Listing from '../models/listing.js';
import initData from './data.js';
mainDB();

const initDB = async () => {
  await Listing.deleteMany({});
  await Listing.insertMany(initData.data);
};

initDB();
