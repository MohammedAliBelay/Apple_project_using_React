import $ from "jquery";
function attachToggle() {
  if ($(window).width() <= 768) {
    $(".footer-links-wrapper h3")
      .off("click")
      .on("click", function () {
        $(this).next("ul").slideToggle();
        $(this).toggleClass("iconRotator");
      });
  } else {
    $(".footer-links-wrapper ul").show();
    $(".footer-links-wrapper h3").removeClass("iconRotator");
    $(".footer-links-wrapper h3").off("click"); // remove click events
  }
}
attachToggle();
$(window).resize(function () {
  // Run on window resize

  attachToggle();
});
export default attachToggle;
