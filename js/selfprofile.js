import * as all from "./all.js";
import { app, db, auth } from "./utils.js";
import { initprofile2 } from "./profile.js"



all.setZoom();  
all.signInAnonymouslyIfNeeded().then(() => {
    console.log(uid);
}).catch(error => {
  console.log('だめでした');
  console.log(error);
});