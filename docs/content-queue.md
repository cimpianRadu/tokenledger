# Coada de conținut

Rutina `tokenledger-continut` ia **prima** linie `- [ ]` din „## Coadă", o
construiește, o publică și o bifează. Rutina `tokenledger-keywords` adaugă
linii noi la sfârșit, în fiecare lună, numai cu volume măsurate.

Formatul unei linii:

```
- [ ] /ruta — `keyword principal` N/lună (KD k, măsurat YYYY-MM) · [tip] · ce arată pagina
```

## Reguli care nu se negociază

1. **Nicio cifră inventată.** Tot ce apare pe pagină vine din `src/data/`
   (prețuri, istoric, scoruri) sau din tokenizer-ul care rulează în browser.
   Dacă un item cere date pe care site-ul nu le are, nu-l construi: scrie în
   „## Jurnal" ce lipsește și treci la următorul.
2. **O pagină, un keyword măsurat.** Dacă volumul nu e în linia din coadă, se
   măsoară cu DataForSEO înainte, nu se presupune.
3. **Titlul poartă keyword-ul** și intră în `KEYWORD_TARGETS` din
   `scripts/validate.mjs`, altfel o rescriere viitoare îl poate pierde în
   tăcere.
4. **Badge-ul `exact` / `estimated`** apare oriunde se arată un număr de tokeni.
   Onestitatea e diferențiatorul site-ului; o pagină care o pierde face rău, nu
   bine.
5. `npm run build` trebuie să treacă (face și validarea pe output). Dacă pică
   și nu se repară curat, nu se dă push.

## Coadă

- [x] 2026-11-26 /what-is-a-token — `what is a token in ai` 4.400/lună (KD 12, măsurat 2026-11) · [explainer] · ce e un token, cu numărătoarea live din tokenizer, raportul real pe familie și cât costă 1.000 de tokeni azi la fiecare furnizor. Niciunul din primele 8 rezultate n-are pagină dedicată. → https://pricepertoken.ai/what-is-a-token/
- [x] 2026-12-03 /tokens-to-words — `tokens to words` 110/lună (KD 1, măsurat 2026-08) + `how many tokens is 1000 words` · [tool] · convertor în ambele sensuri pe tokenizer-ul real, cu tabel pe familii și notă că proza, codul și diacriticele se numără diferit. → https://pricepertoken.ai/tokens-to-words/
- [x] 2026-12-10 /pricing-history — `cost per token over time` 40/lună, 70 în octombrie (KD 23, măsurat 2026-12, Labs) · [date] · evoluția prețurilor din `src/data/history.json` (2 instantanee: 2026-08-11 și 2026-11-30). Ținta veche, `llm price history`, n-are date de volum; `cost per token` are 390/lună, dar KD 39 și cine îl caută vrea prețul de azi. → https://pricepertoken.ai/pricing-history/
- ~~/pricing/openai/calculator~~ — tăiat 2026-12: `openai api pricing calculator` a căzut de la 3.600 (iulie) la 20 (octombrie). Media de 720 vine din vârful de vară. Înlocuit de /token-cost-calculator.
- ~~/cheapest/coding~~ — tăiat 2026-12: `cheapest llm for coding` are 10/lună în medie, 40 în octombrie (Labs). În plus, scorurile din `benchmarks.json` sunt din 2026-08-11.
- [ ] /free — `free llm api` 1.600/lună, 5.400 în octombrie (măsurat 2026-12) · [BLOCAT] · nu există sursă de date pentru nivelurile gratuite în LiteLLM. Nu construi până nu apare una; a enumera din memorie ar încălca regula 1.
- [ ] /token-cost-calculator — `token cost calculator` 210/lună (KD 1, măsurat 2026-12) + `ai token calculator` 720 medie, dar 170 în octombrie (KD 9) · [tool] · pornește de la numere, fără text lipit: tokeni la intrare, la ieșire, partea din cache și cereri pe zi → cost pe lună, pe furnizor. Homepage-ul cere un prompt, deci nu dublează; homepage-ul păstrează `llm cost calculator`. Google arată deja site-ul aici (10 impresii, poziția 84).
- [ ] /claude-cost-per-token — `claude cost per token` 1.000/lună, +488% an/an (KD 12, măsurat 2026-12) · [date] · prețul unui token, al 1.000 și al 1 milion la fiecare model Claude, plus costul unor texte din `src/lib/samples.ts`, cu badge `estimated`. Nu repeta tabelul din /pricing/anthropic (care ține `claude api pricing`): aici e costul pe token și pe text.

## Jurnal

| data | ce s-a publicat | indexare | note |
|---|---|---|---|
| 2026-11-25 | /token-counter/ + 12 pagini pe furnizor, /cheapest | IndexNow 855 URL | lansate din lucrul nepublicat din august |
| 2026-11-26 | /what-is-a-token/ (`what is a token in ai`, 4.400/lună) | IndexNow 1 URL (200) · GSC: „Indexing requested” | paragraf de referință despărțit cu o200k la build, densitate pe 4 mostre afișate, raport pe 12 familii cu badge, cost 1K tokeni pe furnizor; link din footer și /token-counter/. Serverul de dev a fost refuzat, verificat pe live la 375px: fără scroll orizontal |
| 2026-12-03 | /tokens-to-words/ (`tokens to words`, 110/lună) | IndexNow 1 URL (200) · GSC: „Indexing requested” | convertor în ambele sensuri + numărare pe text lipit; o conversie din lungime e mereu `estimated`, și la OpenAI. Link din footer, /token-counter/ și /what-is-a-token/. Serverul de dev a fost refuzat, verificat pe live după publicare: 375px fără scroll orizontal, convertorul merge |
| 2026-12-10 | /pricing-history/ (`cost per token over time`, 40/lună) | în curs | 3 instantanee din `history.json` (08-11, 11-30, 12-07): mediana pe cele 150 de modele prezente la toate, toate cele 29 de schimbări de preț, modele adăugate/scoase. Un ID împărțit de doi furnizori (gpt-oss-120b) se compară doar din instantaneul în care apar amândoi. Link din footer și /models. Serverul de dev a fost refuzat |
