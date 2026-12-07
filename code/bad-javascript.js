const APIKEY = process.env.API_KEY;
const secret = process.env.SECRET;
const dbString = process.env.DB;
const baseUrl = process.env.BASEURL;
const url = process.env.URL;
function processUserData(id, name) {
  if (typeof id === 'number' && typeof name === 'string') {
    // Process the data
  } else {
    throw new Error("Invalid input");
  }
}
