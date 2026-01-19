// EmailJS och reCAPTCHA konfiguration
// VIKTIGT: Ersätt dessa värden med dina egna från EmailJS och Google reCAPTCHA

// EmailJS konfiguration
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // Ersätt med ditt EmailJS Service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Ersätt med ditt EmailJS Template ID
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // Ersätt med din EmailJS Public Key

// reCAPTCHA Site Key (ersätt med din egen)
const RECAPTCHA_SITE_KEY = 'YOUR_RECAPTCHA_SITE_KEY';

// Initiera EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// Formulärhantering
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    const submitBtn = document.getElementById('submit-btn');
    const submitText = document.getElementById('submit-text');
    const submitLoader = document.getElementById('submit-loader');

    // Visa meddelande
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Scrolla till meddelandet
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Dölj meddelandet efter 5 sekunder för success, 10 sekunder för error
        setTimeout(() => {
            if (type === 'success') {
                formMessage.style.display = 'none';
            }
        }, type === 'success' ? 5000 : 10000);
    }

    // Validera e-postformat
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Rate limiting - förhindra spam
    let lastSubmission = 0;
    const MIN_TIME_BETWEEN_SUBMISSIONS = 60000; // 1 minut mellan förfrågningar

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Rate limiting check
        const now = Date.now();
        if (now - lastSubmission < MIN_TIME_BETWEEN_SUBMISSIONS) {
            showMessage('Vänligen vänta en stund innan du skickar igen.', 'error');
            return;
        }

        // Hämta formulärdata
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validering
        if (!name || !email || !message) {
            showMessage('Vänligen fyll i alla obligatoriska fält.', 'error');
            return;
        }

        if (!validateEmail(email)) {
            showMessage('Vänligen ange en giltig e-postadress.', 'error');
            return;
        }

        // Visa laddningsindikator
        submitBtn.disabled = true;
        submitText.style.display = 'none';
        submitLoader.style.display = 'inline-block';

        try {
            // reCAPTCHA v3 verifiering
            let recaptchaToken = '';
            try {
                recaptchaToken = await new Promise((resolve, reject) => {
                    grecaptcha.ready(function() {
                        grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: 'submit' })
                            .then(resolve)
                            .catch(reject);
                    });
                });
            } catch (recaptchaError) {
                console.warn('reCAPTCHA error:', recaptchaError);
                // Fortsätt ändå om reCAPTCHA misslyckas (för utveckling)
            }

            // Förbered template parameters
            const templateParams = {
                from_name: name,
                from_email: email,
                phone: phone || 'Ej angivet',
                message: message,
                recaptcha_token: recaptchaToken,
                timestamp: new Date().toLocaleString('sv-SE')
            };

            // Skicka e-post via EmailJS
            const response = await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams
            );

            // Success
            showMessage('Tack! Ditt meddelande har skickats. Vi återkommer så snart som möjligt.', 'success');
            form.reset();
            lastSubmission = now;

        } catch (error) {
            console.error('EmailJS error:', error);
            showMessage('Ett fel uppstod när meddelandet skulle skickas. Vänligen försök igen senare eller kontakta oss direkt via telefon.', 'error');
        } finally {
            // Återställ knapp
            submitBtn.disabled = false;
            submitText.style.display = 'inline';
            submitLoader.style.display = 'none';
        }
    });

    // Honeypot-fält för extra spam-skydd (dolt fält som bots fyller i)
    const honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'website';
    honeypot.style.display = 'none';
    honeypot.tabIndex = -1;
    honeypot.autocomplete = 'off';
    form.appendChild(honeypot);

    // Kontrollera honeypot vid submit
    form.addEventListener('submit', function(e) {
        if (honeypot.value) {
            e.preventDefault();
            showMessage('Spam detekterat. Om du är en riktig användare, vänligen kontakta oss direkt.', 'error');
            return false;
        }
    });
});

