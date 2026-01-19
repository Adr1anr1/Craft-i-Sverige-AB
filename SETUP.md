# Instruktioner för att sätta upp e-postfunktionalitet

## Steg 1: Sätt upp EmailJS (Gratis)

1. Gå till [EmailJS.com](https://www.emailjs.com/) och skapa ett gratis konto
2. Skapa en **Email Service**:
   - Gå till "Email Services" i dashboarden
   - Välj din e-postleverantör (Gmail, Outlook, etc.)
   - Följ instruktionerna för att koppla ditt e-postkonto
   - Kopiera **Service ID**

3. Skapa en **Email Template**:
   - Gå till "Email Templates"
   - Klicka på "Create New Template"
   - Använd följande variabler i mallen:
     ```
     Från: {{from_name}} <{{from_email}}>
     Telefon: {{phone}}
     Meddelande:
     {{message}}
     
     Skickat: {{timestamp}}
     ```
   - Kopiera **Template ID**

4. Hämta din **Public Key**:
   - Gå till "Account" → "General"
   - Kopiera din **Public Key**

## Steg 2: Sätt upp Google reCAPTCHA v3 (Gratis)

1. Gå till [Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin)
2. Klicka på "+" för att skapa en ny site
3. Välj **reCAPTCHA v3**
4. Lägg till din domän (eller "localhost" för testning)
5. Kopiera din **Site Key**

## Steg 3: Uppdatera konfigurationen

Öppna `script.js` och ersätt följande värden:

```javascript
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // Ersätt med ditt Service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Ersätt med ditt Template ID
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // Ersätt med din Public Key
const RECAPTCHA_SITE_KEY = 'YOUR_RECAPTCHA_SITE_KEY'; // Ersätt med din Site Key
```

Uppdatera också i `index.html`:
```html
<script src="https://www.google.com/recaptcha/api.js?render=YOUR_RECAPTCHA_SITE_KEY"></script>
```

## Spam-skydd som ingår:

✅ **reCAPTCHA v3** - Osynlig bot-detektering  
✅ **Rate Limiting** - Max 1 förfrågan per minut  
✅ **Honeypot-fält** - Dolt fält som bots fyller i  
✅ **E-postvalidering** - Kontrollerar giltigt e-postformat  
✅ **Formulärvalidering** - Kontrollerar att alla fält är ifyllda  

## Testa formuläret

Efter att du har uppdaterat konfigurationen:
1. Öppna `index.html` i webbläsaren
2. Fyll i formuläret och skicka
3. Kontrollera att e-posten kommer fram till ditt angivna e-postkonto

## Alternativ: Använd Formspree (Enklare alternativ)

Om du föredrar en enklare lösning kan du använda Formspree istället:

1. Gå till [Formspree.io](https://formspree.io/)
2. Skapa ett konto och få din formulär-URL
3. Uppdatera formuläret i `index.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

Formspree har inbyggt spam-skydd och kräver ingen JavaScript-konfiguration.

