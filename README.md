# Buoni Pasto

PWA personale: registro dei buoni pasto. Dati su Supabase, hosting su GitHub Pages.

## Pubblicazione
1. Crea un repository GitHub (anche pubblico: nel codice c'è solo la chiave "anon", progettata per essere pubblica; i dati sono protetti dal login e dalle regole RLS).
2. Carica tutti questi file nella radice del repository.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, cartella `/ (root)`.
4. Apri l'indirizzo `https://<utente>.github.io/<repo>/` dal telefono e scegli "Aggiungi a schermata Home".

## Keep-alive (evita la pausa di Supabase)
Settings > Secrets and variables > Actions > scheda **Variables** > New repository variable:
- Nome: `SUPABASE_ANON_KEY`
- Valore: la chiave anon già presente in `index.html` (costante `SUPABASE_KEY`)

Poi Actions > "Keep Supabase alive" > Run workflow, per provarlo una volta.
Nota: GitHub sospende i workflow programmati dopo 60 giorni senza attività nel repo; basta un commit o un "Run workflow" manuale per riattivarli.
