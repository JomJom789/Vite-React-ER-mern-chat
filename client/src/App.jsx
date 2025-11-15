import { useState } from "react";

//* -------------------------------------------------------------------------- */
//*                                   Router                                   */
//* -------------------------------------------------------------------------- */
import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Navigate 
} from "react-router-dom";

//* -------------------------------------------------------------------------- */
//*                                 Components                                 */
//* -------------------------------------------------------------------------- */
import Chat from "@/components/chat";
import Login from "@/components/login";

//* -------------------------------------------------------------------------- */
//*                                     App                                    */
//* -------------------------------------------------------------------------- */
function App() {

  /* -------------------------------------------------------------------------- */
  /*                                    Hooks                                   */
  /* -------------------------------------------------------------------------- */
  const [user, setUser] = useState(null);
  const [secret, setSecret] = useState(null);
  const isAuth = Boolean(user) && Boolean(secret);

  /* -------------------------------------------------------------------------- */
  /*                                    View                                    */
  /* -------------------------------------------------------------------------- */
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              isAuth ? (
                <Navigate to="/chat" />
              ) : (
                <Login 
                  setUser={setUser} 
                  setSecret={setSecret} 
                />
              )
            }
          />
          <Route
            path="/chat"
            element={
              isAuth ? (
                <Chat 
                  user={user} 
                  secret={secret} 
                />
              ) : (
                <Navigate to="/" />
              )
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
