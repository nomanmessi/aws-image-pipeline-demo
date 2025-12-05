# 🖼️ AWS Image Processing Pipeline (Local Simulation Demo)

A minimal, production-style image processing pipeline designed to demonstrate how AWS serverless workflows operate — implemented locally for easy testing.

This project simulates a **real AWS S3 → Lambda → S3 image-processing pipeline**, but runs **100% locally with no AWS account needed**.
It is built as a **professional portfolio demo** to showcase backend/serverless engineering skills for:

* Freelance clients
* Recruiters
* Technical interviews
* Portfolio websites
* Learning serverless pipelines

The logic is **fully compatible** with a real AWS Lambda deployment.

---

## 🚀 Features

* Simulated **S3 → Lambda** architecture
* Auto-orientation for rotated images (`.rotate()`)
* Generates **three variants**:

  * `thumb_sm.jpg` (300px)
  * `thumb_md.jpg` (800px)
  * `thumb_lg.jpg` (1600px)
* Produces a detailed **meta.json** file:

  * original filename
  * timestamp
  * variant info
  * paths
* Clean Lambda-style code structure
* Local-only (no billing, no AWS signup)
* Easy to run and extend
* Production-ready logic (swap fs → S3 SDK to deploy)

---

## 📁 Folder Structure

```
aws-image-pipeline-demo/
│
├── uploads/                # Simulated S3 input bucket
│   └── photo_1.jpg
├── variants/               # Output folder for processed images
│   └── photo_1/            # Folder named after the original file name
│       ├── thumb_sm.jpg
│       ├── thumb_md.jpg
│       ├── thumb_lg.jpg
│       └── meta.json
│
├── lambda_handler.js       # Lambda-like image processor
├── simulate_s3_event.js    # Simulates an S3 event trigger
├── package.json
└── README.md
```

---

## 🧪 How to Run the Demo

### 1️⃣ Install dependencies

```
npm install
```

### 2️⃣ Add an image to the uploads folder

Example:

```
uploads/photo_1.jpg
```

### 3️⃣ Run the simulated S3 → Lambda trigger

```
node simulate_s3_event.js photo_1.jpg
```

### 4️⃣ Output appears here:

```
variants/photo_1/
  thumb_sm.jpg
  thumb_md.jpg
  thumb_lg.jpg
  meta.json
```

---

## 📸 The following images show the pipeline execution and outputs.

### **1. Project Structure**

<img src="screenshots/project_structure.png" width="600">

### **2. Running the Pipeline**

<img src="screenshots/pipeline_run.png" width="600">

### **3. Variants Output**

<img src="screenshots/output_structure.png" width="600">

### **4. Metadata JSON**

<img src="screenshots/meta_json.png" width="600">

### **5. Architecture Diagram**

<img src="screenshots/project_flow.png" width="600">

---

## 📄 Example meta.json Output

```json
{
  "original": "photo_1.jpg",
  "processed_at": "2025-12-06T13:02:55.122Z",
  "variants": [
    { "name": "thumb_sm", "width": 300, "path": "variants/photo_1/thumb_sm.jpg" },
    { "name": "thumb_md", "width": 800, "path": "variants/photo_1/thumb_md.jpg" },
    { "name": "thumb_lg", "width": 1600, "path": "variants/photo_1/thumb_lg.jpg" }
  ]
}
```

---

## 🏗️ Architecture Diagram

```mermaid
flowchart LR
    A[Upload Image to uploads/] --> B[Simulated S3 Event Trigger]
    B --> C[lambda_handler.js]

    C --> D[Generate Variants]
    C --> E[Write meta.json]

    D --> FS[thumb_sm.jpg]
    D --> FM[thumb_md.jpg]
    D --> FL[thumb_lg.jpg]

    E --> META[meta.json]

    FS --> F[variants/photo_1/]
    FM --> F
    FL --> F
    META --> F
```

---

## 🧠 AWS Deployment Notes

To deploy this pipeline on AWS:

* Replace local filesystem reads/writes with:

  ```js
  import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
  ```
* Use **S3 PutObject events** to trigger Lambda
* Store metadata in:

  * S3 JSON file, or
  * DynamoDB
* Optionally move heavy processing to:

  * SQS workflow
  * Step Functions
  * Lambda concurrency

Everything else stays the **same** — the processing logic is already production-ready.

---

## 💡 Engineering Highlights

* Shows **real backend/serverless thinking**
* Demonstrates **clean engineering structure**
* Event-driven design (S3 → Lambda)
* Concrete results (images + metadata)
* Strong documentation & architecture diagram
* Looks like a **real-world pipeline** used in:

  * photo platforms
  * SaaS apps
  * media automation
  * mobile app backends

---

## 📜 License

Free for personal, commercial, and portfolio use.
