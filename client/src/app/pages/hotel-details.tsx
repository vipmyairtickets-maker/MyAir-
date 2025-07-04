import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Bed,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Heart,
  MapPin,
  Share2,
  Star,
  Users,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Waves,
  UtensilsCrossed,
  Shield,
  Clock,
  Info,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useGetHotelPricingQuery } from "../api/hotelApi";
import Spiner from "@/components/spiner";

const HotelDetails = () => {
  const navigate = useNavigate();
  const { offerId } = useParams<{ offerId: string }>();

  if (!offerId) {
    navigate("/not-found");
    return null;
  }
  const { data, isLoading } = useGetHotelPricingQuery({ offerId });

  if (isLoading) {
    return <Spiner message="Loading..." />;
  }

  if (!data) return null;

  const primaryOffer = data.offers[0];

  const getAmenityIcon = (amenity: string) => {
    const amenityLower = amenity.toLowerCase();
    if (amenityLower.includes("wifi") || amenityLower.includes("internet"))
      return <Wifi className="w-4 h-4" />;
    if (amenityLower.includes("parking") || amenityLower.includes("garage"))
      return <Car className="w-4 h-4" />;
    if (
      amenityLower.includes("breakfast") ||
      amenityLower.includes("restaurant")
    )
      return <Coffee className="w-4 h-4" />;
    if (amenityLower.includes("gym") || amenityLower.includes("fitness"))
      return <Dumbbell className="w-4 h-4" />;
    if (amenityLower.includes("pool") || amenityLower.includes("spa"))
      return <Waves className="w-4 h-4" />;
    if (amenityLower.includes("dining") || amenityLower.includes("bar"))
      return <UtensilsCrossed className="w-4 h-4" />;
    return <Shield className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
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
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{data.cityCode}</span>
                  {data.googleRating && (
                    <>
                      <Separator orientation="vertical" className="h-4" />
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-sm">
                          {data.googleRating}
                        </span>
                      </div>
                    </>
                  )}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="overflow-hidden">
              <div className="relative">
                <img
                  src={
                    data.googlePhoto || "/placeholder.svg?height=400&width=800"
                  }
                  alt={data.name}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* Room Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bed className="w-5 h-5" />
                  Room Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-lg">
                      {primaryOffer.roomType}
                    </h4>
                    <p className="text-gray-600">
                      {primaryOffer.roomDescription}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Bed className="w-4 h-4" />
                        {primaryOffer.roomBeds} {primaryOffer.roomBedType}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {primaryOffer.guestsAdults} Adults
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Badge variant="secondary" className="text-xs">
                      {primaryOffer.roomCategory}
                    </Badge>
                    <div className="text-sm text-gray-600">
                      <p>
                        <strong>Rate Code:</strong> {primaryOffer.rateCode}
                      </p>
                      <p>
                        <strong>Rate Family:</strong>{" "}
                        {primaryOffer.rateFamilyType}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            {data.amenities && data.amenities.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Hotel Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {data.amenities.map((amenity, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-sm"
                      >
                        {getAmenityIcon(amenity)}
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Policies */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  Policies & Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Cancellation Policy
                    </h4>
                    {primaryOffer.policiesCancellations.map((policy, index) => (
                      <div key={index} className="text-sm text-gray-600 mb-1">
                        <span className="font-medium">
                          {policy.policyType}:
                        </span>{" "}
                        {policy.deadline}
                      </div>
                    ))}
                    <p className="text-sm text-gray-600 mt-2">
                      <strong>Refund:</strong>{" "}
                      {primaryOffer.policiesRefundableCancellationRefund}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Payment & Guarantee
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Payment Type:</strong>{" "}
                      {primaryOffer.policiesPaymentType}
                    </p>
                    {primaryOffer.guaranteeAcceptedCreditCards && (
                      <div className="text-sm text-gray-600">
                        <strong>Accepted Cards:</strong>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {primaryOffer.guaranteeAcceptedCreditCards.map(
                            (card, index) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="text-xs"
                              >
                                {card}
                              </Badge>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {primaryOffer.lengthOfStayMin && (
                  <div className="pt-4 border-t">
                    <p className="text-sm text-gray-600">
                      <strong>Length of Stay:</strong>{" "}
                      {primaryOffer.lengthOfStayMin} -{" "}
                      {primaryOffer.lengthOfStayMax} nights
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div className="sticky top-24 space-y-6">
            {/* Booking Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-medium">Check In</span>
                    </div>
                    <span className="text-sm font-semibold">
                      {new Date(primaryOffer.checkInDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-medium">Check Out</span>
                    </div>
                    <span className="text-sm font-semibold">
                      {new Date(primaryOffer.checkOutDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-medium">Guests</span>
                    </div>
                    <span className="text-sm font-semibold">
                      {primaryOffer.guestsAdults} Adults
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-medium">Room</span>
                    </div>
                    <span className="text-sm font-semibold">
                      {primaryOffer.roomBeds} {primaryOffer.roomBedType}
                    </span>
                  </div>
                </div>

                <Separator />

                {/* Pricing */}
                <div className="space-y-2">
                  {primaryOffer.priceBase && (
                    <div className="flex justify-between text-sm">
                      <span>Base Price</span>
                      <span>
                        {primaryOffer.priceCurrency} {primaryOffer.priceBase}
                      </span>
                    </div>
                  )}
                  {primaryOffer.taxes && primaryOffer.taxes.length > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>Taxes & Fees</span>
                      <span>Included</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Total</span>
                    <span className="text-primary">
                      {primaryOffer.priceCurrency} {primaryOffer.priceTotal}
                    </span>
                  </div>
                  {primaryOffer.priceAverage && (
                    <p className="text-xs text-gray-500 text-center">
                      Avg. {primaryOffer.priceCurrency}{" "}
                      {primaryOffer.priceAverage} per night
                    </p>
                  )}
                </div>

                <Button className="w-full" size="lg">
                  Book Now
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  Free cancellation until{" "}
                  {primaryOffer.policiesCancellations[0]?.deadline}
                </p>
              </CardContent>
            </Card>
            {/* Additional Details */}
            {primaryOffer.additionalDetailsDescriptions && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Additional Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {primaryOffer.additionalDetailsDescriptions.map(
                      (detail, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                          {detail}
                        </li>
                      )
                    )}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
