const lightbutton = document.querySelector("#lightbutton");
const birdIcon = document.querySelector("#lightbutton i");

let lightMode = true;

lightbutton.onclick = function() {
    if (lightMode) {
        // DARK MODE
        document.body.style.background = "black";
        document.body.style.color = "white";
        birdIcon.style.color = "black"; // turn the bird black
    } else {
        // LIGHT MODE
        document.body.style.background = "white";
        document.body.style.color = "black";
        birdIcon.style.color = "white"; // or whatever color you want in light mode
    }
    lightMode = !lightMode;
};


function filterItems() {
  const input = document.getElementById("searchingbar").value.toUpperCase();

  // Get all category blocks
  const categories = document.querySelectorAll(".category");

  categories.forEach(category => {
    const items = category.getElementsByTagName("li");
    let matched = false;

    // Check each li inside the category
    for (let i = 0; i < items.length; i++) {
      const text = items[i].textContent.toUpperCase();
      if (text.includes(input)) {
        matched = true;
        break; // no need to check more
      }
    }

    // Show or hide the entire category
    category.style.display = matched ? "" : "none";
  });
}
