import NewsCardList from "./NewsCardList.jsx";
import React from "react";

export default function SavedNews({ data, user, children, likeHandler }) {
  React.useEffect(() => {}, [user]);

  const keywords = [];

  data.forEach((datum) => {
    if (!keywords.includes(datum.keyword)) {
      keywords.push(
        datum.keyword.charAt(0).toUpperCase() + datum.keyword.slice(1),
      );
    }
  });

  return (
    <>
      <div className="savedNews__main">
        <div className="savedNews__header-wrapper">
          {children}
          <p className="savedNews__header">Saved articles</p>
          <h1 className="savedNews__subheader">
            {user.username}, you have saved {data.length}{" "}
            {data.length === 1 ? "article" : "articles"}.
          </h1>
          {data.length > 0 && (
            <div className="savedNews__keywords-list">
              {"By keywords: "}
              {keywords.length === 1 ? (
                <p className="savedNews__keywords-list-item">{keywords[0]}</p>
              ) : keywords.length < 3 ? (
                <p className="savedNews__keywords-list-item">
                  {keywords.join(" and ")}
                </p>
              ) : (
                <p className="savedNews__keywords-list-item">{`${keywords[0]}, ${keywords[1]} and ${keywords.slice(2).length} ${keywords.slice(2).length === 1 ? "other" : "others"}.`}</p>
              )}
            </div>
          )}
        </div>
        <NewsCardList
          data={data}
          isLoggedIn={true}
          auxilliaryData={null}
          isSavedNews={true}
          likeHandler={likeHandler}
        />
      </div>
    </>
  );
}
