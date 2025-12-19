
import React, { useState, Suspense } from "react";
import "./dashboard.css";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';


export default function TabComponent() {

  const [value, setValue] = useState('Bill');
  const BillComponent = React.lazy(() => import('./billTableComponent.tsx'));
  const FavouredComponent = React.lazy(() => import('./favouredBillComponent.tsx'));

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div>
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} >
            <Tab label="Bills" value="Bill" />
            <Tab label=" Favourited Bills" value="FavouredBill" />
          </Tabs>
        </Box>
        <Suspense fallback={<div>Loading ...</div>}>
          {value === "Bill" && <BillComponent />}
          {value === "FavouredBill" && <FavouredComponent />}
        </Suspense>
      </Box>
    </div >
  );


}