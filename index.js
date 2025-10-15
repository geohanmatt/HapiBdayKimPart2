

<script>
const details = document.querySelector("#smooth");
const content = details.querySelector(".content");

details.addEventListener("toggle", () => {
  if (details.open) {
    const sectionHeight = content.scrollHeight;
    content.style.maxHeight = sectionHeight + "px";
  } else {
    content.style.maxHeight = "0";
  }
});
</script>