const API_BASE = "https://3apiapiapi.execute-api.us-east-1.amazonaws.com";

// =============================
// CREATE SHORT LINK
// =============================
async function shorten() {
  const longUrl = document.getElementById("longUrl").value;

  if (!longUrl) {
    alert("Please enter a URL");
    return;
  }

  try {
    const res = await fetch(API_BASE + "/links", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ target_url: longUrl })
    });

    const data = await res.json();

    if (!data.short_code) {
      alert("Error creating short link");
      return;
    }

    const shortUrl = API_BASE + "/" + data.short_code;

    document.getElementById("result").innerHTML = `
      <p>Short URL:
        <a href="${shortUrl}" target="_blank">
          ${shortUrl}
        </a>
      </p>
    `;

  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong.");
  }
}


// =============================
// LOAD DASHBOARD DATA
// =============================
async function loadDashboard() {
  const tableBody = document.querySelector("#linksTable tbody");
  const totalLinksEl = document.getElementById("totalLinks");
  const totalClicksEl = document.getElementById("totalClicks");

  if (!tableBody) return; // Only run on dashboard

  try {
    const res = await fetch(API_BASE + "/admin/links");
    const data = await res.json();

    let totalClicks = 0;
    tableBody.innerHTML = "";

    data.forEach(item => {
      totalClicks += item.click_count;

      const shortUrl = API_BASE + "/" + item.code;

      tableBody.innerHTML += `
        <tr>
          <td><a href="${shortUrl}" target="_blank">${shortUrl}</a></td>
          <td>${item.target_url}</td>
          <td>${item.click_count}</td>
        </tr>
      `;
    });

    if (totalLinksEl) totalLinksEl.innerText = data.length;
    if (totalClicksEl) totalClicksEl.innerText = totalClicks;

  } catch (error) {
    console.error("Dashboard load error:", error);
  }
}

// Run dashboard loader automatically
document.addEventListener("DOMContentLoaded", loadDashboard);