import { use, useEffect, useState } from "react";
import "./dashboard.css";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';



export default function ModelComponent(rowParam: any) {

    const [value, setValue] = useState('English');
    const [title, setTitle] = useState("");

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
    };

    useEffect(() => {
        setTitle(value === "English" ? rowParam.rowParam.longTitleEn : rowParam.rowParam.longTitleGa);
    }, [rowParam,value])


    return (
        <div>
            <Box >
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={value} onChange={handleChange} >
                        <Tab label="English" value="English" />
                        <Tab label=" Gaeilge" value="Gaeilge" />

                    </Tabs>
                </Box>
                

                <div className="modalBody">
                    <Box >
                        <Typography variant="subtitle2" gutterBottom>
                            {title.replace(/<\/?p>/g, '')}
                        </Typography>

                    </Box>
                </div>

            </Box>
        </div>
    );


}