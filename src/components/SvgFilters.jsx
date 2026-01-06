export default function SvgFilters() {
  return (
    <svg style={{ position: "absolute", width: 0, height: 0 }}>
      <defs>
        {/* --- BLOOD --- */}
        <filter id="dexterBlood">
          {/* Turbulência suave para distorção orgânica */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.45"
            numOctaves="2"
            seed="7"
            result="turbulence"
          />

          {/* Distorce o texto com o ruído */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="turbulence"
            scale="6"
            xChannelSelector="R"
            yChannelSelector="G"
            result="distorted"
          />

          {/* Borda borrada para parecer molhada */}
          <feGaussianBlur in="distorted" stdDeviation="1.4" result="blurred" />

          {/* Matriz de cor puxando pro vermelho vivo com contraste */}
          <feColorMatrix
            in="blurred"
            type="matrix"
            values="
              1.2 0   0   0   0
              0   0.1 0   0   0
              0   0   0.1 0   0
              0   0   0   1   0
            "
            result="bloody"
          />

          {/* Sombra profunda para dar volume */}
          <feDropShadow
            dx="1.5"
            dy="1.5"
            stdDeviation="2"
            flood-color="#3a0000"
            flood-opacity="0.8"
          />

          {/* Mistura final: sangue + distorção + sombra */}
          <feBlend in="bloody" in2="distorted" mode="multiply" />
        </filter>

        {/* --- WATER --- */}
        <filter id="wetFilter">
          {/* Turbulência para simular ondas */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves="3"
            seed="2"
            result="turbulence"
          />
          {/* Distorção líquida */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="turbulence"
            scale="6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* --- GLITCH --- */}
        <filter id="glitchFilter">
          {/* Ruído para deslocamento */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="1"
            seed="5"
            result="glitchNoise"
          />
          {/* Distorção rápida */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="glitchNoise"
            scale="4"
            xChannelSelector="R"
            yChannelSelector="B"
          />
          {/* Separação de canais para efeito RGB deslocado */}
          <feColorMatrix
            type="matrix"
            values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              0 0 0 1 0
            "
          />
        </filter>
      </defs>
    </svg>
  );
}
