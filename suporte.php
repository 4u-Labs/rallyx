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
  <title>Central de Ajuda &amp; Controles — Rally-X Retro Console | 4u-Labs</title>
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
    kbd { background: #2d2118; border: 1px solid #78502e; border-radius: 5px; padding: 2px 7px; font-size: 0.84rem; color: #ffd43b; }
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
      <h1>Central de Ajuda &amp; Manual Rápido</h1>

      <h2>Como Jogar (Rally-X 1980)</h2>
      <ul>
        <li>Insira uma ficha no botão <strong>25¢ COIN</strong> (tecla <kbd>C</kbd> ou <kbd>5</kbd>) e aperte <strong>1P START</strong> (<kbd>1</kbd> ou <kbd>Enter</kbd>).</li>
        <li>Use o <strong>Radar azul</strong> à direita da tela CRT para localizar as 10 bandeiras amarelas e evitar os carros vermelhos perseguidores.</li>
        <li>Aperte <strong>SMOKE</strong> (<kbd>Espaço</kbd>, <kbd>Z</kbd>, <kbd>X</kbd> ou <kbd>Shift</kbd>) para soltar cortina de fumaça e atordoar quem estiver colado atrás de você.</li>
        <li>Pegue a <strong>Special Flag (S)</strong> para dobrar a pontuação das bandeiras seguintes! Na edição <strong>1981</strong>, a <strong>Lucky Flag (L)</strong> também concede combustível bônus.</li>
      </ul>

      <h2>Instalar como Aplicativo (PWA)</h2>
      <p>No Chrome/Edge (PC ou Android), clique em <strong>📲 Instalar App</strong> na barra superior. No iPhone/iPad (Safari), toque em <em>Compartilhar ➔ Adicionar à Tela de Início</em>.</p>

      <h2>Suporte &amp; Contato</h2>
      <p>Encontrou algum bug ou tem sugestão? Escreva para <a href="mailto:contato@4u.ia.br" style="color:#ffd43b;">contato@4u.ia.br</a> ou acesse <a href="https://4u.ia.br/suporte.html" style="color:#ffd43b;">4u.ia.br/suporte.html</a>.</p>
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
