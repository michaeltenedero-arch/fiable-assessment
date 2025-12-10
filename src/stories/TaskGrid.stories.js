import {TaskGrid} from "../components/TaskGrid";

export default {
  title: "Grid",
  component: TaskGrid,
};

export const Corner1 = {
  args: {x: 0, y: 0, direction: "north" 
  },
};

export const Corner2 = {
  args: { x: 4, y: 4, direction: "south" 
  },
};

export const Coordinate1 = {
  args: { x: 4, y: 2, direction: "west" 
  },
};

export const Coordinate2 = {
  args: { x: 1, y: 2, direction: "south" 
  },
};

export const Coordinate3 = {
  args: {x: 1, y: 1, direction: "east" 
  },
};



// const Template = (args) => <TaskGrid {...args} />;

// export const Coordinate1 = Template.bind({});
// Coordinate1.args = {
//   bearing: { x: 0, y: 0, direction: "north" },
// };

// export const Coordinate2 = Template.bind({});
// Coordinate2.args = {
//   bearing: { x: 4, y: 4, direction: "south" },
// };

// export const Coordinate3 = Template.bind({});
// Coordinate3.args = {
//   bearing: { x: 4, y: 2, direction: "west" },
// };

// export const Coordinate4 = Template.bind({});
// Coordinate4.args = {
//   bearing: { x: 1, y: 2, direction: "south" },
// };

// export const Coordinate5 = Template.bind({});
// Coordinate5.args = {
//   bearing: { x: 1, y: 1, direction: "east" },
// };