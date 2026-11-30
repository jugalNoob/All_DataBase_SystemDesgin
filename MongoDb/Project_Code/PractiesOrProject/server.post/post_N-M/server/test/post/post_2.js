import http from "k6/http";
import { check } from "k6";

export const options = {
  scenarios: {
    post_test: {
      executor: "constant-arrival-rate",

      rate: 167,
      timeUnit: "1s",

      duration: "60s",

      preAllocatedVUs: 100,
      maxVUs: 1000,
    },
  },
};

export default function () {
  const payload = JSON.stringify({
    name: `Jugal-${__VU}-${__ITER}`,
    email: `jugal-${__VU}-${__ITER}@example.com`,
  });

  const response = http.post(
    "http://localhost:9000/post",
    payload,
    {
      headers: {
        "Content-Type": "application/json",
      },
      timeout: "10s",
    }
  );

  check(response, {
    "status is 201": (r) => r.status === 201,
  });
}