import { Button, Grid, TextField } from "@mui/material";
import React from "react";
import TaskGrid from "./TaskGrid";
import TaskInput from "./TaskInput";

const cardinalDirections = ["north", "east", "south", "west"];

function parseInput(input) {
  if (input.length == 0) {
    return { check: false, data: "Input cannot be empty." };
  }

  const coordinates = input.split(" ")[0];
  const direction = input.split(" ")[1];

  if (direction === undefined) {
    return {
      check: false,
      data: "Invalid input. Please enter coordinates with direction separated by a space (e.g. 1,1 north)",
    };
  }

  const xy = coordinates.split(","); 
  const x = parseInt(xy[0]);
  const y = parseInt(xy[1]);

  if (isNaN(x) || isNaN(y) || xy.length != 2) {
    return {
      check: false,
      data: "Invalid coordinates. Please enter two integers separated by a comma (e.g. 2,1)",
    };
  }

  if (x < 0 || x > 4 || y < 0 || y > 4) {
    return {
      check: false,
      data: "Coordinates out of bounds. Please enter values between 0 and 4 for both numbers.",
    };
  }

  if (cardinalDirections.indexOf(direction.toLowerCase()) === -1) {
    return {
      check: false,
      data: "Invalid direction. Please use one of the ff: north, east, south, west.",
    };
  }

  return {
    check: true,
    data: { x: x, y: y, direction: direction.toLowerCase() },
  };
}

export default function TaskApp() {
  const [input, setInput] = React.useState("");
  const [inputError, setInputError] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");
  const [x, setX] = React.useState(-1);
  const [y, setY] = React.useState(-1);
  const [direction, setDirection] = React.useState("");

  const handleSubmit = () => {
    const result = parseInput(input);

    if (!result.check) {
      setInputError(true);
      setErrorMessage(result.data);
      return;
    }

    setX(result.data.x);
    setY(result.data.y);
    setDirection(result.data.direction);
    return;
  };

  return (
    <Grid
      container
      direction={"column"}
      height={"100%"}
      spacing={2}
      sx={{ alignItems: "center", mb: 2, mt: 5, justifyContent: "center" }}
    >
      <TaskGrid x={x} y={y} direction={direction} />
      <TaskInput
        input={input}
        error={inputError}
        errorMessage={errorMessage}
        onInputChange={(value) => {
          setInput(value);
          setInputError(false);
        }}
        onSubmit={handleSubmit}
      />
    </Grid>
  );
}
