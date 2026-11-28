<?php
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Cache-Control: post-check=0, pre-check=0", false);
header("Pragma: no-cache");
header("Expires: Mon, 26 Jul 1997 05:00:00 GMT");

$v = max(
  @filemtime(__DIR__ . '/style.css') ?: 1,
  @filemtime(__DIR__ . '/sprites.js') ?: 1,
  @filemtime(__DIR__ . '/maps.js') ?: 1,
  @filemtime(__DIR__ . '/audio.js') ?: 1,
  @filemtime(__DIR__ . '/game.js') ?: 1
);
?>
<!DOCTYPE html>
<html lang="pt-BR" class="notranslate" translate="no">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>Rally-X Retro Console (1980) — Arcade Clássico | 4u-Labs</title>
  <meta name="description" content="Jogue Rally-X (1980) em um console retrô realista com TV CRT, joystick arcade de 4 direções, cortina de fumaça, radar e som chiptune direto no navegador | 4u-Labs." />
  <link rel="canonical" href="https://4u.ia.br/app/rallyx/" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=20261120-2" />
  <link rel="icon" type="image/svg+xml" href="favicon.svg?v=<?php echo $v; ?>" />
  <link rel="apple-touch-icon" sizes="192x192" href="icon-192.png" />
  <link rel="manifest" href="manifest.json?v=<?php echo $v; ?>" />
  <meta name="theme-color" content="#1a1410" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="4u-Labs" />
  <meta property="og:url" content="https://4u.ia.br/app/rallyx/" />
  <meta property="og:title" content="Rally-X Retro Console (1980) — 4u-Labs" />
  <meta property="og:description" content="Arcade clássico Rally-X (1980) com console retrô, monitor CRT, radar e controles multi-touch." />
  <meta property="og:image" content="https://4u.ia.br/app/rallyx/banner.webp" />
  <link rel="stylesheet" href="style.css?v=<?php echo $v; ?>" />
