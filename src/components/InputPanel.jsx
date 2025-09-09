import React from 'react';
import { TextField, Button, Grid } from '@mui/material';

const InputPanel = ({ rows, cols, setRows, setCols, onGenerate }) => {
  return (
    <Grid container spacing={2} alignItems="center">
      <Grid item>
        <TextField
          label="Row"
          type="number"
          value={rows}
          onChange={(e) => setRows(Number(e.target.value))}
        />
      </Grid>
      <Grid item>
        <TextField
          label="Column"
          type="number"
          value={cols}
          onChange={(e) => setCols(Number(e.target.value))}
        />
      </Grid>
      <Grid item>
        <Button variant="contained" onClick={onGenerate}>
          Generate
        </Button>
      </Grid>
    </Grid>
  );
};

export default InputPanel;
