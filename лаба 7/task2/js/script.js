$(document).ready(function () {

  $('.burger').on('click', function () {
    $('#menu').toggleClass('active');
    $(this).toggleClass('active');
  });

  $('#menu a').on('click', function () {
    $('#menu').removeClass('active');
    $('.burger').removeClass('active');
  });

});

