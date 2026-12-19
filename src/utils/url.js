// Aceita apenas URLs http(s). Bloqueia esquemas como "javascript:" e "data:",
// que permitiriam XSS ao serem usados em atributos href.
export function safeHttpUrl(value) {
  if (typeof value !== 'string') return undefined;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

// Extrai o ID de um vídeo do YouTube e valida seu formato (11 caracteres
// [A-Za-z0-9_-]). Retorna '' se a URL não for de um vídeo válido, evitando
// que texto arbitrário seja interpolado em URLs de imagem/iframe ou no CSS.
export function getYouTubeId(youtubeURL) {
  if (typeof youtubeURL !== 'string') return '';
  const id = youtubeURL.replace(
    /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/,
    '$7',
  );
  return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : '';
}
