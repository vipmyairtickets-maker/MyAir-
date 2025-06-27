import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Hotel } from "@/types/hotel/hotel.type";
import {
  ArrowLeft,
  Bed,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Star,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";

const HotelDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const data = location.state?.hotel as Hotel;

  if (!data) {
    return <div>No hotel data passed. Please go back and try again.</div>;
  }

  useEffect(() => {
    if (!data) {
      navigate(-1);
    }
  }, [data]);

  return (
    <div className="mx-auto max-w-7xl">
      {/*Header*/}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Results
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {data.name}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex">
                    {Array.from(
                      { length: Math.floor(data.googleRating ?? 0) },
                      (_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      )
                    )}
                  </div>
                  <span className="font-semibold">{data.googleRating}</span>
                  <span className="text-gray-500">
                    {/* ({mockHotel.reviewCount} reviews) */}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="overflow-hidden">
              <div className="relative">
                <img
                  src="/placeholder.svg"
                  alt={data.name}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2"
                  //   onClick={prevImage}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2"
                  //   onClick={nextImage}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <div className="absolute bottom-4 right-4">
                  <Badge className="bg-black/50 text-white">
                    <Camera className="w-4 h-4 mr-1" />
                    {/* {currentImageIndex + 1} / {mockHotel.images.length} */}
                  </Badge>
                </div>
              </div>
            </Card>
          </div>

          {/* Date Selection */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Selected params</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-600" />
                    <span className="text-sm">Check In</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {data.offers[0].checkIn}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-600" />
                    <span className="text-sm">Check Out</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {data.offers[0].checkOut}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-600" />
                    <span className="text-sm">Guests</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {data.offers[0].guests.adults +
                      (data.offers[0].guests.children ?? 0)}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bed className="w-4 h-4 text-gray-600" />
                    <span className="text-sm">Beds</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {data.offers[0].beds}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
