import "../styles/global.css";
import "./paraskewas-analytics.css";

// ------------------------------------------------------------
// Element References
// ------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // Inputs (Sliders & Numbers)
  const trafficRange = document.getElementById("traffic-range") as HTMLInputElement | null;
  const trafficNumber = document.getElementById("traffic-number") as HTMLInputElement | null;
  
  const leadsRange = document.getElementById("leads-range") as HTMLInputElement | null;
  const leadsNumber = document.getElementById("leads-number") as HTMLInputElement | null;
  
  const cartRange = document.getElementById("cart-range") as HTMLInputElement | null;
  const cartNumber = document.getElementById("cart-number") as HTMLInputElement | null;

  // Outputs & Display
  const conversionRateDisplay = document.getElementById("conversion-rate-display");
  const revenueDisplay = document.getElementById("revenue-display");
  const dashboardContainer = document.getElementById("analytics-dashboard");
  
  // Alert Banner Elements
  const alertIcon = document.getElementById("alert-icon");
  const alertTitle = document.getElementById("alert-title");
  const alertDesc = document.getElementById("alert-desc");

  // Gemini API Panel Elements
  const geminiSettingsBtn = document.getElementById("gemini-settings-btn");
  const geminiKeyPanel = document.getElementById("gemini-key-panel");
  const geminiKeyInput = document.getElementById("gemini-key-input") as HTMLInputElement | null;
  const geminiKeySaveBtn = document.getElementById("gemini-key-save-btn");
  const geminiStatusPing = document.getElementById("gemini-status-ping");
  const geminiStatusDot = document.getElementById("gemini-status-dot");
  const aiOutput = document.getElementById("ai-output");
  const aiGenerateBtn = document.getElementById("ai-generate-btn") as HTMLButtonElement | null;

  // Key storage identifier
  const STORAGE_KEY = "m4it_gemini_key";

  // ------------------------------------------------------------
  // Helper Functions
  // ------------------------------------------------------------
  function getAPIKey(): string {
    return localStorage.getItem(STORAGE_KEY) || "";
  }

  function updateGeminiStatus(): void {
    const key = getAPIKey();
    if (key) {
      if (geminiStatusPing) geminiStatusPing.className = "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75";
      if (geminiStatusDot) geminiStatusDot.className = "relative inline-flex rounded-full h-2 w-2 bg-emerald-500";
      if (aiGenerateBtn) {
        aiGenerateBtn.disabled = false;
        aiGenerateBtn.title = "Klicke hier, um eine KI-Analyse von Gemini anzufordern.";
      }
      if (aiOutput && aiOutput.textContent?.includes("Füge einen Gemini API Key hinzu")) {
        aiOutput.textContent = "✨ Gemini API verbunden. Bereit für die Live-KI-Analyse deiner Kampagnen-Ergebnisse!";
      }
    } else {
      if (geminiStatusPing) geminiStatusPing.className = "animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75";
      if (geminiStatusDot) geminiStatusDot.className = "relative inline-flex rounded-full h-2 w-2 bg-violet-500";
      if (aiGenerateBtn) {
        aiGenerateBtn.disabled = true;
        aiGenerateBtn.title = "Bitte richte zuerst einen Gemini API Key im Einstellungsbereich ein.";
      }
    }
  }

  // ------------------------------------------------------------
  // Marketing Calculations
  // ------------------------------------------------------------
  function recalculateMetrics(): void {
    const traffic = parseInt(trafficNumber?.value || "0", 10);
    const leads = parseInt(leadsNumber?.value || "0", 10);
    const cartValue = parseFloat(cartNumber?.value || "0");

    // 1. Calculate Conversion Rate with zero-division guard
    let conversionRate = 0;
    if (traffic > 0) {
      conversionRate = (leads / traffic) * 100;
    }

    // 2. Calculate Expected Revenue
    const expectedRevenue = leads * cartValue;

    // 3. Update displays
    if (conversionRateDisplay) {
      conversionRateDisplay.textContent = conversionRate.toFixed(2);
    }
    if (revenueDisplay) {
      revenueDisplay.textContent = expectedRevenue.toLocaleString("de-DE", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      });
    }

    // 4. Trigger Dynamic Styling States (Tailwind v4 class mapping)
    updateDashboardTheme(conversionRate);
  }

  function updateDashboardTheme(cr: number): void {
    if (!dashboardContainer) return;

    // Reset styles
    dashboardContainer.classList.remove("state-warning", "state-success", "state-optimal");

    // Apply specific theme based on Conversion Rate rules
    if (cr < 2) {
      dashboardContainer.classList.add("state-warning");
      if (alertIcon) alertIcon.textContent = "⚠️";
      if (alertTitle) alertTitle.textContent = "Warnung: Kritisch niedrige Conversion Rate!";
      if (alertDesc) alertDesc.textContent = "Deine Conversion Rate liegt unter 2.00%. Prüfe deine Lead-Formulare, Landingpage-Geschwindigkeit oder Zielgruppensegmentierung, um Streuverluste zu reduzieren.";
    } else if (cr > 5) {
      dashboardContainer.classList.add("state-success");
      if (alertIcon) alertIcon.textContent = "🎉";
      if (alertTitle) alertTitle.textContent = "Erfolg: Exzellente Conversion Rate!";
      if (alertDesc) alertDesc.textContent = `Herausragende Performance von ${cr.toFixed(2)}%! Deine Zielgruppe matcht perfekt. Ein fantastischer Conversion-Wert für dein Kampagnen-Dashboard!`;
    } else {
      dashboardContainer.classList.add("state-optimal");
      if (alertIcon) alertIcon.textContent = "💡";
      if (alertTitle) alertTitle.textContent = "Conversion optimal";
      if (alertDesc) alertDesc.textContent = "Deine Conversion Rate liegt im gesunden und stabilen Standardbereich (2% bis 5%). Deine Vertriebsmetriken arbeiten zuverlässig.";
    }
  }

  // ------------------------------------------------------------
  // UI Sync logic (Range Slider <-> Number Input)
  // ------------------------------------------------------------
  function syncInputs(
    rangeEl: HTMLInputElement | null,
    numberEl: HTMLInputElement | null,
    maxValue: number
  ): void {
    if (!rangeEl || !numberEl) return;

    // Range changed -> sync Number
    rangeEl.addEventListener("input", () => {
      numberEl.value = rangeEl.value;
      recalculateMetrics();
    });

    // Number changed -> sync Range
    numberEl.addEventListener("input", () => {
      let val = parseFloat(numberEl.value);
      if (isNaN(val) || val < 0) {
        val = 0;
      } else if (val > maxValue) {
        val = maxValue;
        numberEl.value = String(maxValue);
      }
      rangeEl.value = String(val);
      recalculateMetrics();
    });
  }

  // Bind synchronization
  syncInputs(trafficRange, trafficNumber, 100000);
  syncInputs(leadsRange, leadsNumber, 50000);
  syncInputs(cartRange, cartNumber, 5000);

  // Initial calculation
  recalculateMetrics();

  // ------------------------------------------------------------
  // Gemini API Implementation
  // ------------------------------------------------------------
  // Toggle Settings Panel
  if (geminiSettingsBtn && geminiKeyPanel) {
    geminiSettingsBtn.addEventListener("click", () => {
      geminiKeyPanel.classList.toggle("hidden");
      if (geminiKeyInput) {
        geminiKeyInput.value = getAPIKey();
      }
    });
  }

  // Save Key
  if (geminiKeySaveBtn && geminiKeyInput && geminiKeyPanel) {
    geminiKeySaveBtn.addEventListener("click", () => {
      const keyVal = geminiKeyInput.value.trim();
      if (keyVal) {
        localStorage.setItem(STORAGE_KEY, keyVal);
        alert("Gemini API Key erfolgreich gespeichert!");
      } else {
        localStorage.removeItem(STORAGE_KEY);
        alert("Gemini API Key entfernt.");
      }
      geminiKeyPanel.classList.add("hidden");
      updateGeminiStatus();
    });
  }

  // Fetch AI review from Gemini API
  if (aiGenerateBtn) {
    aiGenerateBtn.addEventListener("click", async () => {
      const apiKey = getAPIKey();
      if (!apiKey) {
        alert("Bitte trage zuerst deinen Gemini API Key in den Einstellungen (Zahnrad) ein.");
        return;
      }

      const trafficVal = trafficNumber?.value || "0";
      const leadsVal = leadsNumber?.value || "0";
      const cartVal = cartNumber?.value || "0";
      
      const crVal = conversionRateDisplay?.textContent || "0.00";
      const revVal = revenueDisplay?.textContent || "0";

      if (aiOutput) {
        aiOutput.innerHTML = `
          <div class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-4 w-4 text-violet-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Generiere exklusive AI Insights...</span>
          </div>
        `;
        aiGenerateBtn.disabled = true;
      }

      try {
        const prompt = `Du bist eine intelligente Analytics Engine für das Match4IT Team Hub. Der Nutzer Paraskewas hat folgende KPIs eingegeben:
- Seitenbesucher (Traffic): ${trafficVal}
- Leads: ${leadsVal}
- Durchschnittlicher Warenkorb-Wert: ${cartVal} €
- Conversion Rate: ${crVal}%
- Erwarteter Umsatz: ${revVal} €

Generiere eine prägnante, hochprofessionelle Marketing-Warnung oder Erfolgsmeldung auf Deutsch (maximal 3 Sätze). 
Falls die Conversion Rate unter 2% liegt, warne ihn konstruktiv vor hohen Akquisitionskosten. Falls sie über 5% liegt, gratuliere ihm überschwänglich im feierlichen Gold-Design.
Gib ihm immer genau einen konkreten, direkt umsetzbaren Optimierungstipp basierend auf diesen spezifischen Werten. Antworte in einem wertschätzenden, antreibenden Ton.`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: prompt
                }]
              }],
              generationConfig: {
                maxOutputTokens: 1000,
                temperature: 0.7,
              }
            })
          }
        );

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error?.message || "Fehler beim Abrufen der API-Daten");
        }

        const data = await response.json();
        const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (generatedText) {
          const cleanText = generatedText.trim();
          if (aiOutput) {
            aiOutput.textContent = "Insights erfolgreich generiert! Siehe Warnungs-Banner oben.";
          }
          if (alertDesc) {
            alertDesc.textContent = cleanText;
          }
          if (alertTitle) {
            alertTitle.textContent = "✨ Gemini AI Empfehlung";
          }
        } else {
          if (aiOutput) aiOutput.textContent = "Leere Antwort von Gemini erhalten. Bitte versuche es erneut.";
        }
      } catch (error: any) {
        console.error("Gemini API Error:", error);
        if (aiOutput) {
          aiOutput.textContent = `❌ Fehler bei der KI-Analyse: ${error.message || "Unbekannter Fehler"}. Überprüfe bitte deinen API-Schlüssel.`;
        }
      } finally {
        if (aiGenerateBtn) {
          aiGenerateBtn.disabled = false;
        }
      }
    });
  }

  // Init api key connectivity status
  updateGeminiStatus();

  // ------------------------------------------------------------
  // Scroll Animation Revealer
  // ------------------------------------------------------------
  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    scrollObserver.observe(el);
  });
});
