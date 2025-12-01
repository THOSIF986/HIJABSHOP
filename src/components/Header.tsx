import { ShoppingCart, Menu, ChevronDown, X } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { useState } from 'react';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onAdminClick?: () => void;
  onNavigate?: (page: string) => void;
  onUserLoginClick?: () => void;
  currentUser?: { email: string; name: string; role?: 'user' | 'admin' } | null;
}

export default function Header({ cartItemCount, onCartClick, onAdminClick, onNavigate, onUserLoginClick, currentUser }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'BH OFFERS', href: '/offers' },
    { name: 'DEAL OF THE DAY', href: '/deal-of-day' },
    { name: 'NEW ARRIVALS', href: '/new-arrivals' },
    { name: 'HIJABS', href: '#', hasDropdown: true },
    { name: 'GIFT HAMPERS', href: '/gift-hampers' },
    { name: 'CUSTOM DESIGN', href: '/custom-design' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Top Banner */}
      <div className="bg-gray-800 text-white text-center py-2 px-4 text-sm">
        Loved by 100,000+ women ♡
      </div>

      {/* Main Header */}
      <div className="border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Left Side - Logo */}
            <button 
              onClick={() => onNavigate?.('/')}
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <div className="text-left">
                <h1 className="text-2xl tracking-widest whitespace-nowrap">BUSHRA HIJABS</h1>
                <p className="text-xs text-gray-600 tracking-wider mt-0.5 whitespace-nowrap">INDIA'S PREMIUM HIJAB BRAND</p>
              </div>
            </button>

            {/* Right Side - User & Cart */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => {
                  if (!currentUser) {
                    onUserLoginClick?.();
                  } else if (currentUser.role === 'admin') {
                    // Navigate to admin dashboard
                    window.location.hash = 'admin';
                    onNavigate?.('/admin');
                  } else {
                    // Navigate to user account
                    onNavigate?.('/my-account');
                  }
                }}
                className="hidden md:block text-sm tracking-wide hover:text-gray-600 transition-colors"
              >
                {currentUser ? 'MY ACCOUNT' : 'LOGIN / SIGN IN'}
              </button>
              <div className="h-4 w-px bg-gray-300 hidden md:block"></div>
              <button 
                onClick={onCartClick}
                className="text-sm tracking-wide hover:text-pink-600 transition-colors flex items-center gap-1.5"
              >
                <ShoppingCart className="h-4 w-4 text-pink-600" />
                <span className="text-pink-600 font-medium">CART</span>
                {cartItemCount > 0 && (
                  <span className="text-pink-600 font-medium">({cartItemCount})</span>
                )}
              </button>
            </div>

            {/* Mobile Menu - Positioned absolute for mobile only */}
            <div className="absolute left-4 lg:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <div className="flex items-center justify-between mb-8">
                  <h2>Menu</h2>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="py-2 hover:text-gray-600 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="hidden lg:block border-b bg-white">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-center gap-8 py-3">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.name === 'HIJABS' ? (
                  <div className="relative">
                    <button className="text-sm tracking-wide hover:text-gray-600 transition-colors flex items-center gap-1">
                      {link.name}
                      <ChevronDown className="h-3 w-3" />
                    </button>
                    
                    {/* Hijabs Mega Menu */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white shadow-2xl border rounded-lg w-[900px]">
                        {/* HIJABS Header */}
                        <div className="bg-gray-800 text-white text-center py-2 text-sm tracking-wide">
                          HIJABS
                        </div>
                        
                        <div className="p-8">
                          {/* Main Categories Grid */}
                          <div className="grid grid-cols-6 gap-8 mb-8">
                            {/* COTTON - Airelle Cotton */}
                            <div>
                              <h3 className="text-sm mb-3 tracking-wide font-semibold">COTTON</h3>
                              <p className="text-xs text-gray-500 mb-2 italic">Airelle Cotton</p>
                              <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Texture Cotton</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Premium Cotton</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Pure Cotton Hijabs</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Crinkled Cotton Hijabs</a></li>
                              </ul>
                            </div>

                            {/* GEORGETTE - Azel Georgette */}
                            <div>
                              <h3 className="text-sm mb-3 tracking-wide font-semibold">GEORGETTE</h3>
                              <p className="text-xs text-gray-500 mb-2 italic">Azel Georgette</p>
                              <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Bushrah Classic Georgette</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Lureva Luxe Georgette</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Tiedye Print Georgette</a></li>
                              </ul>
                            </div>

                            {/* JERSEY - Modesta Fit */}
                            <div>
                              <h3 className="text-sm mb-3 tracking-wide font-semibold">JERSEY</h3>
                              <p className="text-xs text-gray-500 mb-2 italic">Modesta Fit</p>
                              <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Textured Jersey</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Aura Flex</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Easelyn Collection</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Ribbed Jersey</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Jersey Luxe Drapes</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Luxe Ease</a></li>
                              </ul>
                            </div>

                            {/* PARTY WEAR - Premium Collection */}
                            <div>
                              <h3 className="text-sm mb-3 tracking-wide font-semibold">PARTY WEAR</h3>
                              <p className="text-xs text-gray-500 mb-2 italic">Premium Collection</p>
                              <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Noor Velvet</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Shimmer Hijabs</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Elysia Glam</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Luxury Hijabs</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Dazzura Hijabs</a></li>
                              </ul>
                            </div>

                            {/* CHIFFON - Lumee Chiffon */}
                            <div>
                              <h3 className="text-sm mb-3 tracking-wide font-semibold">CHIFFON</h3>
                              <p className="text-xs text-gray-500 mb-2 italic">Lumee Chiffon</p>
                              <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Basic Chiffon</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Feathra Flow</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Etolie Chiffon</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Aviya Chiffon</a></li>
                              </ul>
                            </div>

                            {/* SATIN - Silvera Satin */}
                            <div>
                              <h3 className="text-sm mb-3 tracking-wide font-semibold">SATIN</h3>
                              <p className="text-xs text-gray-500 mb-2 italic">Silvera Satin</p>
                              <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Aurielle Satin</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Silk Satin</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Muna Satin</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Miraya Luxe</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">Opulenza Satin</a></li>
                              </ul>
                            </div>
                          </div>

                          {/* LBH INSTANT Section */}
                          <div className="border-t pt-6">
                            <h3 className="text-sm mb-3 tracking-wide font-semibold">LBH INSTANT</h3>
                            <div className="flex gap-6">
                              <a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">ALL HIJABS</a>
                              <a href="#" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">INSTANT HIJAB</a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : link.hasDropdown ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="text-sm tracking-wide hover:text-gray-600 transition-colors flex items-center gap-1">
                        {link.name}
                        <ChevronDown className="h-3 w-3" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem>Option 1</DropdownMenuItem>
                      <DropdownMenuItem>Option 2</DropdownMenuItem>
                      <DropdownMenuItem>Option 3</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <button
                    onClick={() => onNavigate?.(link.href)}
                    className="text-sm tracking-wide hover:text-gray-600 transition-colors"
                  >
                    {link.name}
                  </button>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Promotional Banner - Below Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3 text-xs tracking-wide text-gray-600">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              COD Available
            </span>
            <span className="flex items-center gap-1.5 font-medium text-gray-800">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
              Free prepaid shipping on orders above Rs. 798
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Easy 7-day returns
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
