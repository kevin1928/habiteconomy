const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// Google Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID || 'your_google_client_id',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'your_google_client_secret',
    callbackURL: "/api/users/auth/google/callback"
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ googleId: profile.id });
      if (user) return done(null, user);

      user = await User.findOne({ email: profile.emails[0].value });
      if (user) {
        user.googleId = profile.id;
        await user.save();
        return done(null, user);
      }

      user = new User({
        googleId: profile.id,
        name: profile.displayName,
        email: profile.emails[0].value,
        password: Math.random().toString(36).slice(-8), // Dummy password for social users
        avatar: profile.photos[0]?.value
      });
      await user.save();
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  }
));

// GitHub Strategy
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID || 'your_github_client_id',
    clientSecret: process.env.GITHUB_CLIENT_SECRET || 'your_github_client_secret',
    callbackURL: "/api/users/auth/github/callback"
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ githubId: profile.id });
      if (user) return done(null, user);

      const email = profile.emails && profile.emails[0]?.value ? profile.emails[0].value : `${profile.username}@github.com`;
      user = await User.findOne({ email: email });
      if (user) {
        user.githubId = profile.id;
        await user.save();
        return done(null, user);
      }

      user = new User({
        githubId: profile.id,
        name: profile.displayName || profile.username,
        email: email,
        password: Math.random().toString(36).slice(-8),
        avatar: profile.photos[0]?.value
      });
      await user.save();
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  }
));

module.exports = passport;
