$(document).ready(function(){
    $("#button").click(function(){
        $("#container").hide();
    });
});

$(document).ready(function() {
    $('button').click(function() {
        $('.announcement').toggle();
    });
});

$(document).ready(function() {
    $('.disappear').on('click', function() {
        $(this).hide();
        if ($('.disappear:visible').length === 0) {
            $('#tennessee').css({
                'font-size': '120px',
                'font-weight': 'bold',
                'color': 'rgb(255, 128, 0)',
                'transition': 'all 0.5s ease'
            });
        }
    });
});

$(document).ready(function() {
    $('.title').click(function() {
        $(this).parents('.week').find('.content').slideToggle();
    });
});

$(document).ready(function() {
    if ($('.lights-btn').length) {
        var state = 'on';

        $('.lights-btn').click(function() {
            if (state == 'on') {
                $('body').css('background', 'black');
                $('.power-t').css('filter', 'brightness(0) invert(1)');
                $('.lights-btn').text('Turn Lights On');
                state = 'off';
            } else {
                $('body').css('background', 'white');
                $('.power-t').css('filter', 'none');
                $('.lights-btn').text('Turn Lights Off');
                state = 'on';
            }
        });
    }
});
