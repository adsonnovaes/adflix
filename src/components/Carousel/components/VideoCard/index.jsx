import React from 'react';
import { VideoCardContainer } from './styles';
import { getYouTubeId, safeHttpUrl } from '../../../../utils/url';

function VideoCard({ videoTitle, videoURL, categoryColor }) {
  const youTubeID = getYouTubeId(videoURL);
  const image = youTubeID ? `https://img.youtube.com/vi/${youTubeID}/hqdefault.jpg` : '';
  return (
    <VideoCardContainer
      url={image}
      href={safeHttpUrl(videoURL)}
      target="_blank"
      rel="noopener noreferrer"
      style={{ borderColor: categoryColor || 'red' }}
      title={videoTitle}
    />
  );
}

export default VideoCard;
