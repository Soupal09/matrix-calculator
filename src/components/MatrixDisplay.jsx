import React from 'react';
import { Table, TableBody, TableCell, TableRow, Typography, Box, TextField } from '@mui/material';

const MatrixDisplay = ({ matrix, label, labelColor, textColor = 'black' }) => {
  return (
    <Box sx={{ margin: 2 }}>
      <Typography variant="h6" sx={{ color: labelColor, marginBottom: 1 }}>
        {label}
      </Typography>
      <Table size="small">
        <TableBody>
          {matrix.map((row, i) => (
            <TableRow key={i}>
              {row.map((cell, j) => (
                <TableCell key={j}>
                  <TextField
                    value={cell}
                    size="small"
                    variant="outlined"
                    inputProps={{
                      readOnly: true,
                      style: { color: textColor, width: 50, textAlign: 'center' },
                    }}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};

export default MatrixDisplay;
