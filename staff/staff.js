// Renders the staff section into #staff-root using global `staffData` from staff-data.js
(function () {
  function renderStaffSection() {
    const root = document.getElementById("staff-root");
    if (!root) return;

    // Build section markup
    const section = document.createElement("section");
    section.id = "staff";
    section.className = "section";
    section.innerHTML = `
      <h2>Our Staff Team</h2>
      <div class="staff-search">
        <input type="text" id="staffSearch" placeholder="Search staff members..." />
      </div>
      <div class="staff-container"></div>
    `;

    root.appendChild(section);

    const staffContainer = section.querySelector(".staff-container");
    const searchInput = section.querySelector("#staffSearch");

    // Render staff groups (include car and roblox link when present)
    function renderAll(data) {
      staffContainer.innerHTML = "";
      data.forEach((rankGroup) => {
        const rankSection = document.createElement("div");
        rankSection.className = "rank-section";
        rankSection.innerHTML = `
          <h3>${rankGroup.rank}</h3>
          <div class="staff-grid">
            ${rankGroup.members
              .map(
                (member) => `
                  <div class="card staff-card">
                      <h4>${member.name}</h4>
                      <p class="staff-role">${member.role}</p>
                      <p class="staff-discord"><i class="fab fa-discord"></i> ${
                        member.discord
                      }</p>
                      <p class="staff-joined">Joined ${member.joinDate}</p>
                      <div class="staff-achievements">
                        ${member.achievements
                          .map(
                            (achievement) =>
                              `<span class="achievement-badge">${achievement}</span>`
                          )
                          .join("")}
                      </div>
                      ${
                        member.roblox
                          ? `<a class="roblox-button" href="${member.roblox}" target="_blank" rel="noopener">
                              <i class="fab fa-roblox"></i> View Profile
                            </a>`
                          : ""
                      }
                  </div>
              `
              )
              .join("")}
          </div>
        `;
        staffContainer.appendChild(rankSection);
      });
    }

    // Initial render
    if (typeof staffData !== "undefined") {
      renderAll(staffData);
    } else {
      staffContainer.innerHTML =
        "<p>No staff data found. Edit staff/staff-data.js to add staff.</p>";
    }

    // Simple search (filters by name, role, car or roblox URL/username)
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) return renderAll(staffData);
      const filtered = staffData
        .map((group) => ({
          rank: group.rank,
          members: group.members.filter((m) => {
            const fields = [m.name, m.role, m.car, m.roblox]
              .filter(Boolean)
              .join(" ")
              .toLowerCase();
            return fields.includes(q);
          }),
        }))
        .filter((g) => g.members.length > 0);
      renderAll(filtered);
    });
  }

  // Wait for DOM
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderStaffSection);
  } else {
    renderStaffSection();
  }
})();
