import { createClient } from "redis";

export const redisClient = createClient({
  username: "default",
  password: "2vxcDUZ7dl8hmZwEV7qCwLTnz5qpWWEV",
  socket: {
    host: "redis-16251.crce204.eu-west-2-3.ec2.redns.redis-cloud.com",
    port: 16251,
  },
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));

await redisClient.connect();

await redisClient.set("foo", "bar");
const result = await redisClient.get("foo");
console.log(result);
