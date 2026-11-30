import http from "k6/http";
import { check } from "k6";

// k6 run post.js

export const options = {
  vus: 10,
  duration: "10s",
};



export default function () {
  const payload = JSON.stringify({
    name: "Jugal",
    email: "jugal@example.com",
  });

  const params = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const response = http.post(
    "http://localhost:9000/signup",
    payload,
    params
  );

  check(response, {
    "status is 201": (r) => r.status === 201,
  });
}