(function ($) {
    "use strict";
    var windowOn = $(window);
    



    $(document).ready( function() { 
  
    //   windowOn.on('load', function () {
    //     wowAnimation();
    // });

    // stiky-menu
      windowOn.on('scroll', function () {
        var scroll = windowOn.scrollTop();
        if (scroll < 100) {
          $("#tp-sticky-header").removeClass("sticky-header");
        } else {
          $("#tp-sticky-header").addClass("sticky-header");
        }
      });



      // scrollsmooth

   gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

   if ($('#smooth-wrapper').length && $('#smooth-content').length) {

      gsap.config({
         nullTargetWarn: false,
      });

      let smoother = ScrollSmoother.create({
         smooth: 1.35,
         effects: true,
         smoothTouch: 0.1,
         normalizeScroll: false,
         ignoreMobileResize: true,
      });
   }
    window.scrollTo(0, 0);




      
          // back-to-top
      var btn = $('#button');

      $(window).scroll(function() {
        if ($(window).scrollTop() > 300) {
          btn.addClass('show');
        } else {
          btn.removeClass('show');
        }
      });
      
      btn.on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({scrollTop:0}, '300');
      });


    // mobile menu 
    var tpMenuWrap = $('.tp-mobile-menu-active > ul').clone();
    var tpSideMenu = $('.tp-offcanvas-menu nav');
    tpSideMenu.append(tpMenuWrap);
    if ($(tpSideMenu).find('.sub-menu, .tp-mega-menu').length != 0) {
      $(tpSideMenu).find('.sub-menu, .tp-mega-menu').parent().append('<button class="tp-menu-close"><i class="fas fa-chevron-right"></i></button>');
    }

    var sideMenuList = $('.tp-offcanvas-menu nav > ul > li button.tp-menu-close, .tp-offcanvas-menu nav > ul li.has-dropdown > a');
    $(sideMenuList).on('click', function (e) {
      e.preventDefault();
      if (!($(this).parent().hasClass('active'))) {
        $(this).parent().addClass('active');
        $(this).siblings('.sub-menu, .tp-mega-menu').slideDown();
      } else {
        $(this).siblings('.sub-menu, .tp-mega-menu').slideUp();
        $(this).parent().removeClass('active');
      }
    });



    $(".tp-offcanvas-toogle").on('click', function(){
      $(".tp-offcanvas").addClass("tp-offcanvas-open");
      $(".tp-offcanvas-overlay").addClass("tp-offcanvas-overlay-open");
    });
    $(".tp-offcanvas-close-toggle,.tp-offcanvas-overlay").on('click', function(){
      $(".tp-offcanvas").removeClass("tp-offcanvas-open");
      $(".tp-offcanvas-overlay").removeClass("tp-offcanvas-overlay-open");
    });


    // data bg img 
    $("[data-background]").each(function () {
        $(this).css("background-image", "url(" + $(this).attr("data-background") + ")")
    })

    // data bg color
    $("[data-bg-color]").each(function () {
        $(this).css("background-color", $(this).attr("data-bg-color"))
    })

    // data bg color
    $("[data-color]").each(function () {
        $(this).css("color", $(this).attr("data-color"))
    })

   //==========popup-image ===========

    $('.popup-image').magnificPopup({
        type: 'image'
        // other options
    });
   //==========popup-video ===========

    $('.popup-video').magnificPopup({
        type: 'iframe'
        // other options
    });

   //==========popup-gallery ===========

    $('.popup-gallery').magnificPopup({
      type: 'image',
      gallery:{
        enabled:true
      }
    });
   //==========hero-slider-active ===========
    
    if (jQuery(".hero__active").length > 0) {
      let sliderActive1 = ".hero__active";
      let sliderInit1 = new Swiper(sliderActive1, {
        spaceBetween: 0,
        effect: "fade",
        autoplay: true,
        speed : 1000,
        loop : true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
  
        a11y: false,
      });
  
      function animated_swiper(selector, init) {
        let animated = function animated() {
          $(selector + " [data-animation]").each(function () {
            let anim = $(this).data("animation");
            let delay = $(this).data("delay");
            let duration = $(this).data("duration");
  
            $(this)
              .removeClass("anim" + anim)
              .addClass(anim + " animated")
              .css({
                webkitAnimationDelay: delay,
                animationDelay: delay,
                webkitAnimationDuration: duration,
                animationDuration: duration,
              })
              .one(
                "webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend",
                function () {
                  $(this).removeClass(anim + " animated");
                }
              );
          });
        };
        animated();
        // Make animated when slide change
        init.on("slideChange", function () {
          $(sliderActive1 + " [data-animation]").removeClass("animated");
        });
        init.on("slideChange", animated);
      }
  
      animated_swiper(sliderActive1, sliderInit1);
    }
  

        //==========hero-slider-active ===========
        
        var swiper = new Swiper(".hero-thumb-active", {
          spaceBetween: 0,
          slidesPerView: 1,
          effect: "fade",
          autoplay: true,
          speed : 3000,
          loop : true,
          autoplay: {
              delay: 2000,
              disableOnInteraction: false,
          },
        });
   //==========hero-slider-active ===========

        var swiper2 = new Swiper(".hero-slider-active", {
          spaceBetween: 0,
          effect: "fade",
          autoplay: true,
          speed: 3000,
          autoplay: {
              delay: 2000,
              disableOnInteraction: false,
          },
          thumbs: {
            swiper: swiper,
          },
      });


    //==========  sarvices slider  ===========

    var swiper = new Swiper(".tp-sarvices-active", {
        slidesPerView: 3,
        spaceBetween: 24,
        loop : true,
        speed : 3000,
        autoplay :{
         delay : 2000,
         disableOnInteraction : false,
        },
        keyboard: {
            enabled: true,
        },
        breakpoints: {
            0: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 3,
            }
          },
    });
    //
   //==========  sarvices slider  ===========

    var swiper = new Swiper(".tp-testi-box-active", {
        slidesPerView: 2,
        spaceBetween: 0,
        loop : true,
        speed : 3000,
        autoplay :{
         delay : 2000,
         disableOnInteraction : false,
        },
        keyboard: {
            enabled: true,
        },
        navigation: {
          nextEl: ".tp-next",
          prevEl: ".tp-prev",
      },
        breakpoints: {
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 2,
            }
          },
    });

    //========== portfolio slider  ===========

    var swiper = new Swiper(".tp-portfolio-active", {
        slidesPerView: 4,
        spaceBetween: 30,
        loop : true,
        speed : 3000,
        autoplay :{
         delay : 2000,
         disableOnInteraction : false,
        },
        keyboard: {
            enabled: true,
        },
        breakpoints: {
            0: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 4,
            }
          },
    });
      //========== portfolio slider  ===========

    
    var swiper = new Swiper(".tp-portfolio-active-short", {
        slidesPerView: 4,
        spaceBetween: 24,
        loop : true,
        speed : 3000,
        autoplay :{
         delay : 2000,
         disableOnInteraction : false,
        },
        keyboard: {
            enabled: true,
        },
        navigation: {
          nextEl: ".tp-portfolio-next",
          prevEl: ".tp-portfolio-prev",
      },
        breakpoints: {
            0: {
              slidesPerView: 1,
            },
            568: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 4,
            }
          },
    });
    // 
   //========== portfolio slider  ===========

    var swiper = new Swiper(".tp-portfolio-active-short-2", {
        slidesPerView: 4,
        spaceBetween: 24,
        loop : true,
        speed : 3000,
        autoplay :{
         delay : 2000,
         disableOnInteraction : false,
        },
        keyboard: {
            enabled: true,
        },
        navigation: {
          nextEl: ".tp-portfolio-next",
          prevEl: ".tp-portfolio-prev",
      },
        breakpoints: {
            0: {
              slidesPerView: 1,
            },
            568: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 4,
            }
          },
    });

         //========== tp-pf-active ===========


    var swiper = new Swiper(".tp-pf-active", {
        slidesPerView: 3,
        spaceBetween: 24,
        loop : true,
        speed : 3000,
        autoplay :{
         delay : 2000,
         disableOnInteraction : false,
        },
        keyboard: {
            enabled: true,
        },
        navigation: {
          nextEl: ".tp-portfolio-next",
          prevEl: ".tp-portfolio-prev",
      },
        breakpoints: {
            0: {
              slidesPerView: 1,
            },
            568: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 3,
            }
          },
    });

         //========== testimonail slider ===========

    var swiper = new Swiper(".tp-testimonail-active", {
        slidesPerView: 1,
        loop : true,
        speed : 3000,
        autoplay :{
         delay : 2000,
         disableOnInteraction : false,
        },
        keyboard: {
            enabled: true,
        },
        navigation: {
          nextEl: ".tp-testimonail-next",
          prevEl: ".tp-testimonail-prev",
      },
    });

         //==========tp-testi-thumb-active===========

    var swiper__thumb = new Swiper(".tp-testi-thumb-active", {
      loop: true,
      spaceBetween: 16,
      slidesPerView: 4,
      freeMode: true,
      watchSlidesProgress: true,
      autoplay : {
        speed : 5000,
      },
    });

         //==========tp-testi-content-active===========

    var swiper__content = new Swiper(".tp-testi-content-active", {
      loop: true,
      spaceBetween: 10,
      navigation: {
        nextEl: ".tp-testi-next",
        prevEl: ".tp-testi-prev",
      },
      speed : 3000,
      autoplay :{
       delay : 2000,
       disableOnInteraction : false,
      },
      thumbs: {
        swiper: swiper__thumb,
      },
    });
  
         //==========tpblogpost__thumb-activ===========

        var swiper = new Swiper(".tpblogpost__thumb-active", {
          slidesPerView: 1,
          loop : true,
          speed : 5000,
          autoplay :{
            delay : 2000,
            disableOnInteraction : false,
          },
          keyboard: {
              enabled: true,
          },
          navigation: {
            nextEl: ".tp-testimonail-next",
            prevEl: ".tp-testimonail-prev",
        },
      });

  //==========counterUp===========

    $('.counterUp').counterUp({
      delay: 10,
      time: 1000,
    });

  //==========circle-text===========

    gsap.to(".circle-text", {
      rotation: 360,
      duration: 8,
      repeat: -1,
      ease: "linear"
    });
  //==========circle-text===========


  //==========faq-shadow===========

    $(document).ready(function() {
      $(".tp-faq-item").on('click' ,function() {
        $(".tp-faq-item").removeClass("active"); // All elements remove active class
        $(this).addClass("active"); // Add active class to clicked element
      });
    });
  //==========faq-shadow===========


  //==========Hover Active===========

    var hoverClasses = $(".hover-active");
    hoverClasses.on("mouseenter", function() {
            $(hoverClasses).removeClass("active");
            $(this).addClass("active");
        }
    );
  //==========Hover Active===========

  //==========wowAnimation===========

  //   function wowAnimation() {
  //     var wow = new WOW({
  //         boxClass: 'wow',
  //         animateClass: 'animated',
  //         offset: 0,
  //         mobile: false,
  //         live: true
  //     });
  //     this.init();
  // }
  new WOW().init();
  
  //==========wowAnimation===========
    
  //==========text-anim===========

  if ($('.text-anim').length > 0) {
    let splitTitleLines = gsap.utils.toArray(".text-anim");
    splitTitleLines.forEach(splitTextLine => {
       const tl = gsap.timeline({
          scrollTrigger: {
             trigger: splitTextLine,
             start: 'top 90%',
             end: 'bottom 60%',
             scrub: false,
             markers: false,
             toggleActions: 'play none none none'
          }
       });

       const itemSplitted = new SplitText(splitTextLine, { type: "words, lines" });
       gsap.set(splitTextLine, { perspective: 400 });
       itemSplitted.split({ type: "lines" })
       tl.from(itemSplitted.lines, {
          duration: 1,
          delay: 0.3,
          opacity: 0,
          rotationX: -80,
          force3D: true,
          transformOrigin: "top center -50",
          stagger: 0.1
       });
    });
 }

  //==========text-anim===========

 //=================text-anim-1===================

  if ($('.text-anim-1').length > 0) {
    let pr = gsap.utils.toArray(".text-anim-1");
    pr.forEach(pb => {
       const tl = gsap.timeline({
          scrollTrigger: {
             trigger: pb,
             start: 'top 90%',
             end: 'bottom 60%',
             scrub: false,
             markers: false,
             toggleActions: 'play none none none'
          }
       });

       const itemSplitted = new SplitText(pb, { type: "chars" });
       gsap.set(pb, { perspective: 400 });
       itemSplitted.split({ type: "chars" })
       tl.from(itemSplitted.chars, {
          y: 20,
          autoAlpha: 0,
          stagger: 0.05,
          duration : .1,
       });
    });
 }

 //===============text-anim-1===================


//================== text-anim-2==============

  if ($('.text-anim-2').length > 0) {
    let pr = gsap.utils.toArray(".text-anim-2");
    pr.forEach(pb => {
       const tl = gsap.timeline({
          scrollTrigger: {
             trigger: pb,
             start: 'top 80%',
             end: 'bottom 50%',
             scrub: false,
             markers: false,
             toggleActions: 'play none none none'
          }
       });

       const itemSplitted = new SplitText(pb, { type: "lines" });
       gsap.set(pb, { perspective: 400 });
       itemSplitted.split({ type: "lines" })
       tl.from(itemSplitted.lines, {
          opacity: 0,
          y: 50,
          skewY: 0,
          transformOrigin: "50% 50% -50px",
          stagger: 0.35,
          duration: 2.5,
          ease: "power2.out"
       });
    });
 }

//================== text-anim-2==============



//================== text-anim-3==============

if ($('.text-anim-3').length > 0) {
  let pr = gsap.utils.toArray(".text-anim-3");
  pr.forEach(pb => {
     const tl = gsap.timeline({
        scrollTrigger: {
           trigger: pb,
           start: 'top 90%',
           end: 'bottom 60%',
           scrub: false,
           markers: false,
           toggleActions: 'play none none none'
        }
     });

     const itemSplitted = new SplitText(pb, { type: "chars" });
     gsap.set(pb, { perspective: 400 });
     itemSplitted.split({ type: "chars" })
     tl.from(itemSplitted.chars, {
      duration: 1.5,
      opacity: 0,
      scale: 0,
      y: 100,
      rotationX: 150,
      transformOrigin: "0% 50% -50",
      ease: "back",
      stagger: 0.03
     });
  });
}

//================== text-anim-3==============
//================== text-anim-4==============

if ($('.text-anim-4').length > 0) {
  let pr = gsap.utils.toArray(".text-anim-4");
  pr.forEach(pb => {
     const tl = gsap.timeline({
        scrollTrigger: {
           trigger: pb,
           start: 'top 90%',
           end: 'bottom 60%',
           scrub: false,
           markers: false,
           toggleActions: 'play none none none'
        }
     });

     const itemSplitted = new SplitText(pb, { type: "lines" });
     gsap.set(pb, { perspective: 400 });
     itemSplitted.split({ type: "lines" })
     tl.from(itemSplitted.lines, {
      // y: -100,
      // opacity: 0,
      // rotation: "random(-80, 80)",
      // duration: 0.7, 
      // ease: "back",
      // stagger: 0.15
        rotationX: -80,
        transformOrigin: "50% 50% -100px",
        opacity: 0,
        duration: 2, 
        ease: "power3",
        stagger: 0.25
     });
  });
}

//================== text-anim-4==============

//================== text-anim-5==============

if ($('.text-anim-5').length > 0) {
  let pr = gsap.utils.toArray(".text-anim-5");
  pr.forEach(pb => {
     const tl = gsap.timeline({
        scrollTrigger: {
           trigger: pb,
           start: 'top 90%',
           end: 'bottom 60%',
           scrub: false,
           markers: false,
           toggleActions: 'play none none none'
        }
     });

     const itemSplitted = new SplitText(pb, { type: "lines" });
     gsap.set(pb, { perspective: 400 });
     itemSplitted.split({ type: "lines" })
     tl.from(itemSplitted.lines, {
      duration: 2.5,
          opacity: 0,
          x: -100,
          stagger: 0.3,
          ease: "expo.out"
     });
  });
}

//================== text-anim-5==============
//================== text-anim-5==============

if ($('.text-anim-6').length > 0) {
  let pr = gsap.utils.toArray(".text-anim-6");
  pr.forEach(pb => {
     const tl = gsap.timeline({
        scrollTrigger: {
           trigger: pb,
           start: 'top 90%',
           end: 'bottom 70%',
           scrub: false,
           markers: false,
           toggleActions: 'play none none none'
        }
     });

     const itemSplitted = new SplitText(pb, { type: "words" ,aria : "hidden"});
     gsap.set(pb, { perspective: 400 });
     itemSplitted.split({ type: "words" })
     tl.from(itemSplitted.words, {
      opacity: 0,
      duration: 2.0,
      filter : "blur",
      ease: "sine.out",
      stagger: 0.1,
     });
  });
}

//================== text-anim-5==============
//================== text-anim-5==============

if ($('.text-anim-7').length > 0) {
  let pr = gsap.utils.toArray(".text-anim-7");
  pr.forEach(pb => {
     const tl = gsap.timeline({
        scrollTrigger: {
           trigger: pb,
           start: 'top 50%',
           end: 'bottom 70%',
           scrub: false,
           markers: false,
           toggleActions: 'play none none none'
        }
     });

     const itemSplitted = new SplitText(pb, { type: "chars" ,});
     gsap.set(pb, { perspective: 400 });
     itemSplitted.split({ type: "chars" })
     tl.from(itemSplitted.chars, {
      y: 20,
      autoAlpha: 0,
      stagger: 0.05,
      filter : blur(1),
     });
  });
}

