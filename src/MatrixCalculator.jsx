import React, { useState } from 'react';
import { Container, Grid, Box } from '@mui/material';
import InputPanel from './components/InputPanel';
import MatrixDisplay from './components/MatrixDisplay';
import AddMatrixButton from './components/AddMatrixButton';

const MatrixCalculator = () => {
  const [rows, setRows] = useState(0);
  const [cols, setCols] = useState(0);
  const [matrixSum, setMatrixSum] = useState([]);
  const [matrixProduct, setMatrixProduct] = useState([]);
  const [matrixAdded, setMatrixAdded] = useState([]);

  const handleGenerate = () => {
    const sumMatrix = Array.from({ length: rows }, (_, i) =>
      Array.from({ length: cols }, (_, j) => i + j)
    );
    const productMatrix = Array.from({ length: rows }, (_, i) =>
      Array.from({ length: cols }, (_, j) => i * j)
    );
    setMatrixSum(sumMatrix);
    setMatrixProduct(productMatrix);
    setMatrixAdded([]); 
  };

  const handleAddMatrices = () => {
    const resultMatrix = matrixSum.map((row, i) =>
      row.map((val, j) => val + matrixProduct[i][j])
    );
    setMatrixAdded(resultMatrix);
  };

  return (
    <Container>
      <h2>Matrix Calculator</h2>

     
      <InputPanel
        rows={rows}
        cols={cols}
        setRows={setRows}
        setCols={setCols}
        onGenerate={handleGenerate}
      />

      
      {matrixSum.length > 0 && (
        <>
          <Grid container spacing={4} alignItems="flex-start">
            <Grid item xs={12} md={5}>
              <MatrixDisplay
                matrix={matrixSum}
                label="cell = sum of index (i + j)"
                labelColor="green"
              />
            </Grid>
            <Grid item xs={12} md={5}>
              <MatrixDisplay
                matrix={matrixProduct}
                label="cell = multiplication of index (i * j)"
                labelColor="deeppink"
                textColor="deeppink"
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <AddMatrixButton
                onClick={handleAddMatrices}
                disabled={matrixSum.length === 0 || matrixProduct.length === 0}
              />
            </Grid>
          </Grid>

          
          {matrixAdded.length > 0 && (
            <Box sx={{ marginTop: 4 }}>
              <MatrixDisplay
                matrix={matrixAdded}
                label="After adding"
                labelColor="orange"
                textColor="orange"
              />
            </Box>
          )}
        </>
      )}
    </Container>
  );
};

export default MatrixCalculator;
