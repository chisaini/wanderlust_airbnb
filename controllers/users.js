const User = require("../models/user.js");

module.exports.userSignupGet=(req, res) => {
  res.render("users/signup.ejs");
};


module.exports.userSignupPost=async (req, res) => {
    try {
      let { username, email, password } = req.body;
      const newUser = new User({ email, username });
      const resigteredUser = await User.register(newUser, password);
      req.login(resigteredUser,(err)=>{
        if(err){
          return next(err);
        }
        req.flash("success","Wellcome to wonderlust!");
        res.redirect("/listings");
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect("/signup");
    }
};

module.exports.userLoginGet= (req, res) => {
  res.render("users/login.ejs");
};

module.exports.userLoginPost=(req, res) => {
    req.flash("success","wellcome to wanderlust you are logged in!");
    let redirectUrl=res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
    
};


module.exports.userLogout=(req,res,next)=>{
  req.logout((err)=>{
    if(err){
      return next(err);
    }
    req.flash("success","you are logged out!");
    res.redirect("/listings");
  })
};