//================== text-anim-5==============

// gsap.registerPlugin(SplitText);

// document.fonts.ready.then(() => {
//   gsap.set(".container", { opacity: 1 });
//   let split = SplitText.create(".animate-me", { type: "words", aria: "hidden" });

//   gsap.from(split.words, {
//     opacity: 0,
//     duration: 2,
//     ease: "sine.out",
//     stagger: 0.1,
//   });
// });


//================== jarallax==============

jarallax(document.querySelectorAll('.jarallax'), {
  speed: 0.2
});

//================== jarallax==============

//================== Mouse Cursor==============

 function mousecursor() {
  if ($("body")) {
      const e = document.querySelector(".cursor-inner"),
          t = document.querySelector(".cursor-outer");
      let n,
          i = 0,
          o = !1;
      (window.onmousemove = function(s) {
          o ||
              (t.style.transform =
                  "translate(" + s.clientX + "px, " + s.clientY + "px)"),
              (e.style.transform =
                  "translate(" + s.clientX + "px, " + s.clientY + "px)"),
              (n = s.clientY),
              (i = s.clientX);
      }),
      $("body").on("mouseenter", "a, .cursor-pointer", function() {
              e.classList.add("cursor-hover"), t.classList.add("cursor-hover");
          }),
          $("body").on("mouseleave", "a, .cursor-pointer", function() {
              ($(this).is("a") && $(this).closest(".cursor-pointer").length) ||
              (e.classList.remove("cursor-hover"),
                  t.classList.remove("cursor-hover"));
          }),
          (e.style.visibility = "visible"),
          (t.style.visibility = "visible");
  }
}
$(function() {
  mousecursor();
});
//================== Mouse Cursor==============


    })    
    
    windowOn.on('load', function () {
      //$("#loading").delay(2000).fadeOut(500);
      $("#loading").fadeOut(500);
  });
      
})(jQuery);