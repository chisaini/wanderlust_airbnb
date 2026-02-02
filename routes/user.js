const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

router
  .route("/signup")
  .get(userController.userSignupGet)//signupGet route
  .post(wrapAsync(userController.userSignupPost));//signupPost route

router
  .route("/login")
  .get(userController.userLoginGet)//loginGet route
  .post(                          //loginPost route
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.userLoginPost,
  );

router.get("/logout", userController.userLogout);//logout route

module.exports = router;
