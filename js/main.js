(function ($) {
    "use strict";
    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Service carousel
    $(".service-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            }
        }
    });


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });

    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });


    // Team carousel
    $(".team-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ]
    });
    
})(jQuery);


 (function() {
  const WA_NUMBER = "919894018168";

  const openBtn = document.getElementById("openEnquiry2");
  const overlay = document.getElementById("enquiryOverlay");
  const closeBtns = [document.getElementById("closeEnquiry"), document.getElementById("closeEnquiry2")];
  const form = document.getElementById("enquiryForm");

  const waMain = document.getElementById("wa-link-main");
  const waFab = document.getElementById("wa-fab");

  // Open modal
  openBtn.onclick = () => overlay.classList.add("active");
  closeBtns.forEach(btn => btn.onclick = () => overlay.classList.remove("active"));
  overlay.onclick = e => { if (e.target === overlay) overlay.classList.remove("active"); };

  // Submit -> WhatsApp
  form.onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById("enq-name").value.trim();
    const phone = document.getElementById("enq-phone").value.trim();
    const cat = document.getElementById("enq-cat").value.trim();
    const msg = document.getElementById("enq-msg").value.trim();

    let text = "*Quick Enquiry from Website*%0A";
    if (name) text += `*Name:* ${name}%0A`;
    if (phone) text += `*Phone:* ${phone}%0A`;
    if (cat) text += `*Requirement:* ${cat}%0A`;
    if (msg) text += `*Message:* ${msg}%0A`;

    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank");
    form.reset();
    overlay.classList.remove("active");
  };

  // WhatsApp buttons
  waMain.onclick = waFab.onclick = function(e) {
    e.preventDefault();
    window.open(`https://wa.me/${WA_NUMBER}?text=Hello Kanna Tiles Mart, I would like to enquire about your tiles and showroom timings.`, "_blank");
  };
})();