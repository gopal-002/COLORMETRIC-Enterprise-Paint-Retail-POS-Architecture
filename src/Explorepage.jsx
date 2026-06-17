import React, { useEffect } from 'react';

const ExploreColours = () => {
  // CRITICAL: This ensures that when the page loads, it starts at the top
  // and doesn't get stuck in a "half-scrolled" state.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const colorSections = [
    {
      title: "Explore the World of Colours !",
      subtitle: "New Range of Whites",
      colors: [
        { name: "Crystal White", code: "W-101", hex: "#EAE7E2" },
        { name: "Snow Flake", code: "W-102", hex: "#E8E7E4" },
        { name: "Silky- White", code: "W-103", hex: "#E9E8E1" },
        { name: "White-Sand", code: "W-104", hex: "#E7E6DF" },
        { name: "Day Bloom", code: "W-105", hex: "#EAE7E0" },
        { name: "Day Spring", code: "W-106", hex: "#E7E9DF" },
        { name: "Taj White", code: "W-107", hex: "#F0EADC" },
        { name: "Himalayan White", code: "W-108", hex: "#E7E8DA" },
        { name: "Calm White", code: "W-109", hex: "#F5EDD8" },
        { name: "Smoky White", code: "W-110", hex: "#EFE9D6" },
        { name: "Jasmine White", code: "W-111", hex: "#F3EDDF" },
        { name: "Muslin", code: "W-112", hex: "#FAFEF6" },
      ],
    },
    {
      title: "Explore the World of Earthy Tones !",
      subtitle: "Premium Earth & Sun Tones",
      colors: [
        { name: "Almond Sand", code: "2737", hex: "#E7D7C1" },
        { name: "Berber Beige", code: "2891", hex: "#E2D2BC" },
        { name: "Biscuit", code: "02793", hex: "#EFE1C6" },
        { name: "Light Biscuit", code: "02842", hex: "#F2E8D5" },
        { name: "Sweet Yellow", code: "2012", hex: "#EAD8AC" },
        { name: "Yellow Topaz", code: "2690", hex: "#CEC192" },
      ],
    },
    {
      title: "Explore the World of Greens !",
      subtitle: "Range of Cool Greens & Blues",
      colors: [
        { name: "Pista Green", code: "02557", hex: "#D5E1C1" },
        { name: "Powder Blue", code: "2366", hex: "#D3E2E9" },
        { name: "Clear Blue Sky", code: "4901", hex: "#B6D0E2" },
        { name: "Californian Sky", code: "4903", hex: "#A8C3D8" },
        { name: "Babylon Blue", code: "4904", hex: "#97B7D1" },
        { name: "Pacific Bay", code: "4935", hex: "#8EACC4" },
        { name: "Mineral Water", code: "2577", hex: "#E2EAE9" },
        { name: "Deep Turquoise", code: "4310", hex: "#006480" },
        { name: "Horizon Blue", code: "4924", hex: "#94b0da" },
        { name: "Sheltering Blue", code: "2382", hex: "#92abb7" },
        { name: "Egyptian Green", code: "2483", hex: "#98B196" },
        { name: "Seabreeze", code: "2477", hex: "#BDD6D1" }
      ],
    },
    {
      title: "Explore the World of Greys !",
      subtitle: "Range of Modern Greys & Slate",
      colors: [
        { name: "Silver Spoon", code: "4986", hex: "#D2D4D6" },
        { name: "Solid as a Rock", code: "4988", hex: "#BFC2C4" },
        { name: "Jogging Track", code: "4989", hex: "#A8ABAF" },
        { name: "Dark Knight", code: "4991", hex: "#545A61" },
        { name: "Moscow Square", code: "4980", hex: "#E0E1E2" },
        { name: "Grey Screen", code: "2948", hex: "#D9DADB" },
        { name: "Steel Mesh", code: "4978", hex: "#B2B5B8" },
        { name: "Coal Mine", code: "2966", hex: "#4B4C4D" },
        { name: "Charcoal", code: "2965", hex: "#6D6E70" },
        { name: "Silver Medal", code: "2947", hex: "#E4E5E6" },
        { name: "Pebble Shore", code: "4875", hex: "#C8C7C3" },
        { name: "Evening Shadow", code: "2956", hex: "#9EA0A2" }
     ],
    },
    {
      title: "Explore the World of Terracotta !",
      subtitle: "Range of Terracotta & Earthy Browns",
      colors: [
        { name: "Terracotta", code: "2085", hex: "#B45F48" },
        { name: "Earthen Brown", code: "2809", hex: "#785A48" },
        { name: "Copper Mine", code: "2077", hex: "#975F4A" },
        { name: "Brick Red", code: "2110", hex: "#8E443D" },
        { name: "Raw Jute", code: "2755", hex: "#C8A98B" },
        { name: "Leather Tan", code: "2766", hex: "#9C7D64" },
        { name: "Chocolate", code: "2835", hex: "#5D473C" },
        { name: "Autumn Leaf", code: "2070", hex: "#D38C61" },
        { name: "Tile Red", code: "2111", hex: "#9E3E34" },
        { name: "Muddy Lane", code: "2836", hex: "#79655A" },
        { name: "Sandstone", code: "2756", hex: "#B89C82" },
        { name: "Burnt Sienna", code: "2086", hex: "#8C4B3E" }
     ],
    },
    {
      title: "Explore the World of Pastels !",
      subtitle: "Range of Bright Accents & Pastels",
      colors: [
        { name: "Orange Spark", code: "2056", hex: "#F48245" },
        { name: "Soft Peach", code: "2133", hex: "#FBDCC7" },
        { name: "Wild Pink", code: "2190", hex: "#E87491" },
        { name: "Candy Floss", code: "2211", hex: "#F7D4DA" },
        { name: "Spring Meadow", code: "2516", hex: "#A5C9A1" },
        { name: "Lemon Grass", code: "2603", hex: "#E8E5A4" },
        { name: "Sunburst", code: "2026", hex: "#FFD100" },
        { name: "Lush Green", code: "2070", hex: "#4D9244" },
        { name: "Royal Purple", code: "2305", hex: "#714F91" },
        { name: "Lavender Mist", code: "2311", hex: "#DCD3E6" },
        { name: "Coral Reef", code: "2146", hex: "#F59B87" }
     ],
    },
    {
      title: "Explore the World of Accents !",
      subtitle: "Range of High-Contrast Accents",
      colors: [
        { name: "Golden Yellow", code: "2021", hex: "#FFC20E" },
        { name: "Deep Rose", code: "2185", hex: "#B43D5D" },
        { name: "Royal Blue", code: "2379", hex: "#2C4B7E" },
        { name: "Forest Green", code: "2511", hex: "#224D33" },
        { name: "Rich Brown", code: "2841", hex: "#4B3621" },
        { name: "Jet Black", code: "2968", hex: "#1A1A1A" }
     ],
    },
    {
      title: "Bases & Primers",
      subtitle: "Range of Essential Bases & Primers",
      colors: [
        { name: "Pure White Base", code: "1001", hex: "#FFFFFF" },
        { name: "Exterior Primer", code: "PR-01", hex: "#F4F4F2" },
        { name: "Cooling Base", code: "CB-09", hex: "#EBF2F4" },
        { name: "Grey Primer", code: "PR-02", hex: "#D1D3D4" },
        { name: "Damp Lock Base", code: "DL-05", hex: "#E8E8E8" },
        { name: "Wall Putty White", code: "WP-01", hex: "#FAFAFA" }
     ],
    },
    {
      title: "Texture Finishes",
      subtitle: "Range of Exterior Texture Finishes",
      colors: [
        { name: "Dholpur Finish", code: "Excel Dholpur", hex: "#DAC9A6" },
        { name: "Roller Finish", code: "Excel Roller", hex: "#E5DFCF" },
        { name: "Rigor Finish", code: "Excel Rigor", hex: "#D3D3D3" },
        { name: "Mica Marble", code: "Excel Mica", hex: "#F5F5F5" }
     ],
    },
  ];

  return (
    // Changed overflow-visible and h-auto to ensure the page grows
    <div className="w-full h-auto min-h-screen bg-white overflow-visible">
      {colorSections.map((section, idx) => (
        <section key={idx} className="w-full bg-[#f9fae8]/10 mb-12 py-10 border-b border-gray-100">
          <div className="w-[90%] max-w-[1400px] mx-auto">
            <h2 className="font-['Poppins'] text-3xl font-bold text-gray-900 mb-2">
              {section.title}
            </h2>
            <p className="font-['Poppins'] text-lg font-medium text-[#665554] mb-10">
              {section.subtitle}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {section.colors.map((color, colorIdx) => (
                <div 
                  key={colorIdx} 
                  className="bg-white p-4 shadow-md rounded-xl flex flex-col items-center transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-100"
                >
                  <div 
                    className="h-24 w-full rounded-lg border border-gray-200 shadow-inner mb-4" 
                    style={{ backgroundColor: color.hex }}
                  ></div>
                  <p className="font-bold text-sm text-gray-800 text-center leading-tight mb-1">
                    {color.name}
                  </p>
                  <p className="text-xs text-gray-400 font-mono">{color.code}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default ExploreColours;