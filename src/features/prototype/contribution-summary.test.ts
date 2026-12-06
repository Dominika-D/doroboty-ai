import { describe, expect, it } from "vitest";
import {
  simulateContributionQuestions,
  simulateContributionSummary,
  type Contribution,
} from "./model";

const messy: Contribution = {
  problem:
    "Projekt rozwiązywał problem długiego czasu wyszukiwania informacji przez dział obsługi klienta w rozproszonej dokumentacji technicznej (ponad 10 000 stron PDF i artykułów w Confluence), co wydłużało średni czas obsługi zgłoszenia (AHT) do 12 minut i frustrowało konsultantów na każdej zmianie. Drugie zdanie o narzędziach.",
  own: "Moja część pracy (Product Management & Ewaluacja):\nSamodzielnie zdefiniowałem problem biznesowy i metryki sukcesu (KPI), zaprojektowałem przepływ użytkownika (UX) – w tym wymóg cytowania konkretnych fragmentów dokumentacji – oraz stworzyłem zestaw testowy.\n- Zarządzałem backlogiem.\n- Monitorowałem koszty tokenów.",
  decision:
    "Decyzja:\nZdecydowałem o wprowadzeniu obowiązkowego progu pewności oraz mechanizmu cytowania źródeł w interfejsie asystenta, zamiast pozwalać modelowi na generowanie odpowiedzi za wszelką cenę.",
  result:
    "Wynik:\nWdrożenie skróciło średni czas obsługi zgłoszenia (AHT) o 40% (z 12 do 7 minut). Onboarding nowych pracowników przyspieszył o połowę.",
};

describe("simulated contribution summary", () => {
  const summary = simulateContributionSummary(messy, "AI Product Manager");

  it("never truncates with an ellipsis or leaves spaced dashes and list markers", () => {
    expect(summary).not.toContain("…");
    expect(summary).not.toMatch(/\s[–—-]\s/);
    expect(summary).not.toMatch(/\n/);
  });

  it("drops labels typed by the candidate so each part has one label", () => {
    expect(summary).not.toContain("Decyzja: Zdecydowałem");
    expect(summary).not.toContain("Wynik:");
    expect(summary).not.toContain("Moja część pracy");
    expect(summary).toContain("Kluczowa decyzja: Zdecydowałem o wprowadzeniu");
    expect(summary).toContain("Efekt: Wdrożenie skróciło");
    expect(summary).toContain("Własna część: Samodzielnie zdefiniowałem");
  });

  it("keeps whole words and ends every part with a full stop", () => {
    for (const part of summary.split(
      / (?=Własna część:|Kluczowa decyzja:|Efekt:|Zgłoszenie na stanowisko:)/,
    )) {
      expect(part).toMatch(/[.!?]$/);
    }
    expect(summary).toMatch(/Zgłoszenie na stanowisko: AI Product Manager\.$/);
  });
});

describe("simulated interview questions", () => {
  it("returns two complete, impersonal questions without quotes", () => {
    const questions = simulateContributionQuestions(messy);
    expect(questions).toHaveLength(2);
    for (const question of questions) {
      expect(question).toMatch(/^[A-ZĄĆĘŁŃÓŚŹŻ].*\?$/);
      expect(question).not.toMatch(/[„”"…]/);
    }
    expect(questions[1]).toContain("jak zmierzono");
  });
});
