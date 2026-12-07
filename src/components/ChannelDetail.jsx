import { useParams } from "react-router-dom";
import { Box } from "@mui/material";
import { Videos, ChannelCard } from "./";
import { useFetch } from "../hooks/useFetch";

const ChannelDetail = () => {
  const { id } = useParams();
  const { data: channelData } = useFetch("channels", { part: "snippet", id });
  const {
    data: videoData,
    loading,
    error,
  } = useFetch("search", { channelId: id, part: "snippet", order: "date" });

  return (
    <Box minHeight="95vh">
      <Box>
        <div
          style={{
            height: "clamp(160px, 35vw, 300px)",
            background:
              "linear-gradient(90deg, rgba(0,238,247,1) 0%, rgba(206,3,184,1) 100%, rgba(0,212,255,1) 100%)",
            zIndex: 10,
          }}
        />
        {/* margin top will only be used when send through props */}
        <ChannelCard
          channelDetail={channelData?.items?.[0]}
          marginTop={"-110px"}
        />
      </Box>

      <Box display="flex" p={2}>
        <Box sx={{ mr: { sm: "100px" } }} />
        <Box flex={1} minWidth={0}>
        {/* Videos of Specific Channel */}
        <Videos videos={videoData?.items} loading={loading} error={error} />
        </Box>
      </Box>
    </Box>
  );
};

export default ChannelDetail;
