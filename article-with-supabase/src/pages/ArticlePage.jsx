import React from "react";
import { useParams } from "react-router-dom";

const ArticlePage = () => {
  const { id } = useParams();

  return (
    <div>
      <h1>Article Details</h1>
      <p>Article ID: {id}</p>
    </div>
  );
};

export default ArticlePage;