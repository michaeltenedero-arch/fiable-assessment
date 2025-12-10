import { Button, Grid, TextField } from "@mui/material";
import React from "react";
import PropTypes from "prop-types";

export default function TaskInput({
  input = "",
  error = false,
  errorMessage,
  onInputChange = () => {},
  onSubmit = () => {},
}) {
  return (
    <>
      <Grid size={{ xs: 3 }}>
        <TextField
          error={error}
          fullWidth
          helperText={error ? errorMessage : ""}
          slotProps={{
            input: {
              sx: { textAlign: "right" },
            },
          }}
          value={input}
          variant="outlined"
          onChange={(e) => {
            onInputChange(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key == "Enter") onSubmit();
          }}
        />
      </Grid>
      <Grid size={{ xs: 3 }}>
        <Button
          fullWidth
          size="large"
          variant="contained"
          onClick={onSubmit}
        >
          Submit
        </Button>
      </Grid>
    </>
  );
}

TaskInput.propTypes = {
  input: PropTypes.string,
  error: PropTypes.bool,
  errorMessage: PropTypes.string,
  onInputChange: PropTypes.func,
  onSubmit: PropTypes.func,
};