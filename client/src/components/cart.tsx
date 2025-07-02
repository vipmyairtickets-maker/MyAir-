import { useState } from "react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Badge, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface CartProps {
  isMobile?: boolean;
}

const Cart = ({ isMobile = false }: CartProps) => {
  const { cartItems, removeFromCart, cartCount, clearCart } = useCart();
  const [isCartSheetOpen, setIsCartSheetOpen] = useState(false);

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
  };

  const calculateTotalPrice = () => {
    return cartItems
      .reduce((total, item) => {
        const price = Number.parseFloat(item.price);
        return total + (isNaN(price) ? 0 : price);
      }, 0)
      .toFixed(2);
  };

  return (
    <Sheet open={isCartSheetOpen} onOpenChange={setIsCartSheetOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={`relative text-white hover:bg-white/10 backdrop-blur-sm ${
            !isMobile ? "border border-white/20 hover:border-white/30" : ""
          }`}
        >
          <ShoppingCart className={`${isMobile ? "h-5 w-5" : "h-4 w-4"}`} />
          {cartCount > 0 && (
            <Badge
              className={`absolute ${
                isMobile ? "-top-1 -right-1 h-4 w-4" : "-top-2 -right-2 h-5 w-5"
              } rounded-full p-0 flex items-center justify-center text-xs bg-red-500 hover:bg-red-600 ${
                isMobile ? "border border-white" : "border-2 border-white"
              }`}
            >
              {cartCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className={`w-[350px] sm:w-[450px] flex flex-col bg-white`}
      >
        <SheetHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-purple-600" />
              <span className="hidden sm:inline">Your Cart</span>
              <span className="sm:hidden">Cart</span>
              {cartCount > 0 && (
                <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">
                  {cartCount}
                </Badge>
              )}
            </SheetTitle>
            {cartCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <span className="hidden sm:inline">Clear All</span>
                <span className="sm:hidden">Clear</span>
              </Button>
            )}
          </div>
        </SheetHeader>

        <Separator />

        {cartCount === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-4">
              <ShoppingCart className="w-8 h-8 sm:w-10 sm:h-10 text-purple-500" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2 hidden sm:block">
              Your cart is empty
            </h3>
            <p className="text-gray-600 mb-4 sm:hidden">Your cart is empty</p>
            <p className="text-gray-500 mb-6 hidden sm:block">
              Start adding some great deals to get started!
            </p>
            <Button
              onClick={() => setIsCartSheetOpen(false)}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6 sm:-mx-6 sm:px-6">
              <div className="space-y-3 sm:space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 sm:gap-4 p-3 sm:p-4 border rounded-lg bg-gradient-to-r from-purple-50/30 to-blue-50/30 sm:from-purple-50/50 sm:to-blue-50/50 hover:from-purple-50 hover:to-blue-50 transition-all duration-200"
                  >
                    {item.type === "hotel" && item.details?.imageUrl && (
                      <img
                        src={item.details.imageUrl || "/placeholder.svg"}
                        alt={item.name}
                        className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-md flex-shrink-0 ring-1 ring-purple-200"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm sm:text-base text-gray-900 truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1">
                        {item.type === "hotel"
                          ? `${item.details?.cityCode} | ${
                              item.details?.checkInDate
                            }${
                              window.innerWidth >= 640
                                ? ` - ${item.details?.checkOutDate}`
                                : ""
                            }`
                          : "Flight details..."}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-semibold text-purple-700 text-sm sm:text-base">
                          ${item.price}{" "}
                          <span className="hidden sm:inline">
                            {item.currency}
                          </span>
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 h-6 w-6 sm:h-8 sm:w-8"
                        >
                          <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="space-y-3 sm:space-y-4 pt-4 border-t">
              <div className="flex items-center justify-between text-base sm:text-lg font-semibold">
                <span className="text-gray-900">Total:</span>
                <span className="text-purple-700">
                  ${calculateTotalPrice()}{" "}
                  <span className="hidden sm:inline">USD</span>
                </span>
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white h-10 sm:h-12 font-medium shadow-lg hover:shadow-xl transition-all duration-200">
                <span className="hidden sm:inline">Proceed to Checkout</span>
                <span className="sm:hidden">Checkout</span>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default Cart;
