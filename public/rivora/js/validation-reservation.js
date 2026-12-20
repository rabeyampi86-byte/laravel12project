$(document).ready(function(){

    $('#booking_form').on('submit', function(e){
        e.preventDefault();
        return false;
    });

    $('#send_booking').click(function(e){

        e.preventDefault();

        var error = false;

        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        var phone = $('#phone').val().trim();

        $('#name,#email,#phone,#message').on('input', function(){
            $(this).removeClass("error_input");
        });

        if(name.length === 0){
            error = true;
            $('#name').addClass("error_input");
        }

        if(email.length === 0 || email.indexOf('@') === -1){
            error = true;
            $('#email').addClass("error_input");
        }

        if(phone.length === 0){
            error = true;
            $('#phone').addClass("error_input");
        }

        if (!error) {

            $('#send_booking').prop('disabled', true).val('Sending...');

            $.post("send_booking.php", $("#booking_form").serialize(), function(result){

                if(result.trim() === 'sent'){

                    $('#booking_form').fadeOut(400, function(){
                        $('<div class="alert alert-success mt-3">Booking sent successfully!</div>')
                            .hide()
                            .appendTo($(this).parent())
                            .fadeIn(500);
                    });

                } else {

                    if (!$('#mail_fail').length) {
                        $('<div id="mail_fail" class="alert alert-danger mt-3">Failed to send booking.</div>')
                            .hide()
                            .appendTo($('#booking_form').parent())
                            .fadeIn(500);
                    }

                    $('#send_booking').prop('disabled', false).val('Submit Form');
                }

            });

        }

    });

});