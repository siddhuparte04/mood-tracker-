document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("loginform");
  const list = document.getElementById("moodList");

  async function loadmoods() {
    const res = await fetch("/moods");
    const moods = await res.json();

    list.innerHTML = "";
    moods.forEach((entry, index) => {
      const li = document.createElement("li");
      li.textContent = `${entry.date} - ${entry.mood} - ${entry.reason}`;

      const delBtn = document.createElement("button");
      const newdiv = document.createElement("div");
      newdiv.style.display = "flex";
      newdiv.style.alignItems = "center";
      newdiv.style.gap = "8px";
      const img = document.createElement("img");
      img.src = "delete.png";
      img.id = "btnimg";
      delBtn.id = "delbtn";
      delBtn.appendChild(img);
      delBtn.onclick = async () => {
        await fetch(`/moods/${index}`, { method: "DELETE" });
        loadmoods();
      };
      newdiv.appendChild(li);
      newdiv.appendChild(delBtn);
      list.appendChild(newdiv);
    });
  }

  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const date = document.getElementById("date").value;
      const mood = document.getElementById("mood").value;
      const reason = document.getElementById("reason").value;

      const response = await fetch("/moods", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, mood, reason }),
      });

      const result = await response.text();
      console.log(result);

      form.reset();
      alert("Data saved!");
    });
  }
  loadmoods();
});
