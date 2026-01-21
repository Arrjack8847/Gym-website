const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzCOvnprXhV5kbrrgRu5AKLPtas2RSVMHXcd8lYLNX13tj-otgwVoOBWBRSa8OfbCs/exec";

const form = document.getElementById("leadForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "Submitting...";

  const data = Object.fromEntries(new FormData(form).entries());
  data.source = "gym-website";

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data),
    });

    form.reset();
    msg.textContent = "✅ Submitted!";
  } catch (err) {
    console.error(err);
    msg.textContent = "❌ Error: " + err.message;
  }
});
