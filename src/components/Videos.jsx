import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import { VideoCard, ChannelCard, Loader } from "./";
import { getErrorMessage } from "../utils/fetchFromAPI";

const Message = ({ text }) => (
  <Typography sx={{ color: "gray", p: 2 }}>{text}</Typography>
);

const Videos = ({ videos, direction, loading, error }) => {
  if (loading) return <Loader />;
  if (error) return <Message text={getErrorMessage(error)} />;
  if (!videos?.length) return <Message text="No results found." />;

  return (
    <Stack
      direction={direction || "row"}
      flexWrap="wrap"
      justifyContent="start"
      gap={2}
    >
      {videos.map((item, idx) => (
        <Box
          key={item.id?.videoId || item.id?.channelId || idx}
          sx={{ width: { xs: "100%", sm: "auto" } }}
        >
          {item.id?.videoId && <VideoCard video={item} />}
          {item.id?.channelId && <ChannelCard channelDetail={item} />}
        </Box>
      ))}
    </Stack>
  );
};

export default Videos;
