import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import {
  Table, TableBody, TableCell, tableCellClasses, TableContainer,
  TableHead, TableRow, Paper, CircularProgress, IconButton,
  Menu, MenuItem, Checkbox, Radio, ListItemText, Box, FormControlLabel
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const StyledTableHeaderRow = styled(TableRow)(({ theme }) => ({
  '&:first-of-type': {
    background: 'linear-gradient(90deg, #FF7F23 0%, #4793FF 100%)',
  },
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    color: theme.palette.common.white,
    fontWeight: 'bold',
    border: 'none', // Remove borders for seamless look
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

const DataTable = ({ 
  columns, 
  rows: initialRows, 
  isLoading = false,
  emptyMessage = "No data found",
  pagination,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentColumn, setCurrentColumn] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [sortOrder, setSortOrder] = useState(undefined);
  const open = Boolean(anchorEl);

  const handleClick = (event, column) => {
    if (currentColumn?.field !== column.field) {
      setSelectedOption(null);
      setSortOrder(undefined);
    }
    setCurrentColumn(column);
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setSortOrder(undefined);
  };

  const handleSortOrderChange = (order) => {
    setSortOrder(order);
    if (selectedOption || currentColumn.field) {
      applySort(currentColumn, selectedOption || currentColumn.field, order);
    }
  };

  const applySort = (column, field, order) => {
    if (field && order) {
      column.onSortChange(field, order);
      handleClose();
    }
  };

  return (
    <>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }}>
          <StyledTableHeaderRow>
            {/* <TableRow> */}
              {columns.map((column) => (
                <StyledTableCell key={column.field} align={column.align || 'left'} style={{ width: column.width }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: 'white' }}>{column.headerName}</span>
                    {column.isSortable && (
                      <IconButton
                        size="small"
                        onClick={(e) => handleClick(e, column)}
                        style={{ color: 'white', padding: '4px' }}
                      >
                        <MoreVertIcon fontSize="small" />
                      </IconButton>
                    )}
                  </div>
                </StyledTableCell>
              ))}
            {/* </TableRow> */}
          </StyledTableHeaderRow>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : initialRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              initialRows.map((row, index) => (
                <StyledTableRow key={index}>
                  {columns.map((column) => (
                    <StyledTableCell
                      key={column.field}
                      align={column.align || 'left'}
                    >
                      {column.renderCell ? column.renderCell({ row }) : 
                       column.render ? column.render(row) : 
                       column.field.split('.').reduce((o, key) => (o && o[key] !== undefined ? o[key] : ''), row)}
                    </StyledTableCell>
                  ))}
                </StyledTableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          style: {
            padding: '8px',
            minWidth: '200px',
          },
        }}
      >
        {currentColumn?.sortOptions ? (
          <>
            <div style={{ padding: '0 16px', fontSize: '0.875rem', color: 'rgba(0, 0, 0, 0.6)' }}>Sort by:</div>
            {currentColumn.sortOptions.map((option) => (
              <MenuItem 
                key={option} 
                onClick={() => handleOptionSelect(option)}
                dense
                sx={{display:"flex",alignItems:"center"}}
              >
                <Checkbox
                  size="small"
                  checked={selectedOption === option}
                  style={{ padding: '4px' }}
                />
                <ListItemText primary={option} style={{ margin: 0,textTransform:"capitalize" }} />
              </MenuItem>
            ))}
            
            <div style={{ padding: '8px 16px', fontSize: '0.875rem', color: 'rgba(0, 0, 0, 0.6)' }}>
              Order By: {!sortOrder && <span style={{ color: 'red' }}>*</span>}
            </div>
            
            <Box sx={{ display: 'flex', px: 2, gap: '10px' }}>
              <FormControlLabel
                control={
                  <Radio
                    size="small"
                    checked={sortOrder === 'asc'}
                    onChange={() => handleSortOrderChange('asc')}
                    disabled={!selectedOption}
                  />
                }
                label="ASC"
              />
              <FormControlLabel
                control={
                  <Radio
                    size="small"
                    checked={sortOrder === 'desc'}
                    onChange={() => handleSortOrderChange('desc')}
                    disabled={!selectedOption}
                  />
                }
                label="DESC"
              />
            </Box>
          </>
        ) : (
          <>
            <div style={{ padding: '8px 16px', fontSize: '0.875rem', color: 'rgba(0, 0, 0, 0.6)' }}>
              Sort order: {!sortOrder && <span style={{ color: 'red' }}>*</span>}
            </div>
            <Box sx={{ display: 'flex', px: 2, gap: '10px' }}>
              <FormControlLabel
                control={
                  <Radio
                    size="small"
                    checked={sortOrder === 'asc'}
                    onChange={() => handleSortOrderChange('asc')}
                  />
                }
                label="ASC"
              />
              <FormControlLabel
                control={
                  <Radio
                    size="small"
                    checked={sortOrder === 'desc'}
                    onChange={() => handleSortOrderChange('desc')}
                  />
                }
                label="DESC"
              />
            </Box>
          </>
        )}
      </Menu>

      {pagination && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
          {pagination}
        </div>
      )}
    </>
  );
};

export default DataTable;