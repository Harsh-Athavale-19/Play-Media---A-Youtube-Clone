import { Link } from "react-router-dom";
import { Box, CardContent, CardMedia, Typography } from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import { demoProfilePicture } from "./../utils/constants";

const ChannelCard = ({ channelDetail, marginTop }) => {
  // search results: id.channelId  |  channels endpoint: id is a plain string
  const channelId = channelDetail?.id?.channelId || channelDetail?.id;

  return (
    <Box
      sx={{
        boxShadow: "none",
        borderRadius: "20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        maxWidth: { xs: 356, md: 320 },
        height: "326px",
        margin: "auto",
        marginTop,
      }}
    >
      <Link to={channelId ? `/channel/${channelId}` : "/"}>
        <CardContent
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            textAlign: "center",
            color: "#fff",
          }}
        >
          <CardMedia
            component="img"
            image={
              channelDetail?.snippet?.thumbnails?.high?.url ||
              channelDetail?.snippet?.thumbnails?.medium?.url ||
              channelDetail?.snippet?.thumbnails?.default?.url ||
              demoProfilePicture
            }
            alt={channelDetail?.snippet?.title || "Channel"}
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = demoProfilePicture;
            }}
            sx={{
              borderRadius: "50%",
              height: "180px",
              width: "180px",
              mb: 2,
              border: "1px solid #e3e3e3",
            }}
          />
          <Typography variant="h6">
            {channelDetail?.snippet?.title}{" "}
            <CheckCircle sx={{ fontSize: 12, color: "gray", ml: "5px" }} />
          </Typography>

          {/* Only if subscriberCount statistics is available than load  */}
          {channelDetail?.statistics?.subscriberCount && (
            <Typography>
              {parseInt(channelDetail.statistics.subscriberCount).toLocaleString()}
              {` Subscribers`}
            </Typography>
          )}
        </CardContent>
      </Link>
    </Box>
  );
};

export default ChannelCard;
