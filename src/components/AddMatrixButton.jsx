import React from 'react';
import { Button } from '@mui/material';

const AddMatrixButton = ({ onClick, disabled }) => {
  return (
    <Button
      variant="outlined"
      color="secondary"
      onClick={onClick}
      disabled={disabled}
      sx={{ marginTop: '30px' }}
    >
      Add matrix
    </Button>
  );
};

export default AddMatrixButton;
