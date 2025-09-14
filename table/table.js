const rows = document.querySelectorAll("#flowerTable tr");

rows.forEach((row, index) => {
  if (index === 0) return; // Skip header row
  row.addEventListener("click", () => {
    // Remove highlight from all rows
    rows.forEach((r, i) => {
      if (i !== 0) r.classList.remove("highlight");
    });
    // Add highlight to clicked row
    row.classList.add("highlight");
  });
});
