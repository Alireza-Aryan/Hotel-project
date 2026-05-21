import { useNavigate, useParams } from "react-router-dom";
import { useBookmark } from "../Context/BookmarkListProvider";
import { useEffect } from "react";
import Loader from "../Loader/Loader";
import ReactCountryFlag from "react-country-flag";

function SingleBookmark() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getBookmark, isLoading, currentBookmark } = useBookmark();
  useEffect(() => {
    getBookmark(id);
  }, [id]);
  function handleBack() {
    navigate(-1);
  }
  if (isLoading || !currentBookmark) return <Loader />;
  return (
    <div>
      <h2>{currentBookmark.cityName}</h2>
      <div className="bookmarkItem">
        <ReactCountryFlag svg countryCode={currentBookmark.countryCode} />
        &nbsp; <strong>{currentBookmark.cityName}</strong> &nbsp;
        <span>{currentBookmark.country}</span>
      </div>
      <button onClick={handleBack} className="btn btn--back">
        &larr; Back
      </button>
    </div>
  );
}

export default SingleBookmark;
