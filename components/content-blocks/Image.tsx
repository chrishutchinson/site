import { Box, Image as ImageElement, Text } from "theme-ui";

const MAX_PHYSICAL_IMAGE_WIDTH = 800;

const addWidth = (url: string, width: number) => `${url}&w=${width}`;

export const Image: React.FC<{
  url: string;
  alt: string;
  dimensions: {
    width: number;
    height: number;
  };
}> = ({ url, alt, dimensions }) => {
  const retinaWidth = Math.min(dimensions.width, MAX_PHYSICAL_IMAGE_WIDTH * 2);
  const width = Math.max(retinaWidth / 2, MAX_PHYSICAL_IMAGE_WIDTH);

  return (
    <Box
      as="figure"
      sx={{
        m: 0,
      }}
    >
      <ImageElement
        sx={{
          display: "block",
          width: "100%",
          height: "auto",
          borderRadius: 16,
          marginBottom: 2,
        }}
        width={dimensions.width}
        height={dimensions.height}
        src={addWidth(url, width)}
        srcSet={`${addWidth(url, width)} 1x, ${addWidth(url, retinaWidth)} 2x`}
        loading="lazy"
        alt={alt}
      />
      {alt && (
        <Text as="p" sx={{ fontSize: 1, color: "muted", fontStyle: "normal" }}>
          {alt}
        </Text>
      )}
    </Box>
  );
};
