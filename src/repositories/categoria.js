import config from '../config';

const URL_CATEGORIES = `${config.URL_BACK}/categoria`;

async function parseResponse(answerServer) {
  if (!answerServer.ok) {
    throw new Error('Não foi possível o acesso');
  }
  return answerServer.json();
}

function getAll() {
  return fetch(URL_CATEGORIES).then(parseResponse);
}

function getAllVideos() {
  return fetch(`${URL_CATEGORIES}/?_embed=videos`).then(parseResponse);
}

export default {
  getAllVideos,
  getAll,
};
