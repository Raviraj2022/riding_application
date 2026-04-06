import Redis from "ioredis";

export const redis = new Redis({
  host: "127.0.0.1", // Pointing to your WSL instance
  port: 6379,
  // Add a retry strategy so your app doesn't crash if WSL is sleeping
  retryStrategy(times) {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
});