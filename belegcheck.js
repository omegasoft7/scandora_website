(() => {
    'use strict';
    const store = document.getElementById('store-download');
    if (!store || document.documentElement.lang !== 'de') return;

    // Fixed answers and source rectangles on the bundled 1000 × 1450 invoice.
    // No model, visitor document or network request is needed to answer a question.
    const fields = [
        ['Betrag', 'Wie hoch ist der Gesamtbetrag?', '420,07 €', 'Zeile „Gesamt“', 40, 59.6, 54, 4.7],
        ['Frist', 'Welche Zahlungsfrist steht im Beleg?', '14 Tage', '„Zahlbar innerhalb von 14 Tagen.“', 5, 65.8, 46.8, 3.8],
        ['Nummer', 'Wie lautet die Rechnungsnummer?', '2026-0042', 'Rechts neben „Rechnung / Invoice“', 67, 18.9, 26.8, 4.1]
    ];
    const demo = document.createElement('section');
    demo.className = 'belegcheck';
    demo.id = 'musterbeleg';
    demo.setAttribute('aria-label', 'Musterrechnung prüfen');
    demo.innerHTML = `
        <div class="bc-example">
            <div class="bc-options" role="group" aria-label="Frage auswählen"></div>
            <div aria-live="polite" aria-atomic="true">
                <p class="bc-question"></p><strong class="bc-answer"></strong><p class="bc-quote"></p>
            </div>
            <div class="bc-viewer" id="bc-viewer">
                <div class="bc-page">
                    <img width="1000" height="1450" src="/assets/musterrechnung.png" alt="Muster GmbH, Rechnung 2026-0042. Gesamt 420,07 €. Zahlbar innerhalb von 14 Tagen.">
                    <span class="bc-marker"></span>
                </div>
            </div>
            <button type="button" class="bc-expand" aria-expanded="false" aria-controls="bc-viewer">Ganzen Musterbeleg ansehen</button>
            <p class="bc-note">Vorbereitete Antworten zu einer fiktiven Rechnung. KI kann sich irren. Prüfen Sie die Angaben im Original.</p>
        </div>
        <div class="bc-offer">
            <p><strong>Kostenlos</strong> · Unbegrenzt scannen, ein Profil und <span data-plan-credits="FREE">10 KI-Credits</span> pro Monat. Für den Dokumentenchat benötigen Sie ein Konto und müssen der <a href="/de/privacy">KI-Verarbeitung</a> zustimmen.</p>
            <p><strong>Starter</strong> · Zwei Profile für Arbeit und Alltag und <span data-plan-credits="STARTER">200 KI-Credits</span> pro Monat für 2,99 € monatlich. Der Chat kann beide Profile durchsuchen. Es gilt der Preis im Store.</p>
        </div>`;
    const get = selector => demo.querySelector(selector);
    const buttons = fields.map(([label, question, answer, quote, x, y, width, height]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.addEventListener('click', () => {
            buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
            get('.bc-question').textContent = question;
            get('.bc-answer').textContent = answer;
            get('.bc-quote').textContent = 'Seite 1 · ' + quote;
            // Center the selected row in a 4:1 crop of the full-width page.
            get('.bc-page').style.setProperty('--shift', (100 / (4 * 2 * 1.45) - y - height / 2) + '%');
            Object.assign(get('.bc-marker').style, {
                left: x + '%', top: y + '%', width: width + '%', height: height + '%'
            });
        });
        get('.bc-options').append(button);
        return button;
    });
    const expand = get('.bc-expand');
    expand.addEventListener('click', () => {
        const full = get('.bc-viewer').classList.toggle('bc-full');
        expand.setAttribute('aria-expanded', String(full));
        expand.textContent = full ? 'Nur die Fundstelle anzeigen' : 'Ganzen Musterbeleg ansehen';
    });
    buttons[0].click();
    store.before(demo);
})();
