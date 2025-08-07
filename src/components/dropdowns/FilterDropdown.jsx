import React from 'react';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';

const FilterDropdown = ({ value = 'Daily', onChange }) => {
  return (
    <FormControl sx={{ minWidth: 120 }} size="small">
      <InputLabel id="time-period-select-label">Filter</InputLabel>
      <Select
        labelId="time-period-select-label"
        id="time-period-select"
        value={value}
        label="Period"
        onChange={(e) => onChange(e.target.value)}
      >
        <MenuItem value="daily">Daily</MenuItem>
        <MenuItem value="monthly">Monthly</MenuItem>
        <MenuItem value="yearly">Yearly</MenuItem>
      </Select>
    </FormControl>
  );
};

export default FilterDropdown;