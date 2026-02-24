"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  X,
  Columns2,
  Columns3,
  Grid2x2,
  Instagram,
  Twitter,
  Loader2,
  Menu,
  ArrowDown,
  Truck,
  RefreshCw,
  ShieldCheck,
  Gift,
  Mail,
  Check,
} from "lucide-react";

const products = [
  {
    id: 1,
    brand: "ATELIER ESSENTIALS",
    name: "Oversized Wool Blend Coat",
    price: 295,
    image:
      "https://images.unsplash.com/photo-1652473291473-440ca687f82e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU2NzV8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#1A1A1A", "#8B7355", "#C4B5A0"],
    badge: "NEW",
    badgeColor: "bg-charcoal",
  },
  {
    id: 2,
    brand: "ATELIER ESSENTIALS",
    name: "Cashmere V-Neck Sweater",
    price: 185,
    image:
      "https://images.unsplash.com/photo-1609137843060-5cb0cd684b76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU2OTN8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#E8D5C4", "#1A1A1A"],
    badge: "BESTSELLER",
    badgeColor: "bg-accent",
  },
  {
    id: 3,
    brand: "ATELIER ESSENTIALS",
    name: "Wide Leg Trousers",
    price: 165,
    image:
      "https://images.unsplash.com/photo-1678520400853-8dff41ade33d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU3Mzh8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#1A1A1A", "#F5F0EB", "#6B6B6B"],
    badge: "SUSTAINABLE",
    badgeColor: "bg-[#5B7B5E]",
  },
  {
    id: 4,
    brand: "ATELIER STUDIO",
    name: "Silk Midi Skirt",
    price: 225,
    image:
      "https://images.unsplash.com/photo-1756483510882-55bc1249642d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU3NTB8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#D4C5B0", "#1A1A1A"],
    badge: "TRENDING",
    badgeColor: "bg-[#C4A882]",
  },
  {
    id: 5,
    brand: "ATELIER STUDIO",
    name: "Tailored Blazer",
    price: 385,
    image:
      "https://images.unsplash.com/photo-1703268641972-f5186a9b17c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU3NjN8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#1A1A1A", "#D4C5B0"],
    badge: "NEW",
    badgeColor: "bg-charcoal",
  },
  {
    id: 6,
    brand: "ATELIER ESSENTIALS",
    name: "Knit Turtleneck",
    price: 155,
    image:
      "https://images.unsplash.com/photo-1687275166011-5f5b7af0d568?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU3ODh8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#F5F0EB", "#8B7355", "#1A1A1A"],
    badge: "BESTSELLER",
    badgeColor: "bg-accent",
  },
  {
    id: 7,
    brand: "ATELIER STUDIO",
    name: "Pleated Midi Dress",
    price: 275,
    salePrice: 193,
    image:
      "https://images.unsplash.com/photo-1687756520306-ecad3c92fc46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU4MDJ8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#1A1A1A", "#8B7355"],
    badge: "SALE -30%",
    badgeColor: "bg-sale-red",
  },
  {
    id: 8,
    brand: "ATELIER ESSENTIALS",
    name: "Linen Button-Down Shirt",
    price: 145,
    image:
      "https://images.unsplash.com/photo-1656908614252-28364f07385f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU4MTd8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#FFFFFF", "#E8D5C4", "#87CEEB"],
    badge: "SUSTAINABLE",
    badgeColor: "bg-[#5B7B5E]",
  },
  {
    id: 9,
    brand: "ATELIER STUDIO",
    name: "Cropped Leather Jacket",
    price: 495,
    image:
      "https://images.unsplash.com/photo-1770645295712-2fe02beda50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU4Mjl8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#1A1A1A", "#8B4513"],
    badge: "TRENDING",
    badgeColor: "bg-[#C4A882]",
  },
  {
    id: 10,
    brand: "ATELIER ESSENTIALS",
    name: "Wool Pencil Skirt",
    price: 175,
    image:
      "https://images.unsplash.com/photo-1713045424389-77a0c2a611bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU4NDB8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#6B6B6B", "#1A1A1A"],
    badge: "BESTSELLER",
    badgeColor: "bg-accent",
  },
  {
    id: 11,
    brand: "ATELIER ESSENTIALS",
    name: "Relaxed Cotton Tee",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1527481790178-35cbe6efa44a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU4NTJ8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#FFFFFF", "#1A1A1A", "#C4B5A0"],
    badge: "TRENDING",
    badgeColor: "bg-[#C4A882]",
  },
  {
    id: 12,
    brand: "ATELIER DENIM",
    name: "High-Waist Denim",
    price: 195,
    image:
      "https://images.unsplash.com/photo-1598886221209-99421ca9452e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU4NjV8&ixlib=rb-4.1.0&q=80&w=1080",
    colors: ["#4A6FA5", "#1A1A1A"],
    badge: "NEW",
    badgeColor: "bg-charcoal",
  },
];

