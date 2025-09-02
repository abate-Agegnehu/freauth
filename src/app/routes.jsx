import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoute from "../components/PrivateRoute";
import UserList from "../pages/users/UserList";
import UserDetail from "../pages/users/UserDetail";
import CreateUser from "../pages/users/CreateUser.jsx";
import Navbar from "../components/Navbar.jsx";
import EditUser from "../pages/users/EditUser.jsx";

const withLayout = (element) => (
  <>
    <Navbar />
    {element}
  </>
);

export const router = createBrowserRouter([
  { path: "/login", element: withLayout(<Login />) },
  { path: "/register", element: withLayout(<Register />) },
  {
    path: "/users",
    element: withLayout(<PrivateRoute />),
    children: [
      { index: true, element: <UserList /> },
      { path: "create", element: <CreateUser mode="create" /> },
      { path: ":id", element: <UserDetail /> },
      { path: ":id/edit", element: <EditUser mode="edit" /> },
    ],
  },
  { path: "*", element: withLayout(<Login />) },
]);
