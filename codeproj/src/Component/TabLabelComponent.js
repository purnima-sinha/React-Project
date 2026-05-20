import React from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const TabLabelComponent = ({ activeTab, setActiveTab }) => {
    const navigate = useNavigate();
    const tabLabels = ["Tab 1", "Tab 2", "Tab 3"];

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
        switch (newValue) {
            case 0:
                navigate('/tab1');
                break;
            case 1:
                navigate('/tab2');
                break;
            case 2:
                navigate('/tab3');
                break;
            default:
                break;
        }
    };

    return (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Tabs
                value={activeTab}
                onChange={handleTabChange}
                textColor="inherit"
                sx={{
                    '& .MuiTab-root': {
                        color: 'gray',
                    },
                    '& .Mui-selected': {
                        color: 'black',
                        borderBottom: '2px solid black',
                    },
                    '& .MuiTabs-indicator': {
                        display: 'none',
                    },
                }}
            >
                {tabLabels.map((label, index) => (
                    <React.Fragment key={index}>
                        <Tab label={label} />
                        {index < tabLabels.length - 1 && (
                            <span style={{ margin: '0 8px', lineHeight: '48px' }}>|</span> // Align pipe with tabs
                        )}
                    </React.Fragment>
                ))}
            </Tabs>
        </Box>
    );
};

export default TabLabelComponent;