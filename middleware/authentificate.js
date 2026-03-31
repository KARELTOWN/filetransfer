import { ExtractJwt, Strategy as JwtStrategy } from "passport-jwt";
let options = {};
options.secretOrKey = process.env.authKey;
options.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
options.issuer = process.env.ISSUER?.toString() ?? "http://localhost:3000";
options.passReqToCallback = true;
import passport from "passport";
import User from "../models/User.js";
import { redisClient } from "../config/redis.js";
import userRepository from "../repository/userRepository.js";
passport.use(
  new JwtStrategy(options, async function (request, jwt_payload, done) {
    try {
      let token = ExtractJwt.fromAuthHeaderAsBearerToken()(request);
      let token_blacklist = await redisClient.get(token);
      if (token_blacklist) {
        done(null, false);
      } else {
        let user = await userRepository().findById(jwt_payload.id);
        if (!user) {
          done(null, false);
        } else {
          done(null, user);
        }
      }
    } catch (err) {
      console.error(err);
      done(err, false);
    }
  }),
);

export let isAuthentificate = passport.authenticate("jwt", { session: false });
