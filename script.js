const API_BASE = "https://irisdualmodel-api-backend.onrender.com";

async function predict(modelType) {
  const inputField = document.getElementById("features");
  const raw = inputField.value.trim();
  const arr = raw.split(",").map((x) => parseFloat(x));

  const endpoint = modelType === "tree" ? "/predict_tree" : "/predict_logistic";

  try {
    const res = await fetch(API_BASE + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ features: arr }),
    });

    const data = await res.json();
    document.getElementById("output").textContent = JSON.stringify(
      data,
      null,
      2
    );
  } catch (err) {
    document.getElementById("output").textContent = "Error: " + err;
  }
}
