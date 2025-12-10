import TaskInput from "../components/TaskInput";

export default {
  title: "Input",
  component: TaskInput,
};

export const Default = {
  args: {
    input: "",
    error: false,
    errorMessage: "",
  },
}

export const EmptyInput = {
  args: {
    input: "",
    error: true,
    errorMessage: "Input cannot be empty.",
  },
}
export const MissingDirection = {
  args: {
    input: "1,2",
    error: true,
    errorMessage: "Invalid input. Please enter coordinates with direction separated by a space (e.g. 1,1 north) ",
  },
}

export const InvalidCoordinates1 = {
  args: {
    input: "x,y north",
    error: true,
    errorMessage: "Invalid coordinates. Please enter two integers separated by a comma (e.g. 2,1)",
  },
}

export const InvalidCoordinates2 = {
  args: {
    input: "1,2,3 west",
    error: true,
    errorMessage: "Invalid coordinates. Please enter two integers separated by a comma (e.g. 2,1)",
  },
}

export const OutOfBounds = {
  args: {
    input: "5,5 south",
    error: true,
    errorMessage: "Coordinates out of bounds. Please enter values between 0 and 4 for both numbers.",
  },
}

export const InvalidDirection = {
  args: {
    input: "4,2 southeast",
    error: true,
    errorMessage: "Invalid direction. Please use one of the ff: north, east, south, west.",
  },
}