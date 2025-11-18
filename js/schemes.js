/* approach: sets document color scheme to the value of button user clicks */

let scheme = document.querySelector('meta[name=color-scheme]');
let switchBtns = document.querySelectorAll('.scheme');

switchBtns.forEach(button => {
    button.addEventListener('click', function() {
        let selected = button;
        console.log("Clicked!");
        // update which putton is pressed for a11y
        switchBtns.forEach(button2 => {
            button2.setAttribute('aria-pressed', button2 === selected);
        });

        scheme.content = button.value;
    });
});