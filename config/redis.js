import redis from "redis";

export let redisClient = redis.createClient({
  socket: {
    port: 6379,
    host: "localhost",
  },
});
try {
  redisClient.on("error", (err) => {
    console.error(err);
  });
  await redisClient.connect();
  console.log("Connexion redis effectuée");
} catch (err) {
  console.error(err);
}
