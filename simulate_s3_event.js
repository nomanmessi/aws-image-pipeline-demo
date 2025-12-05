import { handler } from "./lambda_handler.js";

const key = process.argv[2];

if (!key) {
  console.error("\nUsage: node simulate_s3_event.js <filename>");
  console.error("Example: node simulate_s3_event.js photo.jpg\n");
  process.exit(1);
}

const event = {
  bucket: "local-s3-bucket",
  key: key
};

handler(event)
  .then(res => console.log("\nResult:", res))
  .catch(err => console.error("\nError:", err));
