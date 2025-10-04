const functions = require("firebase-functions");
const admin = require("firebase-admin");
const fetch = require("node-fetch");

admin.initializeApp();

const region = "asia-southeast1";

exports.getAiTutorResponse = functions.region(region).https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "Anda harus login untuk menggunakan fitur ini."
    );
  }

  const userMessage = data.message;
  if (!userMessage) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Pesan tidak boleh kosong."
    );
  }

  const geminiApiKey = "AIzaSyDWY29ZfkanVou5J9oQ277KiP08ES3Xnoo"; // PERINGATAN: Kunci API tidak aman di sini
  if (!geminiApiKey) {
    throw new functions.https.HttpsError(
      "internal",
      "Konfigurasi API Key untuk Gemini tidak ditemukan."
    );
  }

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${geminiApiKey}`;

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Anda adalah AI Personal Trainer yang ahli dalam fitness, nutrisi, dan motivasi. Berikan respons dalam bahasa Indonesia yang ramah, memotivasi, dan berdasarkan ilmu olahraga yang benar.

Pertanyaan: ${userMessage}

Jawab dengan detail namun mudah dipahami:`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 800,
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new functions.https.HttpsError(
        "internal",
        `Gagal memanggil Gemini API: ${errorText}`
      );
    }

    const responseData = await response.json();

    if (responseData.candidates && responseData.candidates[0] && responseData.candidates[0].content && responseData.candidates[0].content.parts[0]) {
      return responseData.candidates[0].content.parts[0].text;
    } else {
        // Log the problematic response for debugging
        console.error("Invalid response format from Gemini API:", JSON.stringify(responseData, null, 2));
        throw new functions.https.HttpsError(
            "internal",
            "Format respons dari Gemini API tidak valid."
        );
    }

  } catch (error) {
    console.error("Error di Cloud Function:", error);
    if (error instanceof functions.https.HttpsError) {
      throw error;
    }
    throw new functions.https.HttpsError("internal", "Terjadi kesalahan internal di server.");
  }
});