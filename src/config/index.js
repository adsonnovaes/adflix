// URL da API (json-server). Defina VITE_API_URL no ambiente de build
// (ver .env.example). O domínio antigo adflix.herokuapp.com não existe mais e
// poderia ser registrado por terceiros, por isso não é mais usado como padrão.
const URL_BACK = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/+$/, '');

export default {
    URL_BACK,
}