</head>
<body class="notranslate" translate="no">
  <!-- Topbar Compacta -->
  <header class="topbar">
    <div class="topbar-brand">
      <img src="/logo.webp" alt="4u-Labs" class="brand-logo" onerror="this.style.display='none'" />
      <span class="brand-badge">1980</span>
      <span class="brand-title" data-i18n="title_short">RALLY-X · CONSOLE 1980</span>
    </div>

    <div class="topbar-actions">
      <button type="button" id="btn-crt" class="top-btn active">📺 CRT: ON</button>
      <button type="button" id="btn-sound" class="top-btn active">🔊 Som: ON</button>
      <button type="button" id="btn-fullscreen" class="top-btn" data-i18n="fullscreen">⛶ Tela Cheia</button>
      <button type="button" id="btn-pwa-install" class="top-btn install-btn" data-i18n="install">📲 Instalar App</button>
      <button type="button" id="btn-lang" class="top-btn">🇧🇷 PT</button>
      <button type="button" id="btn-4ulabs" class="top-btn eco-btn">🌐 4u-Labs</button>
      <a href="https://www.paypal.com/ncp/payment/L7YRCS984T33N" target="_blank" rel="noopener" class="top-btn donate-btn" data-i18n="donate">♡ Apoiar</a>
      <button type="button" id="btn-help" class="top-btn" data-i18n="help">❓ Ajuda</button>
    </div>
  </header>

  <!-- Palco Principal: Console Retrô 1980 -->
  <main class="retro-stage">
    <section class="console-cabinet" aria-label="Console Retrô Rally-X 1980">
      <div class="wood-cheek wood-left" aria-hidden="true"></div>

      <div class="cabinet-core">
        <!-- Marquee Superior Iluminado -->
        <div class="marquee-bar">
          <div class="speaker-grille" aria-hidden="true"></div>
          <div class="marquee-sign">
            <span class="marquee-checkers" aria-hidden="true"></span>
            <span class="marquee-title">RALLY-X</span>
            <span class="marquee-sub">4U-LABS ARCADE SERIES · 1980</span>
            <span class="marquee-checkers" aria-hidden="true"></span>
          </div>
          <div class="speaker-grille" aria-hidden="true"></div>
        </div>

        <!-- Monitor CRT -->
        <div class="crt-bezel">
          <div id="crt-screen" class="crt-screen crt-on">
            <canvas id="game-canvas" width="288" height="224"></canvas>
            <div class="crt-scanlines" aria-hidden="true"></div>
            <div class="crt-glare" aria-hidden="true"></div>
            <div id="crt-off-overlay" class="crt-off-overlay" aria-hidden="true"></div>
          </div>
        </div>

        <!-- Painel de Controle do Console Retrô -->
        <div class="control-deck">
          <!-- Joystick Arcade 4 Direções -->
          <div class="deck-left">
            <div id="arcade-joystick" class="joystick-well" role="application" aria-label="Joystick 4 direções">
              <span class="dir-hint dir-n">▲</span>
              <span class="dir-hint dir-e">▶</span>
              <span class="dir-hint dir-s">▼</span>
              <span class="dir-hint dir-w">◀</span>
              <div class="joystick-dustwasher"></div>
              <div id="joystick-knob" class="joystick-knob">
                <div class="knob-shine"></div>
              </div>
            </div>
          </div>

          <!-- Chaves Metálicas, LEDs e Ficha/Start -->
          <div class="deck-center">
            <div class="led-strip">
              <div class="led-item">
                <span id="led-power" class="led-dot on"></span>
                <span data-i18n="led_pwr">LIGADO</span>
              </div>
              <div class="led-item">
                <span id="led-credit" class="led-dot"></span>
                <span data-i18n="led_crd">FICHA</span>
              </div>
              <div class="led-item">
                <span id="led-fuel" class="led-dot led-amber"></span>
                <span data-i18n="led_fuel">COMB.</span>
              </div>
            </div>

            <div class="switches-row">
              <button type="button" id="sw-power" class="metal-switch" title="Power ON/OFF">
                <span class="sw-lever"></span>
                <span class="sw-lbl" data-i18n="pwr_lbl">ENERGIA</span>
              </button>
              <button type="button" id="sw-edition" class="metal-switch" title="1980 / 1981">
                <span class="sw-lever"></span>
                <span class="sw-lbl"><span data-i18n="ed_lbl">EDIÇÃO</span> <em class="sw-val">1980</em></span>
              </button>
              <button type="button" id="sw-skill" class="metal-switch" title="Normal / Pro">
                <span class="sw-lever"></span>
                <span class="sw-lbl"><span data-i18n="skill_lbl">NÍVEL</span> <em class="sw-val">NORM</em></span>
              </button>
            </div>

            <div class="arcade-btns-row">
              <button type="button" id="btn-coin" class="coin-btn" data-i18n="coin_lbl">25¢ FICHA</button>
              <button type="button" id="btn-start" class="start-btn" data-i18n="start_lbl">1P INICIAR</button>
              <button type="button" id="btn-pause" class="mini-console-btn" data-i18n="pause_lbl">PAUSA</button>
              <button type="button" id="btn-reset" class="mini-console-btn" data-i18n="reset_lbl">RESET</button>
            </div>
          </div>

          <!-- Botão Côncavo Vermelho SMOKE -->
          <div class="deck-right">
            <button type="button" id="btn-smoke" class="smoke-button" aria-label="Smoke Screen">
              <span class="smoke-cap">SMOKE</span>
            </button>
            <span class="smoke-label" data-i18n="smoke_lbl">FUMAÇA</span>
          </div>
        </div>
      </div>
      <div class="wood-cheek wood-right" aria-hidden="true"></div>
    </section>
  </main>

  <!-- Rodapé Padrão 4u-Labs -->
  <footer class="site-footer">
    <div class="footer-links">
      <a href="privacidade.php" data-i18n="privacy_link">Privacidade</a>
      <a href="termos.php" data-i18n="terms_link">Termos</a>
      <a href="suporte.php" data-i18n="support_link">Suporte</a>
      <span class="sep">•</span>
      <a href="https://github.com/4u-Labs" target="_blank" rel="noopener">GitHub</a>
      <a href="https://4u-labs.github.io/" target="_blank" rel="noopener">Blog Dev</a>
      <a href="https://alternativeto.net/user/4u-ia-br/added/" target="_blank" rel="noopener">AlternativeTo</a>
      <a href="https://www.youtube.com/@fbr4g4" target="_blank" rel="noopener">YouTube</a>
      <a href="https://www.instagram.com/fbr4g4/" target="_blank" rel="noopener">Instagram</a>
      <a href="https://www.facebook.com/fbr4g4/" target="_blank" rel="noopener">Facebook</a>
      <a href="https://x.com/fbr4g4" target="_blank" rel="noopener">X</a>
      <a href="https://www.linkedin.com/in/fbr4g4/" target="_blank" rel="noopener">LinkedIn</a>
    </div>
    <div class="footer-copy">
      © <?php echo date('Y'); ?> Fabiano Braga // 4u-Labs • <a href="https://4u.ia.br/" target="_blank" rel="noopener">4U.IA.BR</a>
    </div>
  </footer>

  <!-- Modal 4u-Labs (14 Links Oficiais) -->
  <div id="modal-4ulabs" class="modal-backdrop" hidden>
    <div class="modal-card">
      <div class="modal-head">
        <h2 data-i18n="eco_title">4u-Labs — Aplicativos, suporte e comunidade</h2>
        <button type="button" class="modal-close" data-close-modal="modal-4ulabs">✕</button>
      </div>
      <div class="eco-grid">
        <div class="eco-col">
          <h3 data-i18n="eco_inst">Institucional</h3>
          <a href="https://4u.ia.br/" target="_blank" rel="noopener" data-i18n="eco_portal">Portal 4U</a>
          <a href="https://4u.ia.br/loja/index.php" target="_blank" rel="noopener" data-i18n="eco_store">Loja de Apps</a>
          <a href="https://4u.ia.br/suporte.html" target="_blank" rel="noopener" data-i18n="eco_help">Central de Ajuda</a>
          <a href="https://4u.ia.br/sobre.html" target="_blank" rel="noopener" data-i18n="eco_about">Sobre 4U</a>
          <a href="https://4u.ia.br/termos.html" target="_blank" rel="noopener" data-i18n="eco_terms">Termos</a>
          <a href="https://4u.ia.br/politica.html" target="_blank" rel="noopener" data-i18n="eco_privacy">Privacidade</a>
        </div>
        <div class="eco-col">
          <h3 data-i18n="eco_comm">Comunidade &amp; Redes</h3>
          <a href="https://github.com/4u-Labs" target="_blank" rel="noopener">GitHub</a>
          <a href="https://4u-labs.github.io/" target="_blank" rel="noopener">Blog Dev</a>
          <a href="https://alternativeto.net/user/4u-ia-br/added/" target="_blank" rel="noopener">AlternativeTo</a>
          <a href="https://www.youtube.com/@fbr4g4" target="_blank" rel="noopener">YouTube</a>
          <a href="https://www.instagram.com/fbr4g4/" target="_blank" rel="noopener">Instagram</a>
          <a href="https://www.facebook.com/fbr4g4/" target="_blank" rel="noopener">Facebook</a>
          <a href="https://x.com/fbr4g4" target="_blank" rel="noopener">X / Twitter</a>
          <a href="https://www.linkedin.com/in/fbr4g4/" target="_blank" rel="noopener">LinkedIn</a>
        </div>
      </div>
      <div class="modal-foot">
        <a href="https://www.paypal.com/ncp/payment/L7YRCS984T33N" target="_blank" rel="noopener" class="paypal-cta" data-i18n="eco_donate">♡ Apoiar o Projeto (PayPal)</a>
      </div>
    </div>
  </div>

  <!-- Modal Ajuda & Recordes -->
  <div id="modal-help" class="modal-backdrop" hidden>
    <div class="modal-card">
      <div class="modal-head">
        <h2 data-i18n="help_title">Manual do Console Rally-X (1980)</h2>
        <button type="button" class="modal-close" data-close-modal="modal-help">✕</button>
      </div>
      <p class="modal-desc" data-i18n="help_intro"></p>
      <h3 data-i18n="help_keys_title">Controles</h3>
      <ul class="help-list">
        <li data-i18n="help_k1"></li>
        <li data-i18n="help_k2"></li>
        <li data-i18n="help_k3"></li>
        <li data-i18n="help_k4"></li>
        <li data-i18n="help_k5"></li>
      </ul>
      <h3 data-i18n="help_scores_title">Melhores Pontuações</h3>
      <table class="hs-table">
        <tbody id="hs-table-body"></tbody>
      </table>
    </div>
  </div>

  <!-- Modal Novo Recorde -->
  <div id="modal-highscore" class="modal-backdrop" hidden>
    <div class="modal-card modal-sm">
      <h2 data-i18n="hs_title">NOVO RECORDE!</h2>
      <div class="hs-entry-row">
        <input type="text" id="hs-initials-input" maxlength="3" value="4UL" autocomplete="off" />
        <button type="button" id="hs-save-btn" class="start-btn" data-i18n="hs_save">SALVAR RECORDE</button>
      </div>
    </div>
  </div>

  <script src="sprites.js?v=<?php echo $v; ?>"></script>
  <script src="maps.js?v=<?php echo $v; ?>"></script>
  <script src="audio.js?v=<?php echo $v; ?>"></script>
  <script src="game.js?v=<?php echo $v; ?>"></script>
</body>
</html>
