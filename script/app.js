var scrollBtn = document.querySelector("#ScrollToTop")

// custom scroll bar
window.onscroll = function () { mufunction() };
function mufunction() {
    var winscroll = document.body.scrollTop || document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var scrolled = (winscroll / height) * 100;
    document.getElementById('scroll-bar').style.width = scrolled + '%';
}

//scroll to top bottom
scrollBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    });
});

const contactForm = document.getElementById('contact-form');
if (contactForm) contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const submitButton = document.querySelector('.btnSubmit');
    submitButton.classList.add('loading'); // Ajoute la classe de chargement
    submitButton.value = 'Envoi...'; // Modifie le texte du bouton

    emailjs.sendForm('service_if2mcg9', 'template_a3bjkas', this)
        .then(function (response) {
            Swal.fire({
                icon: 'success',
                title: 'Message envoyé avec succès!',
                text: 'Votre message a été envoyé avec succès.',
                showConfirmButton: false,
                timer: 3000 // Ferme la popup après 3 secondes
            });
            // Réinitialise le bouton de soumission
            submitButton.classList.remove('loading'); // Retire le loader
            submitButton.value = 'Envoyer le message'; // Remet le texte d'origine
            document.getElementById('contact-form').reset()
        }, function (error) {
            Swal.fire({
                icon: 'error',
                title: 'Erreur',
                text: 'Échec de l\'envoi du message. Veuillez réessayer.',
                showConfirmButton: true
            });
            // Réinitialise le bouton de soumission
            submitButton.classList.remove('loading'); // Retire le loader
            submitButton.value = 'Envoyer le message'; // Remet le texte d'origine
            document.getElementById('contact-form').reset()
        });

});
