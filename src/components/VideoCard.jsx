import { Link } from "react-router-dom";
import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import {
  demoVideoUrl,
  demoVideoTitle,
  demoChannelUrl,
  demoChannelTitle,
  demoThumbnailUrl,
} from "./../utils/constants";
import { decodeHtml, truncate } from "../utils/fetchFromAPI";

const VideoCard = ({ video: { id, snippet } }) => {
  const videoId = id?.videoId;
  const title = truncate(decodeHtml(snippet?.title || demoVideoTitle));

  return (
    <Card
      sx={{
        width: { xs: "100%", sm: "358px", md: "320px" },
        boxShadow: "none",
        borderRadius: 0,
      }}
    >
      {/* Card Image  */}
      <Link to={videoId ? `/video/${videoId}` : demoVideoUrl}>
        <CardMedia
          component="img"
          image={
            snippet?.thumbnails?.high?.url ||
            snippet?.thumbnails?.medium?.url ||
            snippet?.thumbnails?.default?.url ||
            demoThumbnailUrl
          }
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.onerror = null; // avoid loop
            e.currentTarget.src = demoThumbnailUrl;
          }}
          sx={{ width: { xs: "100%", sm: "358px", md: "320px" }, height: 180 }}
        />
      </Link>
      {/* Card Contents */}
      <CardContent sx={{ backgroundColor: "#1e1e1e", height: "106px" }}>
        {/* Video Title in card content */}
        <Link to={videoId ? `/video/${videoId}` : demoVideoUrl}>
          <Typography variant="subtitle1" fontWeight="bold" color="#FFF">
            {title}
          </Typography>
        </Link>
        {/* Channel Name in card content */}
        <Link
          to={
            snippet?.channelId ? `/channel/${snippet.channelId}` : demoChannelUrl
          }
        >
          <Typography variant="subtitle2" fontWeight="bold" color="gray">
            {snippet?.channelTitle || demoChannelTitle}
            <CheckCircle sx={{ fontSize: 12, color: "gray", ml: "5px" }} />
          </Typography>
        </Link>
      </CardContent>
    </Card>
  );
};

export default VideoCard;
