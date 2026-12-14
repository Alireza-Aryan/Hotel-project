import { Link } from "react-router-dom";
import { useHotels } from "../Context/HotelProvider";
import Loader from "../Loader/Loader";

function Hotels() {
  const { isLoading, hotels } = useHotels();
  const { currentHotel } = useHotels();
  console.log(hotels);
  if (isLoading) return <Loader />;

  return (
    <div className="searchList">
      <h2>Search Result ({hotels.length})</h2>
      {hotels.map((item) => {
        return (
          <Link
            key={item.id}
            to={`/hotels/${item.id}?lat=${item.latitude}&lon=${item.longitude}`}
          >
            <div
              className={`searchItem ${item.id === currentHotel?.id ? "current-hotel" : ""}`}
            >
              <img src={item.picture_url.url} alt={item.name} />
              <div className="searchItemDesc">
                <p className="location">{item.smart_location}</p>
                <p className="name">{item.name}</p>€ &nbsp; {item.price} &nbsp;
                <span>night</span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default Hotels;
