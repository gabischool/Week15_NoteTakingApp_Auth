import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateNote from "./pages/CreateNote";
import ViewNotes from "./pages/ViewNotes";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import CreateNoteForm from "./components/CreateNoteForm";
import NoteCard from "./components/NoteCard";
import { useEffect } from "react";
import { checkAuthStatus } from "./store/slices/authSlice";
import { useDispatch } from "react-redux";



const App = () => {


  const dispatch = useDispatch();
  // const { status } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuthStatus());
  }, [dispatch]);


  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
  
          <Routes>
            <Route path="/" element={<CreateNoteForm />} />
            <Route path="/NoteCard" element={<NoteCard />} />




            <Route path="/login"
            element={
              <ProtectedRoute requireAuth={false}>
                <Login />
              </ProtectedRoute>
            }
            />

            <Route path="/register" 
            element={
              <ProtectedRoute requireAuth={false}>
                <Register />
              </ProtectedRoute>
            }
            />

            <Route path="/CreateNote"
            element={
              <ProtectedRoute requireAuth={true}>
                <CreateNote />
              </ProtectedRoute>
            }
            />

            <Route path="/view-notes"
            element={
              <ProtectedRoute requireAuth={true}>
                <ViewNotes />
              </ProtectedRoute>
            }
            />

        

          </Routes>
      </main>
    </div>
  );
};

export default App;
