import sharp from "sharp";
import fs from "fs";
import path from "path";

export const handler = async (event) => {
  const key = event.key;
  const inputPath = path.join("uploads", key);

  if (!fs.existsSync(inputPath)) {
    throw new Error("File not found: " + inputPath);
  }

  const fileName = path.basename(key, path.extname(key));
  const outputFolder = path.join("variants", fileName);

  if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder, { recursive: true });
  }

  const sizes = [
    { name: "thumb_sm", width: 300 },
    { name: "thumb_md", width: 800 },
    { name: "thumb_lg", width: 1600 }
  ];

  const metadata = {
    original: key,
    processed_at: new Date().toISOString(),
    variants: []
  };

  for (const size of sizes) {
    const outputPath = path.join(outputFolder, size.name + ".jpg");

    await sharp(inputPath)
      .rotate()
      .resize(size.width)
      .jpeg({ quality: 85 })
      .toFile(outputPath);

    console.log("Generated: " + outputPath);

    metadata.variants.push({
      name: size.name,
      width: size.width,
      path: outputPath
    });
  }

  // Save metadata JSON
  const metaJsonPath = path.join(outputFolder, "meta.json");
  fs.writeFileSync(metaJsonPath, JSON.stringify(metadata, null, 2));

  console.log("Metadata written: " + metaJsonPath);

  return {
    message: "Variants + metadata created successfully",
    file: key
  };
};
