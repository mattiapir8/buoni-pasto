# Le mie app

Sito personale su GitHub Pages con due app (PWA) che condividono lo stesso progetto Supabase e lo stesso login.

| Percorso | App |
|---|---|
| `/` | Dashboard: solo due collegamenti, nessun dato, nessun login |
| `/buoni/` | Buoni Pasto (tabella `movimenti`) |
| `/rapportini/` | Rapportino SAIE (tabelle `rapportini`, `rapportini_impostazioni`) |

## Sicurezza (repository pubblico)
- Nel codice c'è solo la chiave "anon", progettata per essere pubblica. I dati sono protetti dal login e dalle regole RLS (`user_id = auth.uid()`) di ogni tabella.
- Nel codice non devono comparire dati di clienti, firme o altro materiale riservato. La firma SAIE dei rapportini sta nella tabella privata `rapportini_impostazioni`.

## Pubblicazione
Settings > Pages > Source: "Deploy from a branch", branch `main`, cartella `/ (root)`.
Ogni app si installa dal proprio indirizzo con "Aggiungi a schermata Home".

## Keep-alive (evita la pausa di Supabase)
Il workflow `.github/workflows/keep-alive.yml` fa una chiamata al database ogni 3 giorni e usa la variabile di repository `SUPABASE_ANON_KEY` (Settings > Secrets and variables > Actions > Variables).
GitHub sospende i workflow programmati dopo 60 giorni senza attività nel repo: basta un commit o un "Run workflow" manuale per riattivarli.

## Note
- `/sw.js` alla radice è un service worker di sola pulizia: toglie il vecchio service worker dei buoni pasto dai dispositivi dove era installato quando l'app stava alla radice.
- `/rapportini/index.html` è un file generato (app + librerie in un unico file).
