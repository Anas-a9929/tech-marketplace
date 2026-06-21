$(document).ready(function () {
    $('.card-wishlist-btn, .wishlist-btn').click(function () {
        $(this).toggleClass('active');
        if ($(this).hasClass('active')) {
            $(this).html('<i class="fa-solid fa-heart"></i>');
        } else {
            $(this).html('<i class="fa-regular fa-heart"></i>');
        }
    });

    let cartCount = 0;
    $('.btn-add-to-cart, .cart-btn').click(function () {
        cartCount++;
        $('#cartCounter').text(cartCount);
        const btn = $(this);
        btn.html('<i class="fa-solid fa-check"></i> Added');
        btn.prop('disabled', true);
        setTimeout(function () {
            btn.html('<i class="fa-solid fa-cart-shopping"></i> Add To Cart');
            btn.prop('disabled', false);
        }, 1500);

    });

    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('#scrollTopBtn').fadeIn();
        } else {
            $('#scrollTopBtn').fadeOut();
        }
    });

    $('#scrollTopBtn').click(function () {
        $('html, body').animate({
            scrollTop: 0
        }, 600);
    });

    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {

            $('header').css({
                'box-shadow': '0 10px 25px rgba(0,0,0,.08)'
            });
        } else {

            $('header').css({
                'box-shadow': 'none'
            });
        }
    });
});