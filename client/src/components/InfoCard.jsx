
import { Link } from "react-router-dom";
import PlaceImg from "./PlaceImg";

const InfoCard = ({ place }) => {
    return (
        <Link
            to={`/account/places/${place._id}`}
            className="my-3 flex cursor-pointer flex-col gap-4 rounded-2xl bg-gray-100"
            key={place._id}
        >
            {/* Image Section */}
            <div className="flex w-full shrink-0 bg-gray-300 sm:h-32 sm:w-32">
                <PlaceImg place={place} />
            </div>

            {/* Text Section */}
            <div>
                <h2 className="text-lg md:text-xl font-semibold">{place.title}</h2>
                <p className="line-clamp-3 mt-2 text-sm text-gray-600">
                    {place.description}
                </p>
            </div>
        </Link>
    );
};

export default InfoCard;
