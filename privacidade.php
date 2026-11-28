<?php
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Pragma: no-cache");
header("Expires: 0");
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Política de Privacidade — Rally-X Retro Console | 4u-Labs</title>
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />
  <style>
    * { box-sizing: border-box; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
    body { margin: 0; background: #120d0a; color: #f5ebd6; min-height: 100vh; display: flex; flex-direction: column; }
    header { background: #1b1410; border-bottom: 2px solid #a84800; padding: 14px 20px; }
    .wrap { max-width: 820px; margin: 0 auto; width: 100%; }
    .brand { color: #ffd43b; font-weight: 800; text-decoration: none; font-size: 1.05rem; letter-spacing: 0.04em; }
    main { flex: 1; padding: 24px 16px; }
    .card { background: #1e1611; border: 1px solid #5c3a1e; border-radius: 14px; padding: 24px; box-shadow: 0 14px 36px rgba(0,0,0,0.55); line-height: 1.65; }
    h1 { color: #ffd43b; margin-top: 0; font-size: 1.45rem; }
    h2 { color: #ff8c42; font-size: 1.08rem; margin-top: 1.4rem; }
    p, li { color: #d8c8b0; font-size: 0.95rem; }
    a.back { display: inline-block; margin-bottom: 14px; color: #38bdf8; text-decoration: none; font-weight: 600; }
    footer { text-align: center; padding: 16px; font-size: 0.82rem; color: #9c8870; border-top: 1px solid #2e2219; }
    footer a { color: #ffd43b; text-decoration: none; margin: 0 6px; }
  </style>
</head>
<body>
  <header>
    <div class="wrap">
      <a class="brand" href="index.php">🏎️ RALLY-X RETRO CONSOLE (1980) • 4u-Labs</a>
    </div>
  </header>
  <main>
    <div class="wrap card">
      <a class="back" href="index.php">← Voltar ao Console / Back to Console</a>
      <h1>Política de Privacidade &amp; LGPD</h1>
      <p>Última atualização: <?php echo date('d/m/Y'); ?></p>

      <h2>1. Execução 100% Local (Privacy by Design)</h2>
      <p>O <strong>Rally-X Retro Console</strong> roda inteiramente no seu navegador (HTML5 Canvas, JavaScript e Web Audio API). Nenhuma partida, comando ou dado pessoal é enviado para servidores externos.</p>

      <h2>2. Retenção Zero &amp; Armazenamento Local</h2>
      <p>Não exigimos cadastro, cookies de rastreamento ou anúncios. Apenas o seu placar de recordes (<em>High Scores</em>) e preferência de idioma (<code>PT/EN</code>) ficam salvos localmente no <code>localStorage</code> do seu dispositivo, em conformidade com a LGPD (Lei nº 13.709/2018).</p>

      <h2>3. Contato</h2>
      <p>Dúvidas ou solicitações: <a href="mailto:contato@4u.ia.br" style="color:#ffd43b;">contato@4u.ia.br</a> ou pela <a href="suporte.php" style="color:#ffd43b;">Central de Ajuda</a>.</p>
    </div>
  </main>
  <footer>
    © <?php echo date('Y'); ?> Fabiano Braga // 4u-Labs •
    <a href="privacidade.php">Privacidade</a>
    <a href="termos.php">Termos</a>
    <a href="suporte.php">Suporte</a>
  </footer>
</body>
</html>
