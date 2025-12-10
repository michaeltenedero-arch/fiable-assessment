import { Box, Grid } from "@mui/material";
import FlightIcon from "@mui/icons-material/Flight";
import React from "react";
import PropTypes from "prop-types";

export function TaskGrid({ x = -1, y = -1, direction = "north" }) {
  const arr = Array.from({ length: 25 });
  const position = y * 5 + x + 1;
  let rotation = 0;

  switch (direction) {
    case "north":
      break;
    case "east":
      rotation = 90;
      break;
    case "south":
      rotation = 180;
      break;
    case "west":
      rotation = 270;
      break;
  }

  return (
    <Grid
      container
      size={{ xs: 12 }}
      sx={{ alignItems: "center", mb: 2, justifyContent: "center" }}
    >
      <Grid
        container
        direction={"row-reverse"}
        spacing={0}
        sx={{ height: "50vh", width: "50vw" }}
      >
        {arr.map((item, index) => {
          let reverseIndex = 25 - index;

          return (
            <Grid size={{ xs: 2.4 }} key={index}>
              <Box
                sx={{
                  alignItems: "center",
                  border: "1px solid black",
                  display: "flex",
                  height: "100%",
                  justifyContent: "center",
                  width: "100%",
                }}
              >
                <FlightIcon
                  fontSize="large"
                  sx={{
                    visibility: position == reverseIndex ? "visible" : "hidden",
                    transform: `rotate(${rotation}deg)`,
                  }}
                />
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Grid>
  );
}

TaskGrid.propTypes = {
  x: PropTypes.number,
  y: PropTypes.number,
  direction: PropTypes.oneOf(["north", "east", "south", "west"]),
};

export default TaskGrid;
