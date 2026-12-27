import Navigation from "./Navigation.jsx";
import logout from "../assets/logout.svg";
import logoutW from "../assets/logoutW.svg";
import { useMediaQuery } from "react-responsive";
import React from "react";
import Menu from "../assets/menu.svg";
import close from "../assets/close.svg";

export default function Header({
  LoggedIn,
  signOut,
  signIn,
  user,
  viewingMain,
}) {
  const useHamburger = useMediaQuery({ query: "(max-width: 806px)" });

  const [isHamburgerOpen, setIsHamburgerOpen] = React.useState(false);

  const toggleHamburger = () => {
    setIsHamburgerOpen(!isHamburgerOpen);
  };

  const handleSignInHamburgerHandoff = () => {
    toggleHamburger();
    signIn();
  };

  const pseudoStyle = {
    position: "relative",
    zIndex: "2",
  };

  const pseudoStyleALT = {
    position: "absolute",
    zIndex: "2",
    top: "60px",
    backgroundColor: "#1a1b22",
    maxWidth: "87.88%",
    minWidth: "85.88%",
    left: "5%",
    right: "0",
  };

  return (
    <>
      <header
        className="header__main"
        style={viewingMain ? { color: "white" } : { color: "black" }}
      >
        {useHamburger ? (
          <div
            className="header__super-wrapper"
            style={
              isHamburgerOpen
                ? {
                    backgroundColor: "#1a1b22",
                  }
                : {}
            }
          >
            <h3 className="header__title" style={pseudoStyle}>
              NewsExplorer
            </h3>
            <button
              className="header__hamburger-button"
              onClick={toggleHamburger}
              style={pseudoStyle}
            >
              <img
                className="header__hamburger-icon"
                src={isHamburgerOpen ? close : Menu}
                alt="hamburger"
              />
            </button>{" "}
            {!viewingMain && (
              <Navigation isLoggedIn={LoggedIn} viewingMain={viewingMain} />
            )}
            {isHamburgerOpen && <div className="modal modal_type_pseudo" />}
            {isHamburgerOpen && (
              <div
                className="header__sub-wrapper header__sub-wrapper_type_hamburgered"
                style={pseudoStyleALT}
              >
                {<Navigation isLoggedIn={LoggedIn} viewingMain={viewingMain} />}
                {LoggedIn && (
                  <button
                    className="header__button header__button_type_sign-out"
                    type="button"
                    onClick={signOut}
                  >
                    <p className="header__user-name">{user.username}</p>
                    <img
                      alt="sign out glyph"
                      className="header__glyph"
                      src={viewingMain ? logoutW : logout}
                    />
                  </button>
                )}
                {!LoggedIn && (
                  <button
                    className="header__button header__button_type_sign-in header__button_type_hamburgered"
                    type="button"
                    onClick={handleSignInHamburgerHandoff}
                  >
                    <p className="header__button-title">Sign in</p>
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="header__sub-wrapper">
            {" "}
            {<Navigation isLoggedIn={LoggedIn} viewingMain={viewingMain} />}
            {LoggedIn && (
              <button
                className="header__button header__button_type_sign-out"
                type="button"
                onClick={signOut}
              >
                <p className="header__user-name">{user.username}</p>
                <img
                  alt="sign out glyph"
                  className="header__glyph"
                  src={viewingMain ? logoutW : logout}
                />
              </button>
            )}
            {!LoggedIn && (
              <button
                className="header__button header__button_type_sign-in"
                type="button"
                onClick={signIn}
              >
                <p className="header__button-title">Sign in</p>
              </button>
            )}
          </div>
        )}
      </header>
    </>
  );
}
