import React, { useState } from "react";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";

const googleProvider = new GoogleAuthProvider();

const Login = () => {
  const [user, setUser] = useState(null);

  const handleGoogleSignIn = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result);
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
    console.log("SignIn button clicked");
  };

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        console.log("signout done");
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
    console.log("clicked sign out");
  };

  return (
    <div>
      {/* <button onClick={handleGoogleSignIn}>Sign In With Google</button>
      <button onClick={handleSignOut}>Sign Out</button> */}

      {user ? (
        <button onClick={handleSignOut}>Sign Out</button>
      ) : (
        <button onClick={handleGoogleSignIn}>Sign In With Google</button>
      )}

      {user && (
        <div>
          <h3> {user.displayName} </h3>
          <h3> {user.email} </h3>
          <img src={user.photoURL} alt="" />
        </div>
      )}
    </div>
  );
};

export default Login;
