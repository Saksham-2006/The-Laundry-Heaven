import "dotenv/config";
import express from "express";
import cors from "cors";
import transporter from "./mailer.js";
transporter.verify((error, success) => {
  if (error) {
    console.error("SMTP Verify Error:", error);
  } else {
    console.log("SMTP Server is ready.");
  }
});
const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://the-laundry-heaven-chi.vercel.app",
    ],
    methods: ["GET", "POST"],
    credentials: true,
  })
);
app.use(express.json());

const PORT = process.env.PORT || 3001;
app.get("/api/reviews", async (req, res) => {
  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${process.env.PLACE_ID}`,
      {
        headers: {
          "X-Goog-Api-Key": process.env.GOOGLE_API_KEY,
          "X-Goog-FieldMask": "displayName,rating,userRatingCount,reviews",
        },
      },
    );

    const data = await response.json();

    res.json({
      businessName: data.displayName.text,
      rating: data.rating,
      totalReviews: data.userRatingCount,
      reviews: data.reviews,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Something went wrong.",
    });
  }
});
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Please fill in all required fields.",
      });
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Contact Form - ${name}`,
      html: `
                <h2>New Contact Form Submission</h2>

                <p><strong>Name:</strong> ${name}</p>

                <p><strong>Email:</strong> ${email}</p>

                <p><strong>Phone:</strong> ${phone || "Not provided"}</p>

                <p><strong>Message:</strong></p>

                <p>${message}</p>
            `,
    });

    res.json({
      message: "Message sent successfully!",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to send message.",
    });
  }
});

app.post("/api/book-service", async (req, res) => {
  try {
    const { name, phone, address, service, pickupDate, pickupTime } = req.body;

    if (!name || !phone || !address || !service || !pickupDate || !pickupTime) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields.",
      });
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Contact Form - ${name}`,
      html: `
              <h2>New Booking Request</h2>

              <p><strong>Name:</strong> ${name}</p>

              <p><strong>Phone:</strong> ${phone}</p>

              <p><strong>Address:</strong> ${address}</p>

              <p><strong>Service:</strong> ${service}</p>

              <p><strong>Pickup Date:</strong> ${pickupDate}</p>

              <p><strong>Pickup Time:</strong> ${pickupTime}</p>
`,
    });

    res.json({
      success: true,
      message: "Booking request received! We'll contact you shortly.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to send booking request.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
