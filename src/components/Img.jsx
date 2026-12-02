import { FALLBACK_IMAGE } from "../utils.js";

// Imagem que troca por uma foto de reserva se o link quebrar (evita "ícone de imagem quebrada").
export default function Img({ src, alt, ...rest }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={(e) => {
        if (e.currentTarget.src !== FALLBACK_IMAGE) e.currentTarget.src = FALLBACK_IMAGE;
      }}
      {...rest}
    />
  );
}
