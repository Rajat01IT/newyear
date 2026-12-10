(function (global) {
  'use strict';

  const CardPlatform = (global.CardPlatform = global.CardPlatform || {});

  /**
   * Builds a bespoke vector illustration for any occasion using a unique ID prefix
   * so multiple instances (grid thumbnail, hero preview, final card) never collide.
   */
  function buildArtwork(id, p) {
    switch (id) {
      case 'christmas':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFE69A" stop-opacity="0.44" />
                <stop offset="55%" stop-color="#E5B95C" stop-opacity="0.14" />
                <stop offset="100%" stop-color="#E5B95C" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-p1" x1="170" y1="62" x2="170" y2="170" gradientUnits="userSpaceOnUse">
                <stop stop-color="#298C68" /><stop offset="1" stop-color="#0F4635" />
              </linearGradient>
              <linearGradient id="${p}-p2" x1="170" y1="120" x2="170" y2="245" gradientUnits="userSpaceOnUse">
                <stop stop-color="#227A5A" /><stop offset="1" stop-color="#0B3B2C" />
              </linearGradient>
              <linearGradient id="${p}-p3" x1="170" y1="182" x2="170" y2="328" gradientUnits="userSpaceOnUse">
                <stop stop-color="#1C6B4E" /><stop offset="1" stop-color="#082E22" />
              </linearGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF7D6" /><stop offset="0.45" stop-color="#F2C45F" /><stop offset="1" stop-color="#B77B1F" />
              </linearGradient>
              <linearGradient id="${p}-red" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#E64A5E" /><stop offset="1" stop-color="#9A1F32" />
              </linearGradient>
              <linearGradient id="${p}-blue" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#4A8FE6" /><stop offset="1" stop-color="#1E4B8F" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="152" fill="url(#${p}-halo)" />
            <ellipse cx="170" cy="360" rx="122" ry="16" fill="rgba(214,232,255,0.16)" />
            <rect x="152" y="318" width="36" height="38" rx="5" fill="#5A3318" />
            <path d="M170 178L54 322C96 336 244 336 286 322L170 178Z" fill="url(#${p}-p3)" />
            <path d="M170 118L74 246C112 258 228 258 266 246L170 118Z" fill="url(#${p}-p2)" />
            <path d="M170 62L102 168C130 178 210 178 238 168L170 62Z" fill="url(#${p}-p1)" />
            <path d="M119 146Q170 173 221 142" stroke="url(#${p}-gold)" stroke-width="3" stroke-linecap="round" opacity="0.9" />
            <path d="M94 216Q170 250 246 212" stroke="url(#${p}-gold)" stroke-width="3.2" stroke-linecap="round" opacity="0.9" />
            <path d="M72 290Q170 329 268 286" stroke="url(#${p}-gold)" stroke-width="3.4" stroke-linecap="round" opacity="0.9" />
            <circle cx="144" cy="138" r="7" fill="#D9384D" />
            <circle cx="195" cy="146" r="6.5" fill="url(#${p}-gold)" />
            <circle cx="122" cy="206" r="8" fill="url(#${p}-gold)" />
            <circle cx="184" cy="198" r="7.5" fill="#D9384D" />
            <circle cx="225" cy="224" r="7.5" fill="#4693E6" />
            <circle cx="102" cy="282" r="8.5" fill="#D9384D" />
            <circle cx="164" cy="290" r="9" fill="url(#${p}-gold)" />
            <circle cx="232" cy="282" r="8" fill="#D9384D" />
            <g class="anim-star">
              <circle cx="170" cy="44" r="24" fill="#FFE699" opacity="0.28" />
              <path d="M170 14L177 33.5L197.5 35L181.5 47.8L186.8 68L170 56.5L153.2 68L158.5 47.8L142.5 35L163 33.5L170 14Z" fill="url(#${p}-gold)" />
            </g>
            <g>
              <circle class="bulb bulb-a" cx="170" cy="102" r="5" fill="currentColor" style="color:#FFE48F" />
              <circle class="bulb bulb-b" cx="152" cy="120" r="4.8" fill="currentColor" style="color:#FF6B7A" />
              <circle class="bulb bulb-c" cx="192" cy="122" r="4.8" fill="currentColor" style="color:#7BF1B8" />
              <circle class="bulb bulb-a" cx="132" cy="160" r="5.5" fill="currentColor" style="color:#FFB84D" />
              <circle class="bulb bulb-b" cx="172" cy="168" r="5.5" fill="currentColor" style="color:#FFF4C8" />
              <circle class="bulb bulb-c" cx="212" cy="164" r="5.2" fill="currentColor" style="color:#FF6B7A" />
              <circle class="bulb bulb-a" cx="106" cy="230" r="6" fill="currentColor" style="color:#7BF1B8" />
              <circle class="bulb bulb-b" cx="152" cy="236" r="6" fill="currentColor" style="color:#FFE48F" />
              <circle class="bulb bulb-c" cx="200" cy="238" r="5.8" fill="currentColor" style="color:#FFB84D" />
              <circle class="bulb bulb-a" cx="242" cy="230" r="5.5" fill="currentColor" style="color:#FF6B7A" />
              <circle class="bulb bulb-b" cx="84" cy="306" r="6" fill="currentColor" style="color:#FFE48F" />
              <circle class="bulb bulb-c" cx="134" cy="310" r="6" fill="currentColor" style="color:#FF6B7A" />
              <circle class="bulb bulb-a" cx="196" cy="312" r="6" fill="currentColor" style="color:#7BF1B8" />
              <circle class="bulb bulb-b" cx="252" cy="304" r="5.8" fill="currentColor" style="color:#FFB84D" />
            </g>
            <rect x="88" y="330" width="44" height="30" rx="4" fill="url(#${p}-red)" />
            <rect x="106" y="330" width="8" height="30" fill="url(#${p}-gold)" />
            <rect x="88" y="341" width="44" height="7" fill="url(#${p}-gold)" />
            <rect x="208" y="334" width="40" height="26" rx="4" fill="url(#${p}-blue)" />
            <rect x="224" y="334" width="7" height="26" fill="url(#${p}-gold)" />
            <rect x="208" y="343" width="40" height="6" fill="url(#${p}-gold)" />
          </svg>`;

      case 'diwali':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="48%" r="48%">
                <stop offset="0%" stop-color="#FFD46B" stop-opacity="0.48" />
                <stop offset="55%" stop-color="#FF7D2E" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#5B1B7C" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF5C4" /><stop offset="0.5" stop-color="#F6B940" /><stop offset="1" stop-color="#A85D14" />
              </linearGradient>
              <linearGradient id="${p}-pot" x1="170" y1="226" x2="170" y2="310" gradientUnits="userSpaceOnUse">
                <stop stop-color="#F0A53C" /><stop offset="0.55" stop-color="#B8561A" /><stop offset="1" stop-color="#6A240B" />
              </linearGradient>
              <linearGradient id="${p}-flame" x1="170" y1="125" x2="170" y2="225" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FFFCE0" /><stop offset="0.45" stop-color="#FFCF4D" /><stop offset="1" stop-color="#FF5E1A" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="196" r="154" fill="url(#${p}-halo)" />
            <!-- Rangoli Mandala Ring -->
            <g class="anim-spin-slow" opacity="0.72">
              <circle cx="170" cy="196" r="118" stroke="#F6C55D" stroke-width="1.4" stroke-dasharray="6 8" />
              <circle cx="170" cy="196" r="92" stroke="#E06EFF" stroke-width="1.4" stroke-dasharray="3 6" />
              <path d="M170 62L186 96L170 112L154 96Z M170 330L186 296L170 280L154 296Z M36 196L70 180L86 196L70 212Z M304 196L270 180L254 196L270 212Z" fill="url(#${p}-gold)" opacity="0.65" />
            </g>
            <!-- Hanging Marigold Lanterns -->
            <line x1="78" y1="30" x2="78" y2="108" stroke="#F6C55D" stroke-width="1.5" opacity="0.6" />
            <circle class="bulb bulb-a" cx="78" cy="116" r="14" fill="currentColor" style="color:#FF9A2E" />
            <line x1="262" y1="30" x2="262" y2="108" stroke="#F6C55D" stroke-width="1.5" opacity="0.6" />
            <circle class="bulb bulb-b" cx="262" cy="116" r="14" fill="currentColor" style="color:#FFD46B" />
            <!-- Glowing Flame -->
            <g class="anim-flame">
              <ellipse cx="170" cy="182" rx="34" ry="48" fill="#FFB338" opacity="0.26" />
              <path d="M170 118C189 152 200 179 194 205C189 224 151 224 146 205C140 179 151 152 170 118Z" fill="url(#${p}-flame)" />
              <path d="M170 154C180 172 183 189 178 206C175 215 165 215 162 206C157 189 160 172 170 154Z" fill="#FFFDF0" />
            </g>
            <!-- Ornate Brass Diya Bowl -->
            <path d="M74 232C94 288 124 312 170 312C216 312 246 288 266 232C236 248 204 252 170 252C136 252 104 248 74 232Z" fill="url(#${p}-pot)" />
            <ellipse cx="170" cy="232" rx="96" ry="18" fill="#5D1E0A" stroke="url(#${p}-gold)" stroke-width="2.5" />
            <ellipse cx="170" cy="233" rx="72" ry="10" fill="#B55C18" opacity="0.85" />
            <path d="M122 312H218L206 332H134L122 312Z" fill="url(#${p}-gold)" />
            <ellipse cx="170" cy="346" rx="84" ry="10" fill="rgba(255,212,107,0.2)" />
            <!-- Sparkles -->
            <path class="sparkle s1" d="M106 154L110 164L120 168L110 172L106 182L102 172L92 168L102 164Z" fill="#FFF2B2" />
            <path class="sparkle s2" d="M234 154L238 164L248 168L238 172L234 182L230 172L220 168L230 164Z" fill="#FFF2B2" />
          </svg>`;

      case 'eid-al-adha':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFE79E" stop-opacity="0.38" />
                <stop offset="60%" stop-color="#199E74" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#091D33" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF8D8" /><stop offset="0.5" stop-color="#F2C45F" /><stop offset="1" stop-color="#B07A22" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Geometric Islamic 8-point Star Frame -->
            <g opacity="0.34" stroke="url(#${p}-gold)" stroke-width="1.4">
              <rect x="78" y="98" width="184" height="184" rx="8" />
              <rect x="78" y="98" width="184" height="184" rx="8" transform="rotate(45 170 190)" />
            </g>
            <!-- Crescent Moon -->
            <path d="M186 84C138 84 102 122 102 170C102 218 138 256 186 256C205 256 223 249 237 238C224 242 210 242 197 237C162 224 146 184 159 149C168 124 191 107 216 104C207 91 197 84 186 84Z" fill="url(#${p}-gold)" />
            <!-- Hanging Brass Fanoos Lantern -->
            <line x1="228" y1="54" x2="228" y2="152" stroke="url(#${p}-gold)" stroke-width="2" />
            <g class="anim-float">
              <path d="M228 152L204 182H252L228 152Z" fill="url(#${p}-gold)" />
              <rect x="206" y="182" width="44" height="62" rx="6" fill="#0E4A3A" stroke="url(#${p}-gold)" stroke-width="2.5" />
              <ellipse class="bulb bulb-a" cx="228" cy="213" rx="11" ry="18" fill="currentColor" style="color:#FFE58F" />
              <path d="M206 244L228 264L250 244Z" fill="url(#${p}-gold)" />
            </g>
            <!-- Twinkling Star inside Crescent -->
            <g class="anim-star">
              <path d="M196 146L201 160L215 162L204 171L207 185L196 177L185 185L188 171L177 162L191 160Z" fill="#FFF7D6" />
            </g>
            <!-- Arch Base -->
            <path d="M72 346C96 314 132 302 170 302C208 302 244 314 268 346" stroke="url(#${p}-gold)" stroke-width="2" opacity="0.6" />
            <path class="sparkle s1" d="M88 122L91 130L99 133L91 136L88 144L85 136L77 133L85 130Z" fill="#FFE694" />
            <path class="sparkle s2" d="M268 118L271 126L279 129L271 132L268 140L265 132L257 129L265 126Z" fill="#FFE694" />
          </svg>`;

      case 'new-year':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFE7A1" stop-opacity="0.44" />
                <stop offset="100%" stop-color="#0A0E1C" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF7D6" /><stop offset="0.5" stop-color="#F2C45F" /><stop offset="1" stop-color="#B07A22" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="186" r="150" fill="url(#${p}-halo)" />
            <!-- Midnight Clock Medallion -->
            <circle cx="170" cy="202" r="88" fill="rgba(10,16,34,0.85)" stroke="url(#${p}-gold)" stroke-width="3.5" />
            <circle cx="170" cy="202" r="76" stroke="rgba(242,197,97,0.4)" stroke-width="1.2" stroke-dasharray="4 6" />
            <line x1="170" y1="202" x2="170" y2="146" stroke="#FFF4CC" stroke-width="3.5" stroke-linecap="round" />
            <line x1="170" y1="202" x2="196" y2="164" stroke="#F2C45F" stroke-width="3" stroke-linecap="round" />
            <circle cx="170" cy="202" r="6" fill="url(#${p}-gold)" />
            <!-- Firework Bursts -->
            <g class="anim-star">
              <path d="M84 94L84 68M84 94L104 78M84 94L106 102M84 94L84 118M84 94L62 102M84 94L64 78" stroke="#FFE48F" stroke-width="2.4" stroke-linecap="round" />
              <circle class="bulb bulb-a" cx="84" cy="94" r="5" fill="currentColor" style="color:#FFE48F" />
            </g>
            <g class="anim-star">
              <path d="M256 104L256 76M256 104L278 86M256 104L280 112M256 104L256 130M256 104L232 112M256 104L234 86" stroke="#FF82A9" stroke-width="2.4" stroke-linecap="round" />
              <circle class="bulb bulb-b" cx="256" cy="104" r="5" fill="currentColor" style="color:#FF82A9" />
            </g>
            <!-- Champagne Flutes Crossed -->
            <path d="M126 300L148 352M148 352H134M148 352H162" stroke="url(#${p}-gold)" stroke-width="2.6" stroke-linecap="round" />
            <path d="M214 300L192 352M192 352H178M192 352H206" stroke="url(#${p}-gold)" stroke-width="2.6" stroke-linecap="round" />
            <path class="sparkle s1" d="M170 64L174 75L185 79L174 83L170 94L166 83L155 79L166 75Z" fill="#FFF3C2" />
          </svg>`;

      case 'chinese-new-year':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="48%" r="48%">
                <stop offset="0%" stop-color="#FFD45E" stop-opacity="0.4" />
                <stop offset="60%" stop-color="#D41E2D" stop-opacity="0.2" />
                <stop offset="100%" stop-color="#30060A" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-red" x1="0" y1="0" x2="0" y2="1">
                <stop stop-color="#FF4A55" /><stop offset="1" stop-color="#A10D1B" />
              </linearGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF5C2" /><stop offset="0.5" stop-color="#F6C244" /><stop offset="1" stop-color="#B07218" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="152" fill="url(#${p}-halo)" />
            <circle cx="170" cy="190" r="112" stroke="url(#${p}-gold)" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.55" />
            <!-- Main Imperial Lantern -->
            <line x1="170" y1="40" x2="170" y2="86" stroke="url(#${p}-gold)" stroke-width="3" />
            <g class="anim-float">
              <rect x="134" y="86" width="72" height="14" rx="5" fill="url(#${p}-gold)" />
              <ellipse cx="170" cy="176" rx="76" ry="78" fill="url(#${p}-red)" stroke="url(#${p}-gold)" stroke-width="2.5" />
              <ellipse cx="170" cy="176" rx="46" ry="78" stroke="url(#${p}-gold)" stroke-width="1.6" opacity="0.7" />
              <ellipse cx="170" cy="176" rx="20" ry="78" stroke="url(#${p}-gold)" stroke-width="1.6" opacity="0.7" />
              <rect x="136" y="252" width="68" height="14" rx="5" fill="url(#${p}-gold)" />
              <!-- Tassels -->
              <line x1="170" y1="266" x2="170" y2="334" stroke="#F6C244" stroke-width="3.5" />
              <line x1="158" y1="266" x2="152" y2="322" stroke="#FF4A55" stroke-width="2.5" />
              <line x1="182" y1="266" x2="188" y2="322" stroke="#FF4A55" stroke-width="2.5" />
              <circle cx="170" cy="282" r="8" fill="url(#${p}-gold)" />
            </g>
            <!-- Side Mini Lanterns -->
            <circle class="bulb bulb-a" cx="68" cy="146" r="22" fill="currentColor" style="color:#E62939" />
            <circle class="bulb bulb-b" cx="272" cy="146" r="22" fill="currentColor" style="color:#E62939" />
            <path class="sparkle s1" d="M74 84L77 92L85 95L77 98L74 106L71 98L63 95L71 92Z" fill="#FFE68C" />
            <path class="sparkle s2" d="M266 84L269 92L277 95L269 98L266 106L263 98L255 95L263 92Z" fill="#FFE68C" />
          </svg>`;

      case 'easter':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFF0BA" stop-opacity="0.45" />
                <stop offset="60%" stop-color="#A88BEB" stop-opacity="0.18" />
                <stop offset="100%" stop-color="#192344" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-egg1" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFD4E5" /><stop offset="1" stop-color="#E87AA8" />
              </linearGradient>
              <linearGradient id="${p}-egg2" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#C8F7E3" /><stop offset="1" stop-color="#4EBFA0" />
              </linearGradient>
              <linearGradient id="${p}-egg3" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF3B8" /><stop offset="1" stop-color="#F2B84B" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Spring Botanical Wreath -->
            <ellipse cx="170" cy="316" rx="116" ry="26" fill="#2A7B5D" opacity="0.7" />
            <path d="M84 300C96 264 114 252 126 296M256 300C244 264 226 252 214 296" stroke="#62D4A3" stroke-width="4" stroke-linecap="round" />
            <!-- Painted Easter Eggs -->
            <ellipse cx="112" cy="242" rx="40" ry="54" transform="rotate(-12 112 242)" fill="url(#${p}-egg2)" stroke="#FFF5D6" stroke-width="2" />
            <ellipse cx="228" cy="242" rx="40" ry="54" transform="rotate(12 228 242)" fill="url(#${p}-egg3)" stroke="#FFF5D6" stroke-width="2" />
            <ellipse cx="170" cy="222" rx="48" ry="66" fill="url(#${p}-egg1)" stroke="#FFF8E8" stroke-width="2.5" />
            <path d="M126 218Q148 202 170 218T214 218" stroke="#FFF9E0" stroke-width="3.5" fill="none" />
            <path d="M130 244Q150 260 170 244T210 244" stroke="#FFE27A" stroke-width="3" fill="none" />
            <circle cx="170" cy="186" r="6" fill="#FFF8E2" />
            <path class="sparkle s1" d="M170 88L174 99L185 103L174 107L170 118L166 107L155 103L166 99Z" fill="#FFF3C2" />
            <path class="sparkle s2" d="M96 132L99 140L107 143L99 146L96 154L93 146L85 143L93 140Z" fill="#FFD1E3" />
          </svg>`;

      case 'hanukkah':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFE79E" stop-opacity="0.38" />
                <stop offset="55%" stop-color="#3F7FFF" stop-opacity="0.18" />
                <stop offset="100%" stop-color="#07122B" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF7D6" /><stop offset="0.5" stop-color="#F2C45F" /><stop offset="1" stop-color="#B07A22" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Subtle Star of David Halo -->
            <g opacity="0.22" stroke="#B5D8FF" stroke-width="1.6">
              <polygon points="170,64 252,206 88,206" />
              <polygon points="170,254 252,112 88,112" />
            </g>
            <!-- Hanukkiah Menorah (9 branches) -->
            <path d="M62 180C62 246 110 278 170 278C230 278 278 246 278 180" stroke="url(#${p}-gold)" stroke-width="5" stroke-linecap="round" />
            <path d="M88 180C88 230 124 256 170 256C216 256 252 230 252 180" stroke="url(#${p}-gold)" stroke-width="4.5" stroke-linecap="round" />
            <path d="M114 180C114 214 138 234 170 234C202 234 226 214 226 180" stroke="url(#${p}-gold)" stroke-width="4" stroke-linecap="round" />
            <path d="M140 180C140 198 154 212 170 212C186 212 200 198 200 180" stroke="url(#${p}-gold)" stroke-width="4" stroke-linecap="round" />
            <line x1="170" y1="156" x2="170" y2="332" stroke="url(#${p}-gold)" stroke-width="7" stroke-linecap="round" />
            <path d="M120 332H220L208 348H132L120 332Z" fill="url(#${p}-gold)" />
            <!-- 9 Candles & Flames -->
            <g fill="#F0F5FF">
              <rect x="57" y="152" width="10" height="30" rx="2" /><rect x="83" y="152" width="10" height="30" rx="2" />
              <rect x="109" y="152" width="10" height="30" rx="2" /><rect x="135" y="152" width="10" height="30" rx="2" />
              <rect x="164" y="128" width="12" height="34" rx="2" fill="#FFF7D6" />
              <rect x="195" y="152" width="10" height="30" rx="2" /><rect x="221" y="152" width="10" height="30" rx="2" />
              <rect x="247" y="152" width="10" height="30" rx="2" /><rect x="273" y="152" width="10" height="30" rx="2" />
            </g>
            <g class="anim-flame">
              <circle class="bulb bulb-a" cx="62" cy="142" r="5" fill="currentColor" style="color:#FFD466" />
              <circle class="bulb bulb-b" cx="88" cy="142" r="5" fill="currentColor" style="color:#FFD466" />
              <circle class="bulb bulb-c" cx="114" cy="142" r="5" fill="currentColor" style="color:#FFD466" />
              <circle class="bulb bulb-a" cx="140" cy="142" r="5" fill="currentColor" style="color:#FFD466" />
              <circle class="bulb bulb-b" cx="170" cy="116" r="6.5" fill="currentColor" style="color:#FFF3B0" />
              <circle class="bulb bulb-c" cx="200" cy="142" r="5" fill="currentColor" style="color:#FFD466" />
              <circle class="bulb bulb-a" cx="226" cy="142" r="5" fill="currentColor" style="color:#FFD466" />
              <circle class="bulb bulb-b" cx="252" cy="142" r="5" fill="currentColor" style="color:#FFD466" />
              <circle class="bulb bulb-c" cx="278" cy="142" r="5" fill="currentColor" style="color:#FFD466" />
            </g>
          </svg>`;

      case 'halloween':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-moon" cx="50%" cy="40%" r="48%">
                <stop offset="0%" stop-color="#FFE4A0" stop-opacity="0.45" />
                <stop offset="55%" stop-color="#A55CFF" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#11081F" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-pump" x1="170" y1="186" x2="170" y2="338" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FF9A2E" /><stop offset="1" stop-color="#C9460C" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="176" r="150" fill="url(#${p}-moon)" />
            <circle cx="170" cy="148" r="88" fill="#FFF1C2" opacity="0.18" />
            <!-- Flying Bats -->
            <path class="anim-float" d="M84 114C94 102 106 106 112 114C118 106 130 102 140 114C128 118 120 124 112 128C104 124 96 118 84 114Z" fill="#180D29" />
            <path class="anim-float" d="M214 88C222 78 232 82 238 88C244 82 254 78 262 88C252 92 244 96 238 100C232 96 224 92 214 88Z" fill="#180D29" />
            <!-- Carved Jack-o'-Lantern -->
            <path d="M162 170C162 152 172 142 182 146L176 174Z" fill="#467A34" />
            <ellipse cx="170" cy="256" rx="102" ry="74" fill="url(#${p}-pump)" />
            <ellipse cx="170" cy="256" rx="64" ry="74" stroke="#B83B08" stroke-width="2.5" opacity="0.55" />
            <ellipse cx="170" cy="256" rx="28" ry="74" stroke="#B83B08" stroke-width="2.5" opacity="0.55" />
            <!-- Glowing Eyes & Grin -->
            <polygon class="bulb bulb-a" points="122,238 148,224 152,248" fill="currentColor" style="color:#FFF099" />
            <polygon class="bulb bulb-a" points="218,238 192,224 188,248" fill="currentColor" style="color:#FFF099" />
            <polygon class="bulb bulb-b" points="170,252 162,268 178,268" fill="currentColor" style="color:#FFF099" />
            <path class="bulb bulb-a" d="M116 282C138 304 202 304 224 282L212 298L194 290L184 302L156 302L146 290L128 298Z" fill="currentColor" style="color:#FFE880" />
            <ellipse cx="170" cy="342" rx="116" ry="14" fill="rgba(165,92,255,0.22)" />
          </svg>`;

      case 'thanksgiving':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="48%" r="48%">
                <stop offset="0%" stop-color="#FFD88A" stop-opacity="0.4" />
                <stop offset="60%" stop-color="#D96B27" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#221007" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFE69C" /><stop offset="1" stop-color="#C87623" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="196" r="150" fill="url(#${p}-halo)" />
            <!-- Autumn Leaves -->
            <path d="M98 158C80 120 118 98 134 134C150 100 184 118 166 154Z" fill="#D94E28" opacity="0.88" />
            <path d="M242 158C260 120 222 98 206 134C190 100 156 118 174 154Z" fill="#E89A2A" opacity="0.88" />
            <!-- Harvest Pumpkin & Wheat -->
            <path d="M166 172C166 154 176 146 184 150L178 174Z" fill="#5D7D32" />
            <ellipse cx="170" cy="248" rx="92" ry="66" fill="#E67E22" />
            <ellipse cx="170" cy="248" rx="58" ry="66" fill="#F39C38" opacity="0.85" />
            <ellipse cx="170" cy="248" rx="26" ry="66" fill="#FAAD4D" opacity="0.85" />
            <!-- Mini Gourd & Candlelight -->
            <ellipse cx="96" cy="284" rx="34" ry="26" fill="#C9462E" />
            <ellipse cx="244" cy="284" rx="34" ry="26" fill="#E8B342" />
            <path class="sparkle s1" d="M170 84L174 95L185 99L174 103L170 114L166 103L155 99L166 95Z" fill="#FFE694" />
            <ellipse cx="170" cy="332" rx="116" ry="14" fill="rgba(255,204,112,0.18)" />
          </svg>`;

      case 'st-patricks-day':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="48%" r="48%">
                <stop offset="0%" stop-color="#86FFBA" stop-opacity="0.34" />
                <stop offset="60%" stop-color="#F2C45F" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#052115" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-leaf" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#5BF09B" /><stop offset="1" stop-color="#0E7843" />
              </linearGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF5C4" /><stop offset="1" stop-color="#D4952A" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Rainbow Arc -->
            <path d="M56 238C56 142 108 94 170 94C232 94 284 142 284 238" stroke="#FF6B7A" stroke-width="6" opacity="0.45" stroke-linecap="round" />
            <path d="M68 238C68 152 114 106 170 106C226 106 272 152 272 238" stroke="#FFD15C" stroke-width="6" opacity="0.55" stroke-linecap="round" />
            <path d="M80 238C80 162 120 118 170 118C220 118 260 162 260 238" stroke="#5CE89A" stroke-width="6" opacity="0.55" stroke-linecap="round" />
            <!-- Four-Leaf Clover Crest -->
            <g class="anim-float">
              <circle cx="136" cy="176" r="38" fill="url(#${p}-leaf)" stroke="#B7FFCF" stroke-width="1.5" />
              <circle cx="204" cy="176" r="38" fill="url(#${p}-leaf)" stroke="#B7FFCF" stroke-width="1.5" />
              <circle cx="136" cy="240" r="38" fill="url(#${p}-leaf)" stroke="#B7FFCF" stroke-width="1.5" />
              <circle cx="204" cy="240" r="38" fill="url(#${p}-leaf)" stroke="#B7FFCF" stroke-width="1.5" />
              <path d="M170 212C170 264 156 312 138 334" stroke="#22B86A" stroke-width="8" stroke-linecap="round" />
            </g>
            <!-- Lucky Gold Coins -->
            <circle cx="122" cy="332" r="14" fill="url(#${p}-gold)" />
            <circle cx="152" cy="336" r="14" fill="url(#${p}-gold)" />
            <circle cx="182" cy="334" r="14" fill="url(#${p}-gold)" />
            <path class="sparkle s1" d="M170 68L174 79L185 83L174 87L170 98L166 87L155 83L166 79Z" fill="#FFE89C" />
          </svg>`;

      case 'passover':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="48%" r="48%">
                <stop offset="0%" stop-color="#FFE7A1" stop-opacity="0.38" />
                <stop offset="100%" stop-color="#0D1633" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF7D6" /><stop offset="0.5" stop-color="#F2C45F" /><stop offset="1" stop-color="#A8741E" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Ceremonial Seder Plate -->
            <circle cx="170" cy="212" r="96" fill="rgba(255,248,232,0.1)" stroke="url(#${p}-gold)" stroke-width="3" />
            <circle cx="170" cy="212" r="76" stroke="url(#${p}-gold)" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.65" />
            <!-- Kiddush Wine Goblet -->
            <path d="M138 148H202L192 204C189 222 151 222 148 204L138 148Z" fill="url(#${p}-gold)" />
            <ellipse cx="170" cy="148" rx="32" ry="8" fill="#8C1E3B" stroke="url(#${p}-gold)" stroke-width="2" />
            <rect x="165" y="218" width="10" height="46" fill="url(#${p}-gold)" />
            <ellipse cx="170" cy="268" rx="30" ry="8" fill="url(#${p}-gold)" />
            <!-- Symbolic Seder Accents -->
            <circle cx="106" cy="192" r="14" fill="rgba(255,235,180,0.22)" stroke="url(#${p}-gold)" stroke-width="1.5" />
            <circle cx="234" cy="192" r="14" fill="rgba(255,235,180,0.22)" stroke="url(#${p}-gold)" stroke-width="1.5" />
            <circle cx="128" cy="256" r="14" fill="rgba(255,235,180,0.22)" stroke="url(#${p}-gold)" stroke-width="1.5" />
            <circle cx="212" cy="256" r="14" fill="rgba(255,235,180,0.22)" stroke="url(#${p}-gold)" stroke-width="1.5" />
            <path class="sparkle s1" d="M170 76L174 87L185 91L174 95L170 106L166 95L155 91L166 87Z" fill="#FFF3C2" />
          </svg>`;

      case 'independence-day':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFE79E" stop-opacity="0.38" />
                <stop offset="55%" stop-color="#2D6BE4" stop-opacity="0.22" />
                <stop offset="100%" stop-color="#071129" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF7D6" /><stop offset="1" stop-color="#E5B24C" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="186" r="150" fill="url(#${p}-halo)" />
            <!-- Firework Rays -->
            <g class="anim-star">
              <path d="M170 74V298M58 186H282M90 106L250 266M250 106L90 266" stroke="url(#${p}-gold)" stroke-width="2" opacity="0.45" stroke-linecap="round" />
              <circle class="bulb bulb-a" cx="90" cy="106" r="6" fill="currentColor" style="color:#FF5A6E" />
              <circle class="bulb bulb-b" cx="250" cy="106" r="6" fill="currentColor" style="color:#69A9FF" />
              <circle class="bulb bulb-c" cx="90" cy="266" r="6" fill="currentColor" style="color:#FFFFFF" />
              <circle class="bulb bulb-a" cx="250" cy="266" r="6" fill="currentColor" style="color:#FFE282" />
            </g>
            <!-- Liberty Star Crest -->
            <circle cx="170" cy="186" r="68" fill="#102C66" stroke="url(#${p}-gold)" stroke-width="3.5" />
            <path d="M170 132L183 168L222 170L191 193L201 230L170 209L139 230L149 193L118 170L157 168Z" fill="url(#${p}-gold)" />
            <!-- Flowing Patriotic Ribbons -->
            <path d="M74 316C116 296 224 296 266 316" stroke="#E84358" stroke-width="8" stroke-linecap="round" />
            <path d="M84 332C122 314 218 314 256 332" stroke="#F8FAFF" stroke-width="6" stroke-linecap="round" />
            <path d="M96 348C130 332 210 332 244 348" stroke="#3678E8" stroke-width="8" stroke-linecap="round" />
          </svg>`;

      case 'birthday':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="48%" r="48%">
                <stop offset="0%" stop-color="#FFE294" stop-opacity="0.4" />
                <stop offset="60%" stop-color="#FF6699" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#0D1638" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-cake1" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FF94B6" /><stop offset="1" stop-color="#D94B7C" />
              </linearGradient>
              <linearGradient id="${p}-cake2" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF0C2" /><stop offset="1" stop-color="#F2B84B" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="196" r="150" fill="url(#${p}-halo)" />
            <!-- Floating Balloons -->
            <g class="anim-float">
              <ellipse cx="78" cy="126" rx="28" ry="34" fill="#FF6B9A" />
              <path d="M78 160Q84 198 74 234" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" />
              <ellipse cx="262" cy="116" rx="28" ry="34" fill="#5CE0B8" />
              <path d="M262 150Q254 190 264 230" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" />
              <ellipse cx="170" cy="78" rx="24" ry="29" fill="#FFD15C" />
            </g>
            <!-- Multi-Tier Birthday Cake -->
            <ellipse cx="170" cy="340" rx="112" ry="14" fill="rgba(255,255,255,0.16)" />
            <rect x="86" y="272" width="168" height="62" rx="12" fill="url(#${p}-cake1)" />
            <rect x="112" y="218" width="116" height="54" rx="10" fill="url(#${p}-cake2)" />
            <path d="M86 286Q107 302 128 286T170 286T212 286T254 286" stroke="#FFF6E8" stroke-width="6" fill="none" stroke-linecap="round" />
            <!-- Candles & Flames -->
            <rect x="136" y="180" width="10" height="38" rx="3" fill="#63B3FF" />
            <rect x="165" y="172" width="10" height="46" rx="3" fill="#FF75A0" />
            <rect x="194" y="180" width="10" height="38" rx="3" fill="#6BE6AF" />
            <g class="anim-flame">
              <circle class="bulb bulb-a" cx="141" cy="170" r="6" fill="currentColor" style="color:#FFE46B" />
              <circle class="bulb bulb-b" cx="170" cy="162" r="7" fill="currentColor" style="color:#FFE46B" />
              <circle class="bulb bulb-c" cx="199" cy="170" r="6" fill="currentColor" style="color:#FFE46B" />
            </g>
          </svg>`;

      case 'anniversary':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="48%" r="48%">
                <stop offset="0%" stop-color="#FFD1DC" stop-opacity="0.34" />
                <stop offset="55%" stop-color="#F2C45F" stop-opacity="0.18" />
                <stop offset="100%" stop-color="#290B1A" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF7D6" /><stop offset="0.5" stop-color="#F5C663" /><stop offset="1" stop-color="#B87C22" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="194" r="150" fill="url(#${p}-halo)" />
            <!-- Floral Heart Frame -->
            <path d="M170 304C170 304 68 238 68 164C68 124 98 96 134 96C153 96 165 106 170 116C175 106 187 96 206 96C242 96 272 124 272 164C272 238 170 304 170 304Z" stroke="#FF9DB8" stroke-width="3" fill="rgba(255,157,184,0.08)" />
            <!-- Intertwined Golden Rings -->
            <circle cx="144" cy="196" r="46" stroke="url(#${p}-gold)" stroke-width="8" />
            <circle cx="196" cy="196" r="46" stroke="url(#${p}-gold)" stroke-width="8" />
            <path class="sparkle s1" d="M170 132L174 143L185 147L174 151L170 162L166 151L155 147L166 143Z" fill="#FFF4CC" />
            <path class="sparkle s2" d="M170 324L173 332L181 335L173 338L170 346L167 338L159 335L167 332Z" fill="#FFD1E1" />
          </svg>`;

      case 'wedding':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFF5D9" stop-opacity="0.42" />
                <stop offset="100%" stop-color="#1E1A2B" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF9E6" /><stop offset="0.5" stop-color="#ECC268" /><stop offset="1" stop-color="#B0812B" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Botanical Floral Arch -->
            <path d="M74 328V186C74 122 116 78 170 78C224 78 266 122 266 186V328" stroke="url(#${p}-gold)" stroke-width="3" />
            <circle cx="94" cy="128" r="18" fill="#FFE6EB" /><circle cx="116" cy="102" r="14" fill="#FFD1DC" />
            <circle cx="246" cy="128" r="18" fill="#FFE6EB" /><circle cx="224" cy="102" r="14" fill="#FFD1DC" />
            <circle cx="170" cy="78" r="20" fill="#FFF7EC" />
            <!-- Wedding Rings & Bouquet -->
            <circle cx="148" cy="216" r="36" stroke="url(#${p}-gold)" stroke-width="7" />
            <circle cx="192" cy="216" r="36" stroke="url(#${p}-gold)" stroke-width="7" />
            <path d="M126 300Q170 278 214 300" stroke="#7ED6A7" stroke-width="4" stroke-linecap="round" />
            <path class="sparkle s1" d="M170 142L174 152L184 156L174 160L170 170L166 160L156 156L166 152Z" fill="#FFF8DC" />
          </svg>`;

      case 'valentines-day':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FF789B" stop-opacity="0.4" />
                <stop offset="100%" stop-color="#280614" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-heart" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FF7D9E" /><stop offset="0.5" stop-color="#E62253" /><stop offset="1" stop-color="#8A0E31" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <g class="anim-float">
              <path d="M170 304C170 304 66 234 66 156C66 116 98 86 136 86C155 86 166 96 170 108C174 96 185 86 204 86C242 86 274 116 274 156C274 234 170 304 170 304Z" fill="url(#${p}-heart)" stroke="#FFD1DF" stroke-width="2" />
              <path d="M108 134C108 118 122 106 138 108" stroke="rgba(255,255,255,0.55)" stroke-width="5" stroke-linecap="round" />
            </g>
            <!-- Mini Floating Hearts -->
            <path class="bulb bulb-a" d="M84 98C84 98 66 86 66 74C66 67 72 62 78 62C81 62 83 64 84 66C85 64 87 62 90 62C96 62 102 67 102 74C102 86 84 98 84 98Z" fill="currentColor" style="color:#FF9EBB" />
            <path class="bulb bulb-b" d="M258 94C258 94 242 83 242 72C242 66 247 61 253 61C256 61 257 63 258 65C259 63 260 61 263 61C269 61 274 66 274 72C274 83 258 94 258 94Z" fill="currentColor" style="color:#FF9EBB" />
            <path class="sparkle s1" d="M170 326L174 336L184 340L174 344L170 354L166 344L156 340L166 336Z" fill="#FFE0EC" />
          </svg>`;

      case 'mothers-day':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFB8D2" stop-opacity="0.4" />
                <stop offset="100%" stop-color="#221024" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Bouquet Wrap & Stems -->
            <path d="M126 226L170 342L214 226Z" fill="#F2C894" opacity="0.85" />
            <path d="M112 222Q170 250 228 222" stroke="#E86D9A" stroke-width="8" stroke-linecap="round" />
            <!-- Lush Blooming Flowers -->
            <circle cx="122" cy="176" r="36" fill="#FF8AB3" />
            <circle cx="218" cy="176" r="36" fill="#FFB3CE" />
            <circle cx="170" cy="134" r="42" fill="#FF669B" />
            <circle cx="170" cy="192" r="38" fill="#FFD6E4" />
            <circle cx="170" cy="134" r="14" fill="#FFF2B8" />
            <circle cx="122" cy="176" r="12" fill="#FFF2B8" />
            <circle cx="218" cy="176" r="12" fill="#FFF2B8" />
            <circle cx="170" cy="192" r="12" fill="#FF88AF" />
            <path class="sparkle s1" d="M84 114L87 123L96 126L87 129L84 138L81 129L72 126L81 123Z" fill="#FFE6EF" />
            <path class="sparkle s2" d="M256 114L259 123L268 126L259 129L256 138L253 129L244 126L253 123Z" fill="#FFE6EF" />
          </svg>`;

      case 'fathers-day':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#F2C45F" stop-opacity="0.34" />
                <stop offset="100%" stop-color="#0B182E" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF5D4" /><stop offset="0.5" stop-color="#E6B24E" /><stop offset="1" stop-color="#9A681C" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Guiding Compass / Summit Crest -->
            <circle cx="170" cy="186" r="96" fill="rgba(12,26,52,0.86)" stroke="url(#${p}-gold)" stroke-width="4" />
            <circle cx="170" cy="186" r="80" stroke="rgba(242,197,97,0.4)" stroke-width="1.5" stroke-dasharray="4 6" />
            <path d="M170 108L188 168L248 186L188 204L170 264L152 204L92 186L152 168Z" fill="url(#${p}-gold)" />
            <circle cx="170" cy="186" r="14" fill="#132B52" stroke="#FFF4CE" stroke-width="2.5" />
            <!-- Ribbon Banner -->
            <path d="M92 316H248L234 344H106L92 316Z" fill="url(#${p}-gold)" />
            <path class="sparkle s1" d="M170 64L173 72L181 75L173 78L170 86L167 78L159 75L167 72Z" fill="#FFF3C2" />
          </svg>`;

      case 'friendship-day':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFE07D" stop-opacity="0.4" />
                <stop offset="60%" stop-color="#2CD4C0" stop-opacity="0.18" />
                <stop offset="100%" stop-color="#0A212C" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Interlocking Sunburst Circles -->
            <circle cx="136" cy="186" r="56" stroke="#42E8D0" stroke-width="8" fill="rgba(66,232,208,0.1)" />
            <circle cx="204" cy="186" r="56" stroke="#FFD15C" stroke-width="8" fill="rgba(255,209,92,0.1)" />
            <path d="M170 272C170 272 130 244 130 218C130 205 140 196 152 196C161 196 167 201 170 206C173 201 179 196 188 196C200 196 210 205 210 218C210 244 170 272 170 272Z" fill="#FF7396" />
            <path class="sparkle s1" d="M170 78L175 91L188 96L175 101L170 114L165 101L152 96L165 91Z" fill="#FFE89C" />
            <circle class="bulb bulb-a" cx="88" cy="116" r="6" fill="currentColor" style="color:#FFD15C" />
            <circle class="bulb bulb-b" cx="252" cy="116" r="6" fill="currentColor" style="color:#42E8D0" />
          </svg>`;

      case 'congratulations':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFE699" stop-opacity="0.44" />
                <stop offset="100%" stop-color="#0B1328" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF7D6" /><stop offset="0.5" stop-color="#F2C45F" /><stop offset="1" stop-color="#B07A22" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Golden Celebration Trophy -->
            <path d="M116 120H224L212 204C208 232 132 232 128 204L116 120Z" fill="url(#${p}-gold)" />
            <path d="M116 138H86C86 174 102 188 124 188" stroke="url(#${p}-gold)" stroke-width="6" stroke-linecap="round" />
            <path d="M224 138H254C254 174 238 188 216 188" stroke="url(#${p}-gold)" stroke-width="6" stroke-linecap="round" />
            <rect x="160" y="224" width="20" height="58" fill="url(#${p}-gold)" />
            <path d="M124 282H216L226 312H114L124 282Z" fill="url(#${p}-gold)" />
            <path class="anim-star" d="M170 70L176 88L195 90L180 102L185 120L170 110L155 120L160 102L145 90L164 88Z" fill="#FFF7D6" />
            <circle class="bulb bulb-a" cx="84" cy="96" r="5" fill="currentColor" style="color:#69F0AE" />
            <circle class="bulb bulb-b" cx="256" cy="96" r="5" fill="currentColor" style="color:#FF7396" />
          </svg>`;

      case 'get-well-soon':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#A8F5E0" stop-opacity="0.38" />
                <stop offset="60%" stop-color="#FFE699" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#0A1E2E" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Warm Rising Sun & Healing Botanical Leaves -->
            <circle cx="170" cy="158" r="54" fill="#FFE699" opacity="0.88" />
            <path d="M96 270C122 224 148 224 170 270C192 224 218 224 244 270" stroke="#7AE8BA" stroke-width="5" stroke-linecap="round" />
            <ellipse cx="170" cy="296" rx="92" ry="16" fill="rgba(168,245,224,0.22)" />
            <path class="anim-float" d="M170 250C170 250 132 224 132 198C132 184 143 174 156 174C164 174 168 179 170 184C172 179 176 174 184 174C197 174 208 184 208 198C208 224 170 250 170 250Z" fill="#FF8FA8" stroke="#FFF4F6" stroke-width="2" />
            <path class="sparkle s1" d="M96 106L99 114L107 117L99 120L96 128L93 120L85 117L93 114Z" fill="#FFF3C2" />
            <path class="sparkle s2" d="M244 106L247 114L255 117L247 120L244 128L241 120L233 117L241 114Z" fill="#FFF3C2" />
          </svg>`;

      case 'thank-you':
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFE29E" stop-opacity="0.38" />
                <stop offset="100%" stop-color="#1E1428" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF5D4" /><stop offset="1" stop-color="#D4952A" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Wax-Sealed Gratitude Envelope -->
            <rect x="74" y="142" width="192" height="132" rx="14" fill="rgba(255,244,224,0.12)" stroke="url(#${p}-gold)" stroke-width="3" />
            <path d="M78 148L170 218L262 148" stroke="url(#${p}-gold)" stroke-width="2.8" stroke-linecap="round" />
            <circle cx="170" cy="214" r="24" fill="#D9455F" stroke="url(#${p}-gold)" stroke-width="2.5" />
            <path d="M170 225C170 225 156 215 156 207C156 202 160 199 164 199C167 199 169 201 170 203C171 201 173 199 176 199C180 199 184 202 184 207C184 215 170 225 170 225Z" fill="#FFF2F5" />
            <!-- Botanical Sprigs -->
            <path d="M110 112Q138 90 166 112M174 112Q202 90 230 112" stroke="#7AE8BA" stroke-width="3" stroke-linecap="round" />
            <path class="sparkle s1" d="M170 76L174 86L184 90L174 94L170 104L166 94L156 90L166 86Z" fill="#FFE694" />
          </svg>`;

      case 'veterans-day':
      default:
        return `
          <svg class="occasion-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="${p}-halo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stop-color="#FFE699" stop-opacity="0.34" />
                <stop offset="55%" stop-color="#2B5AA8" stop-opacity="0.2" />
                <stop offset="100%" stop-color="#071024" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#FFF7D6" /><stop offset="0.5" stop-color="#E5B24C" /><stop offset="1" stop-color="#9A681C" />
              </linearGradient>
            </defs>
            <circle cx="170" cy="190" r="150" fill="url(#${p}-halo)" />
            <!-- Golden Laurel Wreath -->
            <path d="M98 242C72 198 84 128 134 102" stroke="url(#${p}-gold)" stroke-width="5" stroke-linecap="round" />
            <path d="M242 242C268 198 256 128 206 102" stroke="url(#${p}-gold)" stroke-width="5" stroke-linecap="round" />
            <!-- Honor Star Emblem -->
            <circle cx="170" cy="176" r="64" fill="#10254D" stroke="url(#${p}-gold)" stroke-width="3.5" />
            <path d="M170 124L182 158L218 160L189 182L199 216L170 196L141 216L151 182L122 160L158 158Z" fill="url(#${p}-gold)" />
            <!-- Honor Ribbons -->
            <path d="M138 254L124 334L154 316L170 338" fill="#C93246" />
            <path d="M202 254L216 334L186 316L170 338" fill="#2A5EB8" />
            <path class="sparkle s1" d="M170 72L173 80L181 83L173 86L170 94L167 86L159 83L167 80Z" fill="#FFF3C2" />
          </svg>`;
    }
  }

  const OCCASIONS = [
    // ==================== 12 FESTIVALS ====================
    {
      id: 'christmas',
      name: 'Christmas',
      category: 'festival',
      badge: 'Winter Festival',
      eyebrow: "Season's Greetings",
      headline: 'Merry Christmas',
      tagline: 'Snowfall, glowing Christmas tree & golden fairy lights.',
      particleMode: 'snow',
      showGarland: true,
      garlandColors: ['#FFE38F', '#FF6B7A', '#7BF1B8', '#FFB84D', '#FFF5D1'],
      pattern: 'stars',
      palette: {
        bgStart: '#040814',
        bgMid: '#09152e',
        bgEnd: '#060e20',
        auroraA: 'rgba(46, 112, 204, 0.25)',
        auroraB: 'rgba(242, 197, 97, 0.18)',
        accent: '#f2c561',
        accentBright: '#fff1c2',
        accentDeep: '#b77b1f',
        cardTint: 'rgba(8, 18, 40, 0.94)',
      },
      presets: [
        'May your holidays sparkle with joy, warmth, and unforgettable moments with the people you love most.',
        'Wishing you a magical Christmas filled with cozy nights, bright laughter, and every happiness in the year ahead!',
        'Sending you snow-dusted wishes and heartfelt cheers for a truly wonderful Christmas!',
      ],
      keywords: 'christmas xmas winter snow santa tree holiday',
    },
    {
      id: 'new-year',
      name: "New Year's",
      category: 'festival',
      badge: 'Global Celebration',
      eyebrow: 'Cheers to a Bright Tomorrow',
      headline: 'Happy New Year',
      tagline: 'Midnight fireworks, champagne gold sparkles & countdown magic.',
      particleMode: 'fireworks',
      showGarland: true,
      garlandColors: ['#FFE38F', '#FFF6D6', '#F2C561', '#FF82A9', '#7BF1B8'],
      pattern: 'radial',
      palette: {
        bgStart: '#05060f',
        bgMid: '#10142a',
        bgEnd: '#070914',
        auroraA: 'rgba(242, 197, 97, 0.22)',
        auroraB: 'rgba(134, 92, 255, 0.16)',
        accent: '#f5cc6c',
        accentBright: '#fff8dc',
        accentDeep: '#b88224',
        cardTint: 'rgba(11, 14, 30, 0.94)',
      },
      presets: [
        'Wishing you 365 days of bright beginnings, bold adventures, and endless joy in the New Year!',
        'May the new year bring peace to your heart, warmth to your home, and success in every dream.',
        'Cheers to fresh chapters, unforgettable memories, and sparkling happiness all year long!',
      ],
      keywords: 'new year midnight fireworks countdown champagne 2027',
    },
    {
      id: 'diwali',
      name: 'Diwali',
      category: 'festival',
      badge: 'Festival of Lights',
      eyebrow: 'Shubh Deepavali',
      headline: 'Happy Diwali',
      tagline: 'Glowing diyas, golden rangoli mandala & radiant festive lights.',
      particleMode: 'diyas',
      showGarland: true,
      garlandColors: ['#FFD46B', '#FF8E3C', '#E06EFF', '#FFF2B2', '#FFB84D'],
      pattern: 'mandala',
      palette: {
        bgStart: '#120521',
        bgMid: '#240b3f',
        bgEnd: '#150626',
        auroraA: 'rgba(255, 142, 60, 0.24)',
        auroraB: 'rgba(196, 86, 255, 0.22)',
        accent: '#f8bd4f',
        accentBright: '#fff0bd',
        accentDeep: '#c26918',
        cardTint: 'rgba(27, 9, 46, 0.94)',
      },
      presets: [
        'May the glowing light of Diwali illuminate your home with peace, prosperity, and boundless happiness.',
        'Wishing you and your family a luminous Diwali filled with sweet moments, laughter, and golden blessings.',
        'May every diya you light bring new hope, good fortune, and radiant warmth to your life!',
      ],
      keywords: 'diwali deepavali lights diya rangoli india festival',
    },
    {
      id: 'eid-al-adha',
      name: 'Eid al-Adha',
      category: 'festival',
      badge: 'Blessed Celebration',
      eyebrow: 'Eid Mubarak',
      headline: 'Eid Mubarak',
      tagline: 'Crescent moon, glowing brass lanterns & geometric starlight.',
      particleMode: 'lanterns',
      showGarland: false,
      garlandColors: ['#F2C561', '#7BF1B8', '#FFF3C4'],
      pattern: 'lattice',
      palette: {
        bgStart: '#031516',
        bgMid: '#072a2c',
        bgEnd: '#041924',
        auroraA: 'rgba(28, 173, 128, 0.24)',
        auroraB: 'rgba(242, 197, 97, 0.18)',
        accent: '#efc05a',
        accentBright: '#fff4cc',
        accentDeep: '#107a5c',
        cardTint: 'rgba(6, 31, 35, 0.94)',
      },
      presets: [
        'Eid Mubarak! May this blessed Eid al-Adha bring abundant peace, grace, and joy to you and your loved ones.',
        'Wishing you a heart full of gratitude, a home filled with warmth, and endless blessings on Eid al-Adha.',
        'May the spirit of devotion and togetherness brighten your days now and always. Eid Mubarak!',
      ],
      keywords: 'eid al adha mubarak crescent lantern islamic festival',
    },
    {
      id: 'chinese-new-year',
      name: 'Chinese New Year',
      category: 'festival',
      badge: 'Lunar New Year',
      eyebrow: 'Gong Xi Fa Cai',
      headline: 'Happy Chinese New Year',
      tagline: 'Imperial silk lanterns, crimson gold & auspicious fortunes.',
      particleMode: 'lanterns',
      showGarland: true,
      garlandColors: ['#FF4D5E', '#FFD45E', '#FF8A3D', '#FFF0B8'],
      pattern: 'lattice',
      palette: {
        bgStart: '#1a0407',
        bgMid: '#36090f',
        bgEnd: '#1c0508',
        auroraA: 'rgba(235, 45, 58, 0.26)',
        auroraB: 'rgba(246, 194, 68, 0.2)',
        accent: '#f6c244',
        accentBright: '#fff3c2',
        accentDeep: '#c41e2e',
        cardTint: 'rgba(42, 8, 13, 0.94)',
      },
      presets: [
        'Wishing you good fortune, vibrant health, and flourishing prosperity in the Lunar New Year!',
        'May the Year ahead bring golden opportunities, joyful reunions, and happiness to your whole family.',
        'Gong Xi Fa Cai! Sending heartfelt wishes for harmony, luck, and radiant new beginnings.',
      ],
      keywords: 'chinese lunar new year lantern spring festival red gold',
    },
    {
      id: 'easter',
      name: 'Easter',
      category: 'festival',
      badge: 'Spring Renewal',
      eyebrow: 'Joy & Renewal',
      headline: 'Happy Easter',
      tagline: 'Hand-painted spring eggs, pastel blooms & drifting petals.',
      particleMode: 'petals',
      showGarland: false,
      garlandColors: ['#FFD4E5', '#C8F7E3', '#FFF3B8'],
      pattern: 'floral',
      palette: {
        bgStart: '#121028',
        bgMid: '#211c47',
        bgEnd: '#15243b',
        auroraA: 'rgba(182, 138, 255, 0.24)',
        auroraB: 'rgba(116, 232, 186, 0.18)',
        accent: '#f4c76c',
        accentBright: '#fff4d8',
        accentDeep: '#b97ed9',
        cardTint: 'rgba(26, 23, 56, 0.93)',
      },
      presets: [
        'Wishing you a joyful Easter overflowing with spring sunshine, renewal, and sweet family moments.',
        'May this Easter fill your heart with peace, hope, and bright blessings for the season ahead!',
        'Sending warm Easter hugs and cheerful spring wishes straight to your doorstep.',
      ],
      keywords: 'easter spring eggs pastel flowers renewal',
    },
    {
      id: 'hanukkah',
      name: 'Hanukkah',
      category: 'festival',
      badge: 'Festival of Lights',
      eyebrow: 'Chag Urim Sameach',
      headline: 'Happy Hanukkah',
      tagline: 'Radiant golden menorah, sapphire night & shimmering starlight.',
      particleMode: 'stars',
      showGarland: false,
      garlandColors: ['#FFE79E', '#7AB8FF', '#FFFFFF'],
      pattern: 'stars',
      palette: {
        bgStart: '#040c21',
        bgMid: '#0b1e4a',
        bgEnd: '#061230',
        auroraA: 'rgba(66, 135, 245, 0.26)',
        auroraB: 'rgba(242, 197, 97, 0.18)',
        accent: '#f2c561',
        accentBright: '#fff6d8',
        accentDeep: '#356ac3',
        cardTint: 'rgba(9, 24, 58, 0.94)',
      },
      presets: [
        'Wishing you eight bright nights of joy, warmth, and cherished family traditions. Happy Hanukkah!',
        'May the glowing lights of the menorah bring peace, hope, and happiness into your home.',
        'Chag Urim Sameach! Sending love, light, and sweet celebrations across all eight nights.',
      ],
      keywords: 'hanukkah chanukah menorah jewish lights blue gold',
    },
    {
      id: 'halloween',
      name: 'Halloween',
      category: 'festival',
      badge: 'Spooky Night',
      eyebrow: 'Boo-tiful Wishes',
      headline: 'Happy Halloween',
      tagline: 'Glowing jack-o\'-lantern, gliding bats & twilight mist.',
      particleMode: 'bats',
      showGarland: false,
      garlandColors: ['#FF9A2E', '#A55CFF', '#FFE48F'],
      pattern: 'radial',
      palette: {
        bgStart: '#0c0517',
        bgMid: '#1d0c33',
        bgEnd: '#140814',
        auroraA: 'rgba(255, 126, 36, 0.24)',
        auroraB: 'rgba(155, 77, 255, 0.24)',
        accent: '#ff9a36',
        accentBright: '#ffe5a3',
        accentDeep: '#9e3b14',
        cardTint: 'rgba(22, 10, 38, 0.94)',
      },
      presets: [
        'Wishing you a delightfully spooky Halloween filled with glowing pumpkins, sweet treats, and thrilling fun!',
        'Hope your Halloween night is packed with magic, laughter, and just the right touch of fright!',
        'Have a fang-tastic Halloween! Eat lots of treats and stay spooky.',
      ],
      keywords: 'halloween pumpkin spooky bats october trick treat',
    },
    {
      id: 'thanksgiving',
      name: 'Thanksgiving',
      category: 'festival',
      badge: 'Autumn Gratitude',
      eyebrow: 'With Grateful Hearts',
      headline: 'Happy Thanksgiving',
      tagline: 'Golden harvest, drifting autumn leaves & warm hearth glow.',
      particleMode: 'leaves',
      showGarland: false,
      garlandColors: ['#FFAE42', '#D94E28', '#FFE49E'],
      pattern: 'floral',
      palette: {
        bgStart: '#170a04',
        bgMid: '#2e1508',
        bgEnd: '#190c05',
        auroraA: 'rgba(232, 126, 40, 0.24)',
        auroraB: 'rgba(217, 78, 40, 0.18)',
        accent: '#f0ac48',
        accentBright: '#ffebc2',
        accentDeep: '#a64b19',
        cardTint: 'rgba(38, 17, 7, 0.94)',
      },
      presets: [
        'Wishing you a Thanksgiving filled with grateful hearts, delicious feasts, and cherished time together.',
        'Thankful today and always for your kindness, warmth, and friendship. Happy Thanksgiving!',
        'May your table be full, your heart be light, and your home glow with autumn blessings.',
      ],
      keywords: 'thanksgiving autumn harvest gratitude leaves pumpkin',
    },
    {
      id: 'st-patricks-day',
      name: "St. Patrick's Day",
      category: 'festival',
      badge: 'Irish Heritage',
      eyebrow: 'Luck & Laughter',
      headline: "Happy St. Patrick's Day",
      tagline: 'Emerald shamrocks, rainbow glow & lucky gold dust.',
      particleMode: 'shamrocks',
      showGarland: false,
      garlandColors: ['#5BF09B', '#FFD45E', '#FFF6D4'],
      pattern: 'lattice',
      palette: {
        bgStart: '#03170d',
        bgMid: '#07301b',
        bgEnd: '#041a10',
        auroraA: 'rgba(44, 212, 118, 0.24)',
        auroraB: 'rgba(242, 197, 97, 0.18)',
        accent: '#5ce89a',
        accentBright: '#e8fff2',
        accentDeep: '#128047',
        cardTint: 'rgba(6, 36, 21, 0.94)',
      },
      presets: [
        "May good luck, bright smiles, and golden moments follow you everywhere today. Happy St. Patrick's Day!",
        'Sending a four-leaf clover of cheer and warm Irish blessings your way!',
        'Wishing you laughter, good company, and a pot of gold at the end of every rainbow.',
      ],
      keywords: 'st patrick day irish shamrock clover emerald lucky',
    },
    {
      id: 'passover',
      name: 'Passover',
      category: 'festival',
      badge: 'Spring Heritage',
      eyebrow: 'Chag Pesach Sameach',
      headline: 'Happy Passover',
      tagline: 'Ceremonial Seder motif, starry twilight & warm ivory gold.',
      particleMode: 'stars',
      showGarland: false,
      garlandColors: ['#F2C561', '#FFF3C4', '#C48CFF'],
      pattern: 'stars',
      palette: {
        bgStart: '#0d0c24',
        bgMid: '#1a1842',
        bgEnd: '#120c26',
        auroraA: 'rgba(154, 112, 232, 0.2)',
        auroraB: 'rgba(242, 197, 97, 0.2)',
        accent: '#f2c561',
        accentBright: '#fff4d4',
        accentDeep: '#8c2d4a',
        cardTint: 'rgba(22, 19, 52, 0.94)',
      },
      presets: [
        'Chag Pesach Sameach! Wishing you a meaningful Passover filled with freedom, peace, and joyful family gatherings.',
        'May your Seder table shine with warmth, cherished stories, and sweet spring blessings.',
        'Sending heartfelt Passover wishes for renewal, harmony, and togetherness.',
      ],
      keywords: 'passover pesach seder jewish spring freedom',
    },
    {
      id: 'independence-day',
      name: 'Independence Day',
      category: 'festival',
      badge: 'National Pride',
      eyebrow: 'Freedom & Celebration',
      headline: 'Happy Independence Day',
      tagline: 'Spectacular fireworks, liberty starlight & festive ribbons.',
      particleMode: 'fireworks',
      showGarland: true,
      garlandColors: ['#FF5A6E', '#FFFFFF', '#5EA2FF', '#FFE282'],
      pattern: 'radial',
      palette: {
        bgStart: '#050b1c',
        bgMid: '#0c1c42',
        bgEnd: '#160b1d',
        auroraA: 'rgba(56, 122, 232, 0.26)',
        auroraB: 'rgba(232, 67, 88, 0.2)',
        accent: '#f2c561',
        accentBright: '#ffffff',
        accentDeep: '#2e65c9',
        cardTint: 'rgba(10, 22, 52, 0.94)',
      },
      presets: [
        'Wishing you a proud and joyful Independence Day filled with dazzling fireworks, unity, and freedom!',
        'Celebrate the spirit of liberty, gratitude, and bright horizons today and always.',
        'Happy Independence Day! May peace, pride, and prosperity shine bright over every home.',
      ],
      keywords: 'independence day fourth july fireworks patriotic freedom',
    },

    // ==================== 11 PERSONAL CELEBRATIONS ====================
    {
      id: 'birthday',
      name: 'Birthday',
      category: 'celebration',
      badge: 'Special Milestone',
      eyebrow: 'Make a Wish',
      headline: 'Happy Birthday',
      tagline: 'Floating balloons, glowing cake candles & vibrant confetti.',
      particleMode: 'confetti',
      showGarland: true,
      garlandColors: ['#FF75A0', '#FFD15C', '#5CE0B8', '#69B3FF', '#FFF3C2'],
      pattern: 'confetti',
      palette: {
        bgStart: '#0b0e28',
        bgMid: '#181e4f',
        bgEnd: '#1c1036',
        auroraA: 'rgba(255, 102, 163, 0.24)',
        auroraB: 'rgba(92, 224, 184, 0.2)',
        accent: '#ffd15c',
        accentBright: '#fff4d1',
        accentDeep: '#e04f87',
        cardTint: 'rgba(20, 24, 62, 0.94)',
      },
      presets: [
        'Happy Birthday! Wishing you a year overflowing with big dreams, bright laughter, and unforgettable adventures!',
        'May your special day sparkle with joy, sweet surprises, and all the love you deserve.',
        'Cheers to another amazing trip around the sun! Have the happiest birthday ever!',
      ],
      keywords: 'birthday cake candles balloons party wish milestone',
    },
    {
      id: 'anniversary',
      name: 'Anniversary',
      category: 'celebration',
      badge: 'Love & Devotion',
      eyebrow: 'Celebrating Together',
      headline: 'Happy Anniversary',
      tagline: 'Golden rings, romantic floral heart & warm candlelight.',
      particleMode: 'hearts',
      showGarland: false,
      garlandColors: ['#FF9DB8', '#F5C663', '#FFF4D4'],
      pattern: 'floral',
      palette: {
        bgStart: '#1a0712',
        bgMid: '#310d22',
        bgEnd: '#190814',
        auroraA: 'rgba(242, 197, 97, 0.2)',
        auroraB: 'rgba(235, 92, 145, 0.22)',
        accent: '#f5c663',
        accentBright: '#ffebf2',
        accentDeep: '#b83260',
        cardTint: 'rgba(38, 10, 26, 0.94)',
      },
      presets: [
        'Happy Anniversary! Wishing you many more years of deep love, gentle laughter, and beautiful memories together.',
        'Celebrating the wonderful journey you share—may your bond grow even richer with every passing year.',
        'Here is to timeless love, endless adventures, and a lifetime of happiness side by side.',
      ],
      keywords: 'anniversary couple love rings marriage milestone',
    },
    {
      id: 'wedding',
      name: 'Wedding',
      category: 'celebration',
      badge: 'Forever Begins',
      eyebrow: 'Two Hearts, One Journey',
      headline: 'Happy Wedding Day',
      tagline: 'Botanical floral arch, golden rings & champagne shimmer.',
      particleMode: 'petals',
      showGarland: false,
      garlandColors: ['#FFF7DC', '#ECC268', '#FFD6E0'],
      pattern: 'floral',
      palette: {
        bgStart: '#14111c',
        bgMid: '#241f33',
        bgEnd: '#191422',
        auroraA: 'rgba(236, 194, 104, 0.2)',
        auroraB: 'rgba(255, 214, 224, 0.16)',
        accent: '#ecc268',
        accentBright: '#fffaf0',
        accentDeep: '#a6823b',
        cardTint: 'rgba(28, 24, 39, 0.94)',
      },
      presets: [
        'Congratulations on your wedding! Wishing you a lifetime of love, grace, and sunlit mornings together.',
        'May today be the joyful beginning of a beautiful forever filled with laughter and devotion.',
        'Sending our warmest blessings as you say "I do" and start your next great chapter!',
      ],
      keywords: 'wedding marriage bride groom rings floral champagne',
    },
    {
      id: 'valentines-day',
      name: "Valentine's Day",
      category: 'celebration',
      badge: 'Romance',
      eyebrow: 'With All My Heart',
      headline: "Happy Valentine's Day",
      tagline: 'Luminous crimson heart, rose glow & drifting sparkles.',
      particleMode: 'hearts',
      showGarland: false,
      garlandColors: ['#FF6B93', '#FFB8CD', '#FFE4EC'],
      pattern: 'floral',
      palette: {
        bgStart: '#1c040e',
        bgMid: '#38091b',
        bgEnd: '#1e0512',
        auroraA: 'rgba(235, 42, 92, 0.28)',
        auroraB: 'rgba(255, 148, 184, 0.2)',
        accent: '#ff85a8',
        accentBright: '#ffe8ef',
        accentDeep: '#b81444',
        cardTint: 'rgba(42, 8, 22, 0.94)',
      },
      presets: [
        "Happy Valentine's Day! Every day feels brighter and warmer simply because you are in my life.",
        'Sending you all my love today and always—thank you for being my favorite adventure.',
        'You make ordinary moments feel magical. Wishing you the sweetest Valentine’s Day!',
      ],
      keywords: 'valentine love heart romance rose february',
    },
    {
      id: 'mothers-day',
      name: "Mother's Day",
      category: 'celebration',
      badge: 'Heartfelt Tribute',
      eyebrow: 'With Endless Gratitude',
      headline: "Happy Mother's Day",
      tagline: 'Blooming rose bouquet, soft blush aura & warm love.',
      particleMode: 'hearts',
      showGarland: false,
      garlandColors: ['#FF96B8', '#FFF2B8', '#FFD6E4'],
      pattern: 'floral',
      palette: {
        bgStart: '#180b1c',
        bgMid: '#2e1636',
        bgEnd: '#1c0e22',
        auroraA: 'rgba(255, 138, 179, 0.24)',
        auroraB: 'rgba(242, 197, 97, 0.16)',
        accent: '#ff9ec0',
        accentBright: '#fff0f6',
        accentDeep: '#b84b77',
        cardTint: 'rgba(36, 17, 42, 0.94)',
      },
      presets: [
        "Happy Mother's Day! Thank you for your endless patience, warm wisdom, and unconditional love every single day.",
        'To the heart of our family—wishing you a relaxing, joyful day overflowing with appreciation!',
        'No words can capture how grateful we are for everything you do. Have a wonderful Mother’s Day!',
      ],
      keywords: 'mother mom mum bouquet flowers gratitude love',
    },
    {
      id: 'fathers-day',
      name: "Father's Day",
      category: 'celebration',
      badge: 'Honor & Appreciation',
      eyebrow: 'To Our Guiding Star',
      headline: "Happy Father's Day",
      tagline: 'Refined compass crest, twilight navy & brushed gold.',
      particleMode: 'stars',
      showGarland: false,
      garlandColors: ['#F2C561', '#A6C8FF', '#FFF4CE'],
      pattern: 'lattice',
      palette: {
        bgStart: '#060d1c',
        bgMid: '#0e1d3b',
        bgEnd: '#081226',
        auroraA: 'rgba(72, 128, 214, 0.24)',
        auroraB: 'rgba(230, 178, 78, 0.18)',
        accent: '#e6b24e',
        accentBright: '#fff3d4',
        accentDeep: '#8c6118',
        cardTint: 'rgba(11, 23, 48, 0.94)',
      },
      presets: [
        "Happy Father's Day! Thank you for always being our steady compass, biggest supporter, and everyday hero.",
        'Wishing you a well-deserved day of relaxation, good laughs, and favorite memories, Dad!',
        'Grateful for your strength, humor, and guidance today and always. Happy Father’s Day!',
      ],
      keywords: 'father dad papa hero compass navy gold',
    },
    {
      id: 'friendship-day',
      name: 'Friendship Day',
      category: 'celebration',
      badge: 'True Bond',
      eyebrow: 'Forever Grateful for You',
      headline: 'Happy Friendship Day',
      tagline: 'Interlocking sunburst rings, warm teal & cheerful glow.',
      particleMode: 'confetti',
      showGarland: false,
      garlandColors: ['#42E8D0', '#FFD15C', '#FF7396'],
      pattern: 'confetti',
      palette: {
        bgStart: '#05151c',
        bgMid: '#0b2a38',
        bgEnd: '#081b26',
        auroraA: 'rgba(66, 232, 208, 0.22)',
        auroraB: 'rgba(255, 209, 92, 0.18)',
        accent: '#ffd15c',
        accentBright: '#e8fffb',
        accentDeep: '#189e8c',
        cardTint: 'rgba(9, 34, 46, 0.94)',
      },
      presets: [
        'Happy Friendship Day! Life is infinitely brighter, funnier, and better with a friend like you by my side.',
        'Thank you for every late-night talk, shared laugh, and unforgettable memory. Cheers to our friendship!',
        'True friends are life’s greatest treasure—grateful for you today and every day!',
      ],
      keywords: 'friendship best friend bff bond teal gold',
    },
    {
      id: 'congratulations',
      name: 'Congratulations',
      category: 'celebration',
      badge: 'Achievement',
      eyebrow: 'Well Deserved Success',
      headline: 'Congratulations!',
      tagline: 'Golden trophy emblem, emerald accents & celebratory confetti.',
      particleMode: 'confetti',
      showGarland: true,
      garlandColors: ['#FFE282', '#69F0AE', '#FF7396', '#FFF7D6'],
      pattern: 'radial',
      palette: {
        bgStart: '#060c1d',
        bgMid: '#0f1d3d',
        bgEnd: '#071624',
        auroraA: 'rgba(242, 197, 97, 0.24)',
        auroraB: 'rgba(92, 224, 168, 0.18)',
        accent: '#f2c561',
        accentBright: '#fff7d6',
        accentDeep: '#1e8a5c',
        cardTint: 'rgba(11, 24, 49, 0.94)',
      },
      presets: [
        'Congratulations on this incredible milestone! Your dedication and hard work truly paid off.',
        'So thrilled to celebrate your success—wishing you even greater heights ahead!',
        'Bravo! Take a moment to soak in this wonderful achievement. You earned it!',
      ],
      keywords: 'congratulations success achievement graduation promotion trophy',
    },
    {
      id: 'get-well-soon',
      name: 'Get Well Soon',
      category: 'celebration',
      badge: 'Warm Care',
      eyebrow: 'Sending Healing Light',
      headline: 'Get Well Soon',
      tagline: 'Serene sunrise, gentle botanicals & soothing light orbs.',
      particleMode: 'sunbeams',
      showGarland: false,
      garlandColors: ['#A8F5E0', '#FFE699', '#FF9EB5'],
      pattern: 'floral',
      palette: {
        bgStart: '#06151c',
        bgMid: '#0e2c38',
        bgEnd: '#091f28',
        auroraA: 'rgba(122, 232, 186, 0.22)',
        auroraB: 'rgba(255, 230, 153, 0.16)',
        accent: '#7ae8ba',
        accentBright: '#ebfff6',
        accentDeep: '#299672',
        cardTint: 'rgba(11, 34, 44, 0.93)',
      },
      presets: [
        'Sending you gentle thoughts, warm sunshine, and wishes for a smooth and speedy recovery.',
        'Take all the rest you need—we are thinking of you and wishing you brighter, healthier days right ahead!',
        'Hope you feel much better very soon. Sending healing hugs and warm care your way.',
      ],
      keywords: 'get well soon recovery healing care health',
    },
    {
      id: 'thank-you',
      name: 'Thank You',
      category: 'celebration',
      badge: 'Gratitude',
      eyebrow: 'From the Bottom of My Heart',
      headline: 'Thank You',
      tagline: 'Wax-sealed gratitude letter, botanical sprigs & golden warmth.',
      particleMode: 'sunbeams',
      showGarland: false,
      garlandColors: ['#FFE29E', '#FF8FA8', '#7AE8BA'],
      pattern: 'floral',
      palette: {
        bgStart: '#140c1c',
        bgMid: '#261736',
        bgEnd: '#191024',
        auroraA: 'rgba(242, 197, 97, 0.22)',
        auroraB: 'rgba(217, 69, 95, 0.16)',
        accent: '#f2c561',
        accentBright: '#fff3d6',
        accentDeep: '#b83c54',
        cardTint: 'rgba(30, 19, 44, 0.94)',
      },
      presets: [
        'Thank you so much for your generosity and kindness—it truly meant the world to me!',
        'Your thoughtfulness brightened my whole week. So grateful to have you in my corner!',
        'Just a heartfelt note to say thank you for going above and beyond. Deeply appreciated!',
      ],
      keywords: 'thank you thanks gratitude appreciation kindness',
    },
    {
      id: 'veterans-day',
      name: 'Veterans Day',
      category: 'celebration',
      badge: 'Honor & Respect',
      eyebrow: 'With Deepest Gratitude',
      headline: 'Thank You, Veterans',
      tagline: 'Golden laurel wreath, honor star & dignified tribute.',
      particleMode: 'stars',
      showGarland: false,
      garlandColors: ['#F2C561', '#FFFFFF', '#E65366'],
      pattern: 'stars',
      palette: {
        bgStart: '#050a18',
        bgMid: '#0d1b38',
        bgEnd: '#091024',
        auroraA: 'rgba(42, 94, 184, 0.24)',
        auroraB: 'rgba(229, 178, 76, 0.18)',
        accent: '#e5b24c',
        accentBright: '#fff4d4',
        accentDeep: '#9e2838',
        cardTint: 'rgba(10, 21, 46, 0.95)',
      },
      presets: [
        'With profound gratitude for your courage, sacrifice, and dedicated service. Honoring you today and always.',
        'Thank you for protecting our freedom with bravery and honor. Wishing you peace and pride on Veterans Day.',
        'Saluting your selfless service and unwavering strength. Thank you, Veterans!',
      ],
      keywords: 'veterans day military honor service gratitude tribute',
    },
  ];

  const OCCASION_MAP = new Map(OCCASIONS.map((item) => [item.id, item]));

  CardPlatform.occasions = {
    list: OCCASIONS,
    getById(id) {
      return OCCASION_MAP.get(id) || OCCASION_MAP.get('christmas');
    },
    has(id) {
      return OCCASION_MAP.has(id);
    },
    getIllustration(id, prefix = 'art') {
      const safePrefix = String(prefix).replace(/[^a-zA-Z0-9_-]/g, '');
      const validId = OCCASION_MAP.has(id) ? id : 'christmas';
      return buildArtwork(validId, `${safePrefix}-${validId}`);
    },
  };
})(window);
