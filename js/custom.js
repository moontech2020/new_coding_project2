
(function($){
    $(document).ready(function(){
        $('.sidebar-toggle-icon').click(function(){
            $('.main-menu').toggleClass('rightt');
            $('.top-line').toggleClass('top-bars');
            $('.middle-line').toggleClass('middle-bars');
            $('.bottom-line').toggleClass('bottom-bars');
            
        });

        // sticky menu
        $(window).scroll(function(){
            var wh = $(this).scrollTop();
            
            if(wh){
                $('.menu-fxd').addClass('menu-sticky');
            }else{
                $('.menu-fxd').removeClass('menu-sticky');
            }
            
        });
    });

    // ebook Carousel 

        $('.service-slider').owlCarousel({
            loop: true,
            margin: 15,
            nav: true,
            autoplay: true,
            autoplayTimeout: 5000,
            responsive: {
                0: {
                    items: 1
                },
                767: {
                    items: 1
                }
            }
        });

    // Wow js 
        new WOW().init();

})(jQuery)
 


