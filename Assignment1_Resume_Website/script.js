$(function () {
  $('h2').click(function () { $(this).next().slideToggle(); });   // click heading to collapse/expand
  $('.sec').hide().slideDown(700);                                // fade-in effect on load
});
