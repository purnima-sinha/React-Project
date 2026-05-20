// import logo from './logo.svg';
// import './App.css';
// import React, { useState } from 'react';
// import DataComponent from './Component/DataComponent'
// import MyTable from './Component/Table'
// import CustomTabs from './Component/CustomTabs'
// import LabelValueRow from './Component/LabelValueRow'
// import DynamicForm from './Component/DynamicForm'
// import SubHeader from './Component/SubHeader'
// import Footer from './Component/Footer'
// import SplitLayout from './Component/SplitLayout'
// import ExpandableRightSidebar from './Component/ExpandableRightSidebar'
// import HelpDrawer from './Component/HelpDrawer'
// import FlexLayout from './Component/FlexLayout'
// import ExpandableRightSidebarnew from './Component/ExpandableRightSidebarnew'
// import UserMenu from './Component/UserMenu'
// import ChatBot from './Component/ChatBot'
// import Stepper from './Component/Stepper';
// import NotificationsButton from './Component/NotificationsButton'
// import CustomTable from './Component/CustomTable';
// import FileDownloader from './Component/FileDownloader'
// import FileDownloaderApi from './Component/FileDownloaderApi'
// import MessageBanner from './Component/MessageBanner'
// import TabLabelComponent from './Component/TabLabelComponent'



// // const steps = [
// //   { label: 'Step 1', info: 'Details for Step 1' },
// //   { label: 'Step 2', info: 'Details for Step 2' },
// //   { label: 'Step 3', info: 'Details for Step 3' },
// //   { label: 'Step 4', info: 'Final step' },
// // ];


// const steps = [
//   { info: 'Start your application' },
//   { info: 'Provide details' },
//   { info: 'Review and confirm' },
//   { info: 'Submit and finish' },
// ];

// const headers = [
//   { key: 'name', label: 'Name' },
//   { key: 'email', label: 'Email' },
//   { key: 'role', label: 'Role' },
// ];

// const rows = [
//   { name: 'Alice', email: 'alice@example.com', role: 'Admin' },
//   { name: 'Bob', email: 'bob@example.com', role: 'User' },
//   { name: 'Charlie', email: 'charlie@example.com', role: 'Manager' },
//   { name: 'Alice1', email: 'alice@example.com', role: 'Admin' },
//   { name: 'Bob1', email: 'bob@example.com', role: 'User' },
//   { name: 'Charlie1', email: 'charlie@example.com', role: 'Manager' },
//   { name: 'Alice2', email: 'alice@example.com', role: 'Admin' },
//   { name: 'Bob2', email: 'bob@example.com', role: 'User' },
//   { name: 'Charlie2', email: 'charlie@example.com', role: 'Manager' },
//   { name: 'Alice3', email: 'alice@example.com', role: 'Admin' },
//   { name: 'Bob3', email: 'bob@example.com', role: 'User' },
//   { name: 'Charlie3', email: 'charlie@example.com', role: 'Manager' },
//   { name: 'Alice4', email: 'alice@example.com', role: 'Admin' },
//   { name: 'Bob4', email: 'bob@example.com', role: 'User' },
//   { name: 'Charlie4', email: 'charlie@example.com', role: 'Manager' },
//   // Add more sample data
// ];




// function App() {
//   const [dummyVal, setDummyVal] = useState(1234);

//   const labelValuePairs = [
//     { label: "Name", value: "John Doe" },
//     { label: "Age", value: "30" },
//     { label: "Location", value: "New York" },
//     { label: "Email", value: "john.doe@example.com" },
//   ];

//   const handleActionClick = (row) => {
//     alert(`Action on ${row.name}`);
//   };

//   return (
//     <div className="">
//       <TabLabelComponent/>
//       {/* <MyTable  /> */}
//       {/* <CustomTabs /> */}
//       {/* <LabelValueRow data={labelValuePairs} /> */}

//       {/* <SubHeader/> */}
//       {/* < DynamicForm /> */}
//       {/* <Footer/> */}
//       {/* <SplitLayout/> */}
//       {/* <ExpandableRightSidebar /> */}
//       {/* <HelpDrawer/> */}
//       {/* <FlexLayout/> */}
//       {/* <ExpandableRightSidebarnew/> */}
//       {/* <UserMenu/> */}
//       {/* <ChatBot/> */}
//       {/* <Stepper steps={steps} currentStep={2} /> */}
//       {/* <NotificationsButton
//         totalCount={5}
//         requestCount={3}
//         approvalCount={2}
//         onRequestClick={() => alert('My Request clicked')}
//         onApprovalClick={() => alert('My Approval clicked')}
//       /> */}
//       {/* <NotificationMenuButton 
//       count={5}  
//       requestCount={3}
//       approvalCount={2}/> */}
//       {/* <div style={{ padding: 20 }}>
//         <CustomTable
//           headers={headers}
//           rows={rows}
//           actionLabel="Detail"
//           onAction={handleActionClick}
//         />
//       </div> */}
//       {/* <FileDownloader /> */}
//       {/* <FileDownloaderApi/> */}


//       {/* <MessageBanner type="error" message="Something went wrong while calling API." show={true} /> */}
//       {/* <MessageBanner type="success" message="Data saved successfully!" show={true} /> */}
//       {/* <MessageBanner type="info" message="Fetching data, please wait..." show={true} />  */}
//     </div>
//   );
// }

// export default App;

import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import TabLabelComponent from './Component/TabLabelComponent'

// Sample pages/components for the tabs
const Page1 = () => <div>Content for Tab 1</div>;
const Page2 = () => <div>Content for Tab 2</div>;
const Page3 = () => <div>Content for Tab 3</div>;

const App = () => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <Router>
            <TabLabelComponent activeTab={activeTab} setActiveTab={setActiveTab} />
            <Routes>
                <Route path="/tab1" element={<Page1 />} />
                <Route path="/tab2" element={<Page2 />} />
                <Route path="/tab3" element={<Page3 />} />
            </Routes>
        </Router>
    );
};

export default App;
