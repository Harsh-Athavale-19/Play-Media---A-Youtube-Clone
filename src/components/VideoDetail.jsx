import React from "react";
import ReactPlayer from "react-player/youtube";
import { Link, useParams } from "react-router-dom";
import { Typography, Box, Stack } from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import { Loader, Videos } from "./";
import { useFetch } from "../hooks/useFetch";
import { getErrorMessage, decodeHtml } from "../utils/fetchFromAPI";

const VideoDetail = () => {
  const { id } = useParams();
  const { data, loading, error } = useFetch("videos", {
    part: "snippet,statistics",
    id,
  });
  // Related videos load separately: if they fail, the main video still plays.
  const related = useFetch("search", {
    part: "snippet",
    relatedToVideoId: id,
    type: "video",
  });

  const videoDetail = data?.items?.[0];

  if (loading) return <Loader />;

  if (error || !videoDetail?.snippet)
    return (
      <Box minHeight="95vh" p={4}>
        <Typography color="#fff" variant="h6">
          {error ? getErrorMessage(error) : "Video not found."}
        </Typography>
      </Box>
    );

  const { title, channelId, channelTitle } = videoDetail.snippet;
  const { viewCount, likeCount } = videoDetail.statistics || {};

  return (
    <Box minHeight="95vh">
      <Stack direction={{ xs: "column", md: "row" }}>
        <Box flex={1}>
          <Box sx={{ width: "100%", position: "sticky", top: "86px" }}>
            <ReactPlayer
              url={`https://www.youtube.com/watch?v=${id}`}
              className="react-player"
              controls
            />
            <Typography color="#fff" variant="h5" fontWeight="bold" p={2}>
              {decodeHtml(title)}
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              gap={1}
              sx={{ color: "#fff" }}
              py={1}
              px={2}
            >
              <Link to={`/channel/${channelId}`}>
                <Typography
                  sx={{ typography: { sm: "subtitle1", md: "h6" } }}
                  color="#fff"
                >
                  {channelTitle}
                  <CheckCircle
                    sx={{ fontSize: "12px", color: "gray", ml: "5px" }}
                  />
                </Typography>
              </Link>
              <Stack direction="row" gap="20px" alignItems="center">
                {viewCount && (
                  <Typography variant="body1" sx={{ opacity: 0.7 }}>
                    {parseInt(viewCount).toLocaleString()} Views
                  </Typography>
                )}
                {/* likeCount is missing when the owner hides likes */}
                {likeCount && (
                  <Typography variant="body1" sx={{ opacity: 0.7 }}>
                    {parseInt(likeCount).toLocaleString()} Likes
                  </Typography>
                )}
              </Stack>
            </Stack>
          </Box>
        </Box>
        <Box
          px={2}
          py={{ md: 1, xs: 5 }}
          justifyContent="center"
          alignItems="center"
        >
          <Videos
            videos={related.data?.items}
            loading={related.loading}
            error={related.error}
            direction="column"
          />
        </Box>
      </Stack>
    </Box>
  );
};

export default VideoDetail;
