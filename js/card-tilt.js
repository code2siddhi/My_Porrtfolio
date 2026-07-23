(function() {
    // Wait for the DOM to load
    $(document).ready(function() {
        var $cards = $('.portfolio');

        $cards.each(function() {
            var $card = $(this);
            var $image = $card.find('.portfolio-image img');
            var $textBox = $card.find('.portfolio-text');

            // Set perspective on the main container if not already set
            $card.css({
                'perspective': '1000px',
                'transform-style': 'preserve-3d'
            });
            
            // Set 3D preserve style on children
            $card.find('.portfolio-image').css({
                'transform-style': 'preserve-3d'
            });
            $textBox.css({
                'transform-style': 'preserve-3d',
                'transition': 'transform 0.15s ease-out, box-shadow 0.15s ease-out'
            });
            if ($image.length) {
                $image.css({
                    'transition': 'transform 0.15s ease-out'
                });
            }

            $card.on('mousemove', function(e) {
                var cardRect = this.getBoundingClientRect();
                var cardWidth = cardRect.width;
                var cardHeight = cardRect.height;

                // Mouse coordinates relative to card center
                var mouseX = e.clientX - cardRect.left - (cardWidth / 2);
                var mouseY = e.clientY - cardRect.top - (cardHeight / 2);

                // Max rotation angles (degrees)
                var maxRotX = 6;
                var maxRotY = 6;

                // Calculate rotation based on cursor offset
                var rotX = -(mouseY / (cardHeight / 2)) * maxRotX;
                var rotY = (mouseX / (cardWidth / 2)) * maxRotY;

                // Apply 3D parallax transformation
                // The text box gets a higher translateZ so it physically "floats" above the image in 3D
                if ($image.length) {
                    $image.css({
                        'transform': 'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) translateZ(15px) scale(1.02)'
                    });
                }
                $textBox.css({
                    'transform': 'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) translateZ(45px) scale(1.04)',
                    'box-shadow': '0 20px 40px rgba(0,0,0,0.5)'
                });
            });

            $card.on('mouseleave', function() {
                // Smoothly reset transformations when the mouse leaves the card
                if ($image.length) {
                    $image.css({
                        'transform': 'rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)',
                        'transition': 'transform 0.5s ease'
                    });
                }
                $textBox.css({
                    'transform': 'rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)',
                    'box-shadow': 'none',
                    'transition': 'transform 0.5s ease, box-shadow 0.5s ease'
                });
            });

            // On mouseenter, temporarily disable transition delay to make it responsive
            $card.on('mouseenter', function() {
                if ($image.length) {
                    $image.css({
                        'transition': 'transform 0.1s ease-out'
                    });
                }
                $textBox.css({
                    'transition': 'transform 0.1s ease-out, box-shadow 0.1s ease-out'
                });
            });
        });
    });
})();
