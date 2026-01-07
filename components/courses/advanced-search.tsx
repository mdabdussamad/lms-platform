// components/courses/advanced-search.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

interface CategoryItem {
  category: string;
  count: number;
}

interface AdvancedSearchProps {
  categories: CategoryItem[];
}

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];
const durations = [
  "Any Duration",
  "< 1 hour",
  "1-5 hours",
  "5-10 hours",
  "10+ hours",
];

export default function AdvancedSearch({
  categories,
}: {
  categories: { category: string; count: number }[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || ""
  );
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || ""
  );
  const [selectedLevel, setSelectedLevel] = useState(
    searchParams.get("level") || ""
  );
  const [selectedDuration, setSelectedDuration] = useState(
    searchParams.get("duration") || ""
  );
  const [priceRange, setPriceRange] = useState<number[]>([
    parseInt(searchParams.get("minPrice") || "0"),
    parseInt(searchParams.get("maxPrice") || "1000"),
  ]);
  const [filters, setFilters] = useState<string[]>([]);

  // Sync price range from URL on mount
  useEffect(() => {
    const min = searchParams.get("minPrice");
    const max = searchParams.get("maxPrice");
    if (min || max) {
      setPriceRange([parseInt(min || "0"), parseInt(max || "1000")]);
    }
  }, [searchParams]);

  // Update active filter badges whenever filters change
  useEffect(() => {
    const newFilters: string[] = [];
    if (searchQuery) newFilters.push(`Search: ${searchQuery}`);
    if (selectedCategory) newFilters.push(`Category: ${selectedCategory}`);
    if (selectedLevel && selectedLevel !== "All Levels")
      newFilters.push(`Level: ${selectedLevel}`);
    if (selectedDuration && selectedDuration !== "Any Duration")
      newFilters.push(`Duration: ${selectedDuration}`);
    if (priceRange[0] > 0 || priceRange[1] < 1000) {
      newFilters.push(`Price: $${priceRange[0]} - $${priceRange[1]}`);
    }
    setFilters(newFilters);
  }, [
    searchQuery,
    selectedCategory,
    selectedLevel,
    selectedDuration,
    priceRange,
  ]);

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (selectedCategory) params.set("category", selectedCategory);
    if (selectedLevel && selectedLevel !== "All Levels")
      params.set("level", selectedLevel);
    if (selectedDuration && selectedDuration !== "Any Duration")
      params.set("duration", selectedDuration);
    if (priceRange[0] > 0) params.set("minPrice", priceRange[0].toString());
    if (priceRange[1] < 1000) params.set("maxPrice", priceRange[1].toString());

    router.push(`/courses?${params.toString()}`);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedLevel("");
    setSelectedDuration("");
    setPriceRange([0, 1000]);
    setFilters([]);
    router.push("/courses");
  };

  const removeFilter = (filterToRemove: string) => {
    const [type, value] = filterToRemove.split(": ");

    switch (type) {
      case "Search":
        setSearchQuery("");
        break;
      case "Category":
        setSelectedCategory("");
        break;
      case "Level":
        setSelectedLevel("");
        break;
      case "Duration":
        setSelectedDuration("");
        break;
      case "Price":
        setPriceRange([0, 1000]);
        break;
    }

    // Trigger search to update URL
    handleSearch();
  };

  return (
    <div className="space-y-6">
      {/* Search Bar + Filter Button */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search courses by title, instructor, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-4 py-6 text-lg"
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="lg">
              <Filter className="mr-2 h-5 w-5" />
              Filters
              {filters.length > 0 && (
                <Badge variant="secondary" className="ml-2 px-2">
                  {filters.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-96 p-6" align="end">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium block mb-2">
                  Category
                </label>
                {/* Category Filter */}
                <Select defaultValue="all">
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories
                      .filter(
                        (cat) =>
                          typeof cat.category === "string" &&
                          cat.category.trim() !== ""
                      )
                      .map((cat) => (
                        <SelectItem key={cat.category} value={cat.category}>
                          {cat.category} ({cat.count})
                        </SelectItem>
                      ))}
                    {categories.filter(
                      (cat) =>
                        typeof cat.category === "string" &&
                        cat.category.trim() !== ""
                    ).length === 0 && (
                      <div className="px-4 py-2 text-sm text-muted-foreground">
                        No categories available
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">Level</label>
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Levels" />
                  </SelectTrigger>
                  <SelectContent>
                    {levels.map((level) => (
                      <SelectItem
                        key={level}
                        value={level === "All Levels" ? "" : level}
                      >
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">
                  Duration
                </label>
                <Select
                  value={selectedDuration}
                  onValueChange={setSelectedDuration}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any Duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((duration) => (
                      <SelectItem
                        key={duration}
                        value={duration === "Any Duration" ? "" : duration}
                      >
                        {duration}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium block mb-3">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  min={0}
                  max={1000}
                  step={10}
                  className="mb-4"
                />
              </div>

              <Button onClick={handleSearch} className="w-full" size="lg">
                Apply Filters
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <Button onClick={handleSearch} size="lg">
          <Search className="mr-2 h-5 w-5" />
          Search
        </Button>
      </div>

      {/* Active Filters */}
      {filters.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 py-4 border-t pt-6">
          <span className="text-sm font-medium text-gray-600">
            Active filters:
          </span>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Badge
                key={filter}
                variant="secondary"
                className="px-3 py-1.5 text-sm flex items-center gap-2"
              >
                {filter}
                <button
                  onClick={() => removeFilter(filter)}
                  className="hover:text-red-600 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-red-600"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}
