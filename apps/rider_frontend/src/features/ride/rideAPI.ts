export async function createRide() {
  const token = localStorage.getItem("token");

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const pickupLat = pos.coords.latitude;
          const pickupLng = pos.coords.longitude;

          const response = await fetch("http://localhost:8080/auth/ride", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              pickupLat,
              pickupLng,
              dropLat: pickupLat + 0.01, // temporary
              dropLng: pickupLng + 0.01,
            }),
          });

          const data = await response.json();
          resolve(data);
        } catch (error) {
          reject(error);
        }
      },
      (err) => {
        console.error("Location error:", err);
        reject(err);
      }
    );
  });
}