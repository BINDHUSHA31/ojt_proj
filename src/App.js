import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";

// User components
import AddUser from "./components/Users/AddUser";
import GetAllUsers from "./components/Users/GetAllUsers";
import GetUserById from "./components/Users/GetUserById";
import GetUserByType from "./components/Users/GetUserByType";
import UpdateUser from "./components/Users/UpdateUser";
import DeleteUser from "./components/Users/DeleteUser";

// Class components
import AddClass from "./components/Classes/AddClass";
import GetAllClasses from "./components/Classes/GetAllClasses";
import GetClassById from "./components/Classes/GetClassById";
import UpdateClass from "./components/Classes/UpdateClass";
import DeleteClass from "./components/Classes/DeleteClass";

// Assign/UserClass components
import AssignUserToClass from "./components/Assign/AssignUserToClass";
import RemoveUserFromClass from "./components/Assign/RemoveUserFromClass";
import GetUserByClass from "./components/Assign/GetUserByClass";
import GetClassByUser from "./components/Assign/GetClassByUser";
import AllClassesWithUsers from "./components/Assign/AllClassesWithUsers";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* User routes */}
        <Route path="/user/add" element={<AddUser />} />
        <Route path="/user" element={<GetAllUsers />} />
        <Route path="/user/:id" element={<GetUserById />} />
        <Route path="/user/getbytype" element={<GetUserByType />} />

        <Route path="/user/update/:id" element={<UpdateUser />} />
        <Route path="/user/delete/:id" element={<DeleteUser />} />

        {/* Class routes */}
        <Route path="/class/add" element={<AddClass />} />
        <Route path="/class" element={<GetAllClasses />} />
        <Route path="/class/:id" element={<GetClassById />} />
        <Route path="/class/update/:id" element={<UpdateClass />} />
        <Route path="/class/delete/:id" element={<DeleteClass />} />

        {/* User-Class Assignment routes */}
        <Route path="/userClasses/assign" element={<AssignUserToClass />} />
        <Route path="/userClasses/remove" element={<RemoveUserFromClass />} />
        <Route path="/userClasses/class/" element={<GetUserByClass />} />
        <Route path="/userClasses/user/" element={<GetClassByUser />} />
        <Route path="/userClasses/get-all" element={<AllClassesWithUsers />} />
      </Routes>
    </Router>
  );
}

export default App;