const sizes = ["XS", "S", "M", "L", "XL"];

const filterCategories = [
  {
    id: "category",
    label: "Category",
    options: ["Coats & Jackets", "Knitwear", "Trousers", "Skirts", "Dresses", "Tops", "Denim"],
  },
  {
    id: "size",
    label: "Size",
    options: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "color",
    label: "Color",
    options: ["Black", "White", "Brown", "Beige", "Grey", "Blue", "Red"],
  },
  {
    id: "price",
    label: "Price",
    options: ["Under $100", "$100 – $200", "$200 – $300", "$300 – $500", "Over $500"],
  },
  {
    id: "brand",
    label: "Brand",
    options: ["ATELIER ESSENTIALS", "ATELIER STUDIO", "ATELIER DENIM"],
  },
];

const colorSwatches: Record<string, string> = {
  Black: "#1A1A1A",
  White: "#FFFFFF",
  Brown: "#8B7355",
  Beige: "#D4C5B0",
  Grey: "#6B6B6B",
  Blue: "#4A6FA5",
  Red: "#C4392B",
};

function FilterPanel({
  isOpen,
  onClose,
  activeFilters,
  onToggleFilter,
  onClearAll,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeFilters: Record<string, Set<string>>;
  onToggleFilter: (category: string, value: string) => void;
  onClearAll: () => void;
}) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(filterCategories.map((c) => c.id))
  );

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const totalActive = Object.values(activeFilters).reduce(
    (sum, s) => sum + s.size,
    0
  );

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-[60] transition-opacity"
          onClick={onClose}
        />
      )}
      <div
        className={`fixed top-0 left-0 h-full w-[340px] bg-white z-[70] shadow-2xl transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-border">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-4 h-4 text-charcoal" />
            <span className="text-sm font-medium tracking-wider text-charcoal">
              FILTERS
            </span>
            {totalActive > 0 && (
              <span className="w-5 h-5 rounded-full bg-accent text-white text-[10px] flex items-center justify-center">
                {totalActive}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-light hover:text-charcoal transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filterCategories.map((cat) => {
            const isExpanded = expandedSections.has(cat.id);
            const selected = activeFilters[cat.id] || new Set();
            return (
              <div key={cat.id} className="border-b border-gray-border">
                <button
                  onClick={() => toggleSection(cat.id)}
                  className="w-full flex items-center justify-between px-6 py-4"
                >
                  <span className="text-[13px] font-medium tracking-wider text-charcoal">
                    {cat.label.toUpperCase()}
                    {selected.size > 0 && (
                      <span className="ml-2 text-accent font-normal">
                        ({selected.size})
                      </span>
                    )}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-light" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-light" />
                  )}
                </button>
                {isExpanded && (
                  <div className="px-6 pb-4 space-y-1">
                    {cat.id === "color" ? (
                      <div className="flex flex-wrap gap-2.5">
                        {cat.options.map((opt) => {
                          const isActive = selected.has(opt);
                          const swatch = colorSwatches[opt];
                          return (
                            <button
                              key={opt}
                              onClick={() => onToggleFilter(cat.id, opt)}
                              className="flex flex-col items-center gap-1.5"
                              title={opt}
                            >
                              <span
                                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                                  isActive
                                    ? "border-accent scale-110"
                                    : "border-gray-200 hover:border-gray-400"
                                }`}
                                style={{ backgroundColor: swatch }}
                              >
                                {isActive && (
                                  <Check
                                    className={`w-3.5 h-3.5 ${
                                      opt === "White" || opt === "Beige"
                                        ? "text-charcoal"
                                        : "text-white"
                                    }`}
                                  />
                                )}
                              </span>
                              <span className="text-[10px] text-gray-mid">
                                {opt}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      cat.options.map((opt) => {
                        const isActive = selected.has(opt);
                        return (
                          <button
                            key={opt}
                            onClick={() => onToggleFilter(cat.id, opt)}
                            className="flex items-center gap-3 w-full py-1.5 group"
                          >
                            <span
                              className={`w-4 h-4 border flex items-center justify-center transition-all ${
                                isActive
                                  ? "border-accent bg-accent"
                                  : "border-gray-300 group-hover:border-gray-400"
                              }`}
                            >
                              {isActive && (
                                <Check className="w-3 h-3 text-white" />
                              )}
                            </span>
                            <span
                              className={`text-[13px] transition-colors ${
                                isActive ? "text-charcoal font-medium" : "text-gray-mid"
                              }`}
                            >
                              {opt}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="border-t border-gray-border px-6 py-4 flex gap-3">
          <button
            onClick={onClearAll}
            className="flex-1 h-11 border border-gray-border text-[12px] font-medium tracking-wider text-charcoal hover:bg-warm-tan transition-colors"
          >
            CLEAR ALL
          </button>
          <button
            onClick={onClose}
            className="flex-1 h-11 bg-charcoal text-white text-[12px] font-medium tracking-wider hover:bg-accent transition-colors"
          >
            APPLY ({totalActive})
          </button>
        </div>
      </div>
    </>
  );
}

function DiamondDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-3">
      <div className="w-20 h-px bg-gradient-to-r from-transparent to-[#C4A882]" />
      <span className="text-xs text-[#C4A882]">✦</span>
      <div className="w-20 h-px bg-gradient-to-r from-[#C4A882] to-transparent" />
    </div>
  );
}

function ProductCard({
  product,
  index,
  wishlist,
  onToggleWishlist,
}: {
  product: (typeof products)[0];
  index: number;
  wishlist: Set<number>;
  onToggleWishlist: (id: number) => void;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 50);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  const isWished = wishlist.has(product.id);

  return (
    <div
      ref={cardRef}
      className={`group ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-warm-tan">
        <Image
          src={product.image}
          alt={product.name}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />

        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-medium tracking-wider text-white ${product.badgeColor}`}
          >
            {product.badge}
          </span>
        )}

        <button
          onClick={() => onToggleWishlist(product.id)}
          className={`absolute top-3 right-3 transition-opacity duration-300 ${
            isWished ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <Heart
            className={`w-5 h-5 ${
              isWished
                ? "fill-sale-red text-sale-red"
                : "text-white drop-shadow-md"
            }`}
          />
        </button>

        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <div className="bg-charcoal/80 backdrop-blur-sm px-4 py-3 flex items-center justify-between">
            <span className="text-white text-[10px] font-medium tracking-[0.15em]">
              QUICK ADD
            </span>
            <div className="flex gap-2.5">
              {sizes.map((s) => (
                <button
                  key={s}
                  className="text-white/60 hover:text-white text-[10px] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-3.5 space-y-1.5">
        <p className="text-[10px] tracking-[0.2em] text-gray-light uppercase">
          {product.brand}
        </p>
        <h3 className="text-sm font-medium text-charcoal">{product.name}</h3>
        <div className="flex gap-1.5 py-1">
          {product.colors.map((c, i) => (
            <span
              key={i}
              className="w-2.5 h-2.5 rounded-full border border-gray-200"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          {product.salePrice ? (
            <>
              <span className="text-sm text-gray-light line-through">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-sm font-medium text-sale-red">
                ${product.salePrice.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-sm font-medium text-charcoal">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AtelierPLP() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [gridCols, setGridCols] = useState(4);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, Set<string>>>({
    size: new Set(["M"]),
    color: new Set(["Black"]),
  });
  const [loading, setLoading] = useState(false);
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [email, setEmail] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (filterPanelOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [filterPanelOpen]);

  const filterTags = Object.entries(activeFilters).flatMap(([catId, values]) => {
    const cat = filterCategories.find((c) => c.id === catId);
    return Array.from(values).map((v) => ({
      id: `${catId}-${v}`,
      catId,
      value: v,
      label: `${cat?.label ?? catId}: ${v}`,
    }));
  });

  const removeFilterTag = (catId: string, value: string) => {
    setActiveFilters((prev) => {
      const next = { ...prev };
      const s = new Set(next[catId]);
      s.delete(value);
      if (s.size === 0) delete next[catId];
      else next[catId] = s;
      return next;
    });
  };

  const toggleFilter = (catId: string, value: string) => {
    setActiveFilters((prev) => {
      const next = { ...prev };
      const s = new Set(next[catId] || []);
      if (s.has(value)) s.delete(value);
      else s.add(value);
      if (s.size === 0) delete next[catId];
      else next[catId] = s;
      return next;
    });
  };

  const clearAllFilters = () => setActiveFilters({});

  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const gridColsClass =
    gridCols === 2
      ? "grid-cols-2"
      : gridCols === 3
        ? "grid-cols-2 md:grid-cols-3"
        : "grid-cols-2 md:grid-cols-3 xl:grid-cols-4";

  const firstEight = products.slice(0, 8);
  const lastFour = products.slice(8);

  return (
    <div className="min-h-screen bg-warm-white font-sans">
      <FilterPanel
        isOpen={filterPanelOpen}
        onClose={() => setFilterPanelOpen(false)}
        activeFilters={activeFilters}
        onToggleFilter={toggleFilter}
        onClearAll={clearAllFilters}
      />

      {/* Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-charcoal text-white flex items-center justify-between px-6 md:px-14 h-10">
          <div className="flex-1" />
          <p className="text-xs tracking-wider text-center">
            FREE SHIPPING ON ORDERS OVER $150 &nbsp;|&nbsp; NEW ARRIVALS JUST
            DROPPED
          </p>
          <div className="flex-1 flex justify-end">
            <button
              onClick={() => setShowAnnouncement(false)}
              className="text-gray-light hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Navbar */}
      <header
        className={`sticky top-0 z-50 bg-warm-white/90 backdrop-blur-md transition-all duration-300 ${
          scrolled ? "py-2 shadow-sm" : "py-4"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button className="md:hidden">
              <Menu className="w-5 h-5 text-charcoal" />
            </button>
            <nav className="hidden md:flex items-center gap-8">
              {["NEW", "WOMEN", "MEN", "ACCESSORIES"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="relative text-[13px] tracking-[0.1em] text-charcoal hover:text-accent transition-colors after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-charcoal after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link}
                </a>
              ))}
              <a
                href="#"
                className="text-[13px] tracking-[0.1em] text-accent hover:text-accent/80 transition-colors"
              >
                SALE
              </a>
            </nav>
          </div>

          <a
            href="#"
            className="font-serif text-[28px] font-light tracking-[0.3em] text-charcoal"
          >
            ATELIER
          </a>

          <div className="flex items-center gap-5">
            <button className="text-charcoal hover:text-accent transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hidden md:block text-charcoal hover:text-accent transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="hidden md:block text-charcoal hover:text-accent transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="relative text-charcoal hover:text-accent transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-charcoal text-white text-[9px] font-medium rounded-full flex items-center justify-center">
                2
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Gold accent line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-[#C4A882] to-transparent" />

      {/* Breadcrumb + Title */}
      <section className="bg-gradient-to-b from-warm-white to-warm-beige">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-14 md:py-18 text-center">
          <nav className="flex items-center justify-center gap-2 mb-6">
            {["Home", "Women", "All Clothing"].map((item, i, arr) => (
              <span key={item} className="flex items-center gap-2">
                <a
                  href="#"
                  className={`text-[13px] ${
                    i === arr.length - 1
                      ? "text-charcoal"
                      : "text-gray-light hover:underline"
                  }`}
                >
                  {item}
                </a>
                {i < arr.length - 1 && (
                  <span className="text-[13px] text-gray-300">/</span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="font-serif text-[40px] md:text-[52px] font-light text-charcoal tracking-wider">
            Women&apos;s Collection
          </h1>

          {/* Gold diamond divider */}
          <div className="flex items-center justify-center gap-4 my-5">
            <div className="w-[60px] h-px bg-[#C4A882]" />
            <span className="text-[10px] text-[#C4A882]">♦</span>
            <div className="w-[60px] h-px bg-[#C4A882]" />
          </div>

          <p className="text-base text-gray-mid max-w-[600px] mx-auto leading-relaxed">
            Curated essentials for the modern wardrobe. Timeless pieces designed
            to elevate your everyday.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="border-b border-[#D4C5B0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => setFilterPanelOpen(true)}
              className="flex items-center gap-2 px-4 py-2 border border-[#C4A882] text-[13px] font-medium text-accent hover:bg-accent hover:text-white transition-all duration-300"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters
              {filterTags.length > 0 && (
                <span className="w-4.5 h-4.5 rounded-full bg-accent text-white text-[9px] flex items-center justify-center ml-0.5">
                  {filterTags.length}
                </span>
              )}
            </button>
            {filterTags.map((f) => (
              <span
                key={f.id}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-warm-tan rounded-sm text-xs text-charcoal transition-all"
              >
                {f.label}
                <button
                  onClick={() => removeFilterTag(f.catId, f.value)}
                  className="text-gray-light hover:text-charcoal transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {filterTags.length > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-[12px] text-gray-light hover:text-accent underline transition-colors"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-5">
            <span className="text-[13px] text-gray-light hidden sm:block">
              48 Results
            </span>
            <button className="flex items-center gap-1.5 text-[13px] text-charcoal">
              Sort by: Featured
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <div className="hidden md:flex items-center gap-2">
              {[
                { icon: Columns2, cols: 2 },
                { icon: Columns3, cols: 3 },
                { icon: Grid2x2, cols: 4 },
              ].map(({ icon: Icon, cols }) => (
                <button
                  key={cols}
                  onClick={() => setGridCols(cols)}
                  className={`transition-colors ${
                    gridCols === cols ? "text-charcoal" : "text-gray-300"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid - First 8 */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-14 pt-10">
        <div className={`grid ${gridColsClass} gap-x-6 gap-y-10`}>
          {firstEight.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i}
              wishlist={wishlist}
              onToggleWishlist={toggleWishlist}
            />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-14 py-10">
        <div className="bg-gradient-to-r from-warm-beige via-[#EDE5DB] to-warm-beige py-10 px-8 text-center">
          <p className="text-[10px] font-medium tracking-[0.3em] text-[#C4A882] mb-3">
            ♦&nbsp;&nbsp;LIMITED TIME&nbsp;&nbsp;♦
          </p>
          <h3 className="font-serif text-[28px] font-light text-charcoal tracking-wider mb-3">
            The Winter Essentials Edit
          </h3>
          <p className="text-sm text-gray-mid mb-5">
            Discover our curated selection of timeless winter pieces
          </p>
          <button className="px-8 py-3 bg-charcoal text-white text-[11px] font-medium tracking-[0.2em] hover:bg-accent transition-colors duration-300">
            SHOP NOW
          </button>
        </div>
      </section>

      {/* Product Grid - Last 4 */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-14 pb-10">
        <div className={`grid ${gridColsClass} gap-x-6 gap-y-10`}>
          {lastFour.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i + 8}
              wishlist={wishlist}
              onToggleWishlist={toggleWishlist}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="flex flex-col items-center mt-16 gap-3">
          <button
            onClick={handleLoadMore}
            disabled={loading}
            className="w-[220px] h-12 border border-[#C4A882] text-[13px] font-medium tracking-wider text-accent hover:bg-accent hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin-slow" />
            ) : (
              <>
                Load More
                <ArrowDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
          <p className="text-[13px] text-gray-light">
            Showing 12 of 48 products
          </p>
        </div>
      </section>

      {/* Divider */}
      <DiamondDivider />

      {/* Editorial Section */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-14 py-16">
        <div className="text-center mb-8">
          <p className="text-[11px] font-medium tracking-[0.3em] text-[#C4A882] mb-2">
            CURATED FOR YOU
          </p>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-px bg-[#C4A882]" />
            <span className="text-[8px] text-[#C4A882]">♦</span>
            <div className="w-10 h-px bg-[#C4A882]" />
          </div>
          <h2 className="font-serif text-[36px] font-light text-charcoal tracking-wide">
            Editor&apos;s Picks
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "The Winter Edit",
              image:
                "https://images.unsplash.com/photo-1597244159194-e3d474ab91b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU4OTd8&ixlib=rb-4.1.0&q=80&w=1080",
            },
            {
              title: "Evening Collection",
              image:
                "https://images.unsplash.com/photo-1764998112626-23f005c580d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5MjU4OTh8&ixlib=rb-4.1.0&q=80&w=1080",
            },
          ].map((card) => (
            <a
              key={card.title}
              href="#"
              className="group relative aspect-[4/5] overflow-hidden block"
              style={{ minHeight: 520 }}
            >
              <img
                src={card.image}
                alt={card.title}
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-black/85 transition-all duration-500" />
              <div className="absolute bottom-10 left-10 transition-transform duration-500 group-hover:-translate-y-2">
                <h3 className="font-serif text-[28px] font-light text-white mb-3">
                  {card.title}
                </h3>
                <span className="text-[13px] font-medium tracking-[0.25em] text-white">
                  SHOP NOW →
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-b from-warm-beige via-[#EDE5DB] to-warm-beige">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-20 text-center">
          <Mail className="w-7 h-7 text-[#C4A882] mx-auto mb-4" />
          <h2 className="font-serif text-[28px] font-light text-charcoal tracking-wide">
            Join the ATELIER World
          </h2>
          <p className="mt-4 text-sm text-gray-mid max-w-[480px] mx-auto leading-relaxed">
            Subscribe for exclusive access to new collections, styling tips, and
            members-only offers.
          </p>
          <div className="flex justify-center mt-6">
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-[240px] md:w-[320px] h-12 px-4 border border-gray-300 bg-white text-sm text-charcoal placeholder:text-gray-400 outline-none focus:border-accent transition-colors"
              />
              <button className="h-12 px-8 bg-accent text-white text-xs font-medium tracking-[0.2em] hover:bg-charcoal transition-colors duration-300">
                SUBSCRIBE
              </button>
            </div>
          </div>
          <p className="mt-4 text-xs text-gray-400">
            By subscribing, you agree to our Privacy Policy.
          </p>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="border-y border-gray-border">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Truck, label: "Free Shipping" },
            { icon: RefreshCw, label: "Easy Returns" },
            { icon: ShieldCheck, label: "Secure Payment" },
            { icon: Gift, label: "Gift Wrapping" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center justify-center gap-2.5">
              <Icon className="w-5 h-5 text-accent" />
              <span className="text-[13px] font-medium text-charcoal">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-charcoal">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 pt-16 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <span className="font-serif text-[22px] font-light tracking-[0.25em] text-white">
                ATELIER
              </span>
              <p className="mt-4 text-[13px] text-gray-light leading-relaxed max-w-[260px]">
                Modern essentials for the discerning individual. Crafted with
                intention, designed to last.
              </p>
              <div className="flex gap-4 mt-5">
                <a
                  href="#"
                  className="text-gray-light hover:text-white transition-colors"
                >
                  <Instagram className="w-[18px] h-[18px]" />
                </a>
                <a
                  href="#"
                  className="text-gray-light hover:text-white transition-colors"
                >
                  <Twitter className="w-[18px] h-[18px]" />
                </a>
                <a
                  href="#"
                  className="text-gray-light hover:text-white transition-colors"
                >
                  <svg
                    className="w-[18px] h-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-light hover:text-white transition-colors"
                >
                  <svg
                    className="w-[18px] h-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </a>
              </div>
            </div>

            {[
              {
                title: "SHOP",
                links: [
                  "New Arrivals",
                  "Women",
                  "Men",
                  "Accessories",
                  "Sale",
                ],
              },
              {
                title: "HELP",
                links: [
                  "Contact Us",
                  "Shipping & Returns",
                  "Size Guide",
                  "FAQ",
                  "Track Order",
                ],
              },
              {
                title: "ABOUT",
                links: [
                  "Our Story",
                  "Sustainability",
                  "Careers",
                  "Press",
                  "Stores",
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-medium tracking-[0.2em] text-white mb-5">
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[13px] text-gray-light hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">
              © 2026 ATELIER. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              {["Visa", "Mastercard", "Amex", "PayPal"].map((pay) => (
                <span
                  key={pay}
                  className="text-[11px] font-medium text-gray-600"
                >
                  {pay}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
