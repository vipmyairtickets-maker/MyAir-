import { useState } from "react";
import type { Hotel } from "@/types/hotel/hotel.type";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import {
  Bed,
  Heart,
  MapPin,
  Share2,
  Star,
  Eye,
  Clock,
  Users,
} from "lucide-react";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { Link } from "react-router";

interface HotelCardProps {
  data: Hotel;
  onShare: (hotelName: string, hotelLink: string) => void;
}

export const HotelCard = ({ data }: HotelCardProps) => {
  const [viewMode] = useState<"list" | "grid">("list");

  const calculateNights = () => {
    const checkIn = new Date(data.offers[0].checkIn);
    const checkOut = new Date(data.offers[0].checkOut);
    return Math.ceil(
      (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
    );
  };

  return (
    <Card
      key={data.id}
      className="overflow-hidden hover:shadow-lg transition-all duration-300 group"
    >
      <div className={`${viewMode === "list" ? "flex" : "flex flex-col"}`}>
        {/* Hotel Image */}
        <div
          className={`${
            viewMode === "list" ? "w-80" : "w-full"
          } h-64 relative overflow-hidden`}
        >
          <img
            src={data.googlePhoto || "/placeholder.svg"}
            alt={data.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
            >
              <Heart className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
          <div className="absolute bottom-3 left-3">
            <Badge className="bg-green-600 hover:bg-green-700">
              {data.offers[0].cancellationPolicy === "FREE_CANCELLATION"
                ? "Free Cancellation"
                : "Non-refundable"}
            </Badge>
          </div>
        </div>

        {/* Hotel Details */}
        <div className="flex-1 p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                  {data.name}
                </h3>
                <div className="flex">
                  {Array.from(
                    { length: Math.floor(data.googleRating!) },
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    )
                  )}
                </div>
              </div>

              <div className="flex items-center text-gray-600 mb-3">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">
                  {data.latitude} - {data.longitude}, {data.cityCode}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{data.googleRating}</span>
                  {/* <span className="text-sm text-gray-500">
                    ({hotel.reviewCount} reviews)
                  </span> */}
                </div>
                <Badge variant="secondary">
                  <Eye className="w-3 h-3 mr-1" />
                  Popular
                </Badge>
              </div>
            </div>

            <div className="text-right ml-4">
              <div className="text-2xl font-bold text-gray-900">
                ${data.offers[0].price}
              </div>
              <div className="text-sm text-gray-500">per night</div>
              <div className="text-xs text-gray-400">
                $
                {(
                  Number.parseFloat(data.offers[0].price.toString()) *
                  calculateNights()
                ).toFixed(2)}{" "}
                total
              </div>
            </div>
          </div>

          {/* Amenities */}
          {/* <div className="flex flex-wrap gap-2 mb-4">
            {data.amenities.slice(0, 4).map((amenity, index) => (
              <Badge
                key={index}
                variant="outline"
                className="flex items-center gap-1"
              >
                {getAmenityIcon(amenity)}
                <span className="text-xs">{amenity}</span>
              </Badge>
            ))}
            {hotel.amenities.length > 4 && (
              <Badge variant="secondary">
                +{hotel.amenities.length - 4} more
              </Badge>
            )}
          </div> */}

          {/* Sentiment Ratings */}
          {/* <div className="space-y-3 mb-4">
            <h4 className="font-medium text-gray-900 text-sm flex items-center gap-2">
              Guest Ratings
              <Badge variant="outline" className="text-xs">
                Based on {data.reviewCount} reviews
              </Badge>
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(hotel.sentiments)
                .slice(0, 6)
                .map(([key, value]) => (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">
                        {sentimentLabels[key as keyof typeof sentimentLabels]}
                      </span>
                      <span className="text-xs font-semibold text-gray-900">
                        {value}%
                      </span>
                    </div>
                    <Progress value={value} className="h-1.5" />
                  </div>
                ))}
            </div>
          </div> */}

          <Separator className="my-4" />

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                <span>{data.offers[0].bedType}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>
                  {data.offers[0].guests?.adults +
                    (data.offers[0].guests?.children ?? 0)}{" "}
                  Guests
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{data.offers[0].cancellationPolicy}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Link to={`/hotel-results/${data.id}`} state={{ hotel: data }}>
                <Button className="px-6 flex items-center gap-1">
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
