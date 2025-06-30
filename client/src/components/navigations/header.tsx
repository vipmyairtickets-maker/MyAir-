import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingCart, Trash2 } from "lucide-react";
import SignInModal from "@/components/modals/SignInModal";
import SignUpModal from "@/components/modals/SignUpModal";
import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

import { useCart } from "@/context/CartContext";

const Header = () => {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [isCartSheetOpen, setIsCartSheetOpen] = useState(false);

  const { cartItems, removeFromCart, cartCount, clearCart } = useCart();

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
  };

  const calculateTotalPrice = () => {
    return cartItems
      .reduce((total, item) => {
        const price = parseFloat(item.price);
        return total + (isNaN(price) ? 0 : price);
      }, 0)
      .toFixed(2);
  };

  return (
    <header className="shadow bg-gradient-to-r from-purple-700/90 to-blue-600/90 sticky top-0 z-50 text-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <img className="max-h-16" src="/mainlogo.png" alt="Logo" />
        </Link>

        <nav className="hidden md:flex gap-6 font-medium items-center">
          <Link to="/" className="hover:text-white/30 transition-colors">
            Home
          </Link>
          <Link
            to="/countries"
            className="hover:text-white/30 transition-colors"
          >
            Explore
          </Link>
          <Link to="/support" className="hover:text-white/30 transition-colors">
            Support
          </Link>
        </nav>

        <div className="hidden md:flex gap-4 items-center">
          <button
            onClick={() => setShowSignIn(true)}
            className="hover:underline text-white transition-colors"
          >
            Sign in
          </button>
          <Button
            variant="outline"
            className="text-purple-700 bg-white hover:bg-gray-100 transition-colors"
            onClick={() => setShowSignUp(true)}
          >
            Create Account
          </Button>

          <Sheet open={isCartSheetOpen} onOpenChange={setIsCartSheetOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="relative text-white hover:bg-white/10 p-2"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[350px] sm:w-[450px] flex flex-col bg-white text-gray-900"
            >
              <SheetHeader>
                <SheetTitle className="flex justify-between items-center text-gray-900">
                  Your Cart ({cartCount})
                  {cartCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearCart}
                      className="text-red-500 hover:bg-red-50 hover:text-red-700"
                    >
                      Clear All
                    </Button>
                  )}
                </SheetTitle>
              </SheetHeader>
              <Separator className="my-4 bg-gray-200" />

              {cartCount === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <ShoppingCart className="w-16 h-16 mb-4" />
                  <p className="text-lg">Your cart is empty.</p>
                  <p className="text-sm">Start adding some great deals!</p>
                </div>
              ) : (
                <>
                  <ScrollArea className="flex-1 pr-4">
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center space-x-4 p-3 border rounded-lg bg-gray-50"
                        >
                          {item.type === "hotel" && item.details?.imageUrl && (
                            <img
                              src={item.details.imageUrl}
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded-md flex-shrink-0"
                            />
                          )}
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 line-clamp-1">
                              {item.name}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {item.type === "hotel"
                                ? `Hotel in ${item.details.cityCode} | ${item.details.checkInDate} - ${item.details.checkOutDate}`
                                : "Flight details..."}
                            </p>
                            <p className="font-bold text-md text-purple-700 mt-1">
                              ${item.price} {item.currency}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:bg-red-50 hover:text-red-700 p-2"
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                  <Separator className="my-4 bg-gray-200" />
                  <div className="flex justify-between items-center text-lg font-bold text-gray-900 px-2">
                    <span>Total:</span>
                    <span>${calculateTotalPrice()} USD</span>
                  </div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white">
                    Proceed to Checkout
                  </Button>
                </>
              )}
            </SheetContent>
          </Sheet>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <Sheet open={isCartSheetOpen} onOpenChange={setIsCartSheetOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="relative text-white hover:bg-white/10 p-2"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[350px] sm:w-[450px] flex flex-col bg-white text-gray-900"
            >
              <SheetHeader>
                <SheetTitle className="flex justify-between items-center text-gray-900">
                  Your Cart ({cartCount})
                  {cartCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearCart}
                      className="text-red-500 hover:bg-red-50 hover:text-red-700"
                    >
                      Clear All
                    </Button>
                  )}
                </SheetTitle>
              </SheetHeader>
              <Separator className="my-4 bg-gray-200" />

              {cartCount === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <ShoppingCart className="w-16 h-16 mb-4" />
                  <p className="text-lg">Your cart is empty.</p>
                  <p className="text-sm">Start adding some great deals!</p>
                </div>
              ) : (
                <>
                  <ScrollArea className="flex-1 pr-4">
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center space-x-4 p-3 border rounded-lg bg-gray-50"
                        >
                          {item.type === "hotel" && item.details?.imageUrl && (
                            <img
                              src={item.details.imageUrl}
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded-md flex-shrink-0"
                            />
                          )}
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 line-clamp-1">
                              {item.name}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {item.type === "hotel"
                                ? `Hotel in ${item.details.cityCode} | ${item.details.checkInDate} - ${item.details.checkOutDate}`
                                : "Flight details..."}
                            </p>
                            <p className="font-bold text-md text-purple-700 mt-1">
                              ${item.price} {item.currency}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:bg-red-50 hover:text-red-700 p-2"
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                  <Separator className="my-4 bg-gray-200" />
                  <div className="flex justify-between items-center text-lg font-bold text-gray-900 px-2">
                    <span>Total:</span>
                    <span>${calculateTotalPrice()} USD</span>
                  </div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white">
                    Proceed to Checkout
                  </Button>
                </>
              )}
            </SheetContent>
          </Sheet>

          <button
            className="md:hidden p-2 rounded-md hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden bg-white text-gray-900 transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100 py-4 px-4" : "max-h-0 opacity-0 px-4"
        }`}
      >
        <nav className="flex flex-col gap-3 font-medium">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-blue-600 transition-colors"
          >
            Home
          </Link>
          <Link
            to="/countries"
            onClick={() => setMenuOpen(false)}
            className="hover:text-blue-600 transition-colors"
          >
            Explore
          </Link>
          <Link
            to="/support"
            onClick={() => setMenuOpen(false)}
            className="hover:text-blue-600 transition-colors"
          >
            Support
          </Link>
          <Link
            to="/hotels"
            onClick={() => setMenuOpen(false)}
            className="hover:text-blue-600 transition-colors"
          >
            Hotels
          </Link>
          <button
            onClick={() => {
              setMenuOpen(false);
              setShowSignIn(true);
            }}
            className="text-left hover:text-blue-600 transition-colors"
          >
            Sign in
          </button>
          <Button
            onClick={() => {
              setMenuOpen(false);
              setShowSignUp(true);
            }}
            className="bg-black text-white hover:bg-gray-800 transition-colors"
          >
            Create account
          </Button>
        </nav>
      </div>

      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
      <SignUpModal isOpen={showSignUp} onClose={() => setShowSignUp(false)} />
    </header>
  );
};

export default Header;
