"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import {
  Coins,
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
  ArrowDownRight,
  ArrowDown,
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpLeft,
  Share2,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Country data with silhouettes
const countries = [
  {
    id: 1,
    name: "Thailand",
    flag: "🇹🇭",
    capital: "Bangkok",
    population: "70 million",
    currency: "Baht",
    continent: "Asia",
    silhouette: "M45 25 L55 20 L65 25 L70 35 L75 50 L70 65 L60 70 L50 65 L40 60 L35 45 L40 30 Z",
    facts: [
      "Thailand is known as the 'Land of Smiles' due to the friendly nature of its people.",
      "It's the only Southeast Asian country that was never colonized by Europeans.",
      "Thai cuisine is famous worldwide for its balance of sweet, sour, salty, and spicy flavors.",
      "The country has over 40,000 Buddhist temples.",
      "Thailand uses Type A, B, and C electrical outlets with voltage of 220V.",
    ],
    notableFigures: [
      "King Bhumibol Adulyadej - Beloved former king who reigned for 70 years",
      "Tony Jaa - International martial arts movie star known for 'Ong-Bak'",
      "Apichatpong Weerasethakul - Palme d'Or winning film director",
      "Buakaw Banchamek - World champion Muay Thai fighter",
      "Princess Maha Chakri Sirindhorn - Renowned scholar and cultural ambassador",
    ],
  },
  {
    id: 2,
    name: "France",
    flag: "🇫🇷",
    capital: "Paris",
    population: "67 million",
    currency: "Euro",
    continent: "Europe",
    silhouette: "M40 10 L60 15 L70 25 L75 40 L70 55 L60 65 L45 70 L30 65 L20 50 L25 35 L35 20 Z",
    facts: [
      "France is the most visited country in the world with over 89 million tourists annually.",
      "The Louvre Museum houses over 380,000 objects and displays 35,000 works of art.",
      "France has 12 time zones, the most of any country in the world.",
      "French cuisine is listed by UNESCO as an 'intangible cultural heritage'.",
      "France uses Type E electrical outlets with voltage of 230V.",
    ],
    notableFigures: [
      "Napoleon Bonaparte - Emperor who conquered much of Europe in the early 1800s",
      "Marie Curie - First woman to win a Nobel Prize and only person to win in two different sciences",
      "Coco Chanel - Revolutionary fashion designer who created the little black dress",
      "Emmanuel Macron - Current President and youngest in French history",
      "Zinedine Zidane - Football legend and World Cup winner",
    ],
  },
  {
    id: 3,
    name: "Italy",
    flag: "🇮🇹",
    capital: "Rome",
    population: "60 million",
    currency: "Euro",
    continent: "Europe",
    silhouette: "M50 15 L55 20 L60 30 L58 45 L55 60 L50 75 L45 70 L40 55 L42 40 L45 25 Z",
    facts: [
      "Italy has more UNESCO World Heritage Sites than any other country in the world.",
      "The country is home to Vatican City, the smallest country in the world.",
      "Italian cuisine varies greatly by region, with over 300 pasta shapes.",
      "Italy has been a republic since 1946, ending over 1,000 years of monarchy.",
      "Italy uses Type F and L electrical outlets with voltage of 230V.",
    ],
    notableFigures: [
      "Leonardo da Vinci - Renaissance genius who painted the Mona Lisa and invented flying machines",
      "Pope Francis - Current Pope and first from the Americas",
      "Roberto Benigni - Oscar-winning actor and director of 'Life is Beautiful'",
      "Valentino Rossi - Legendary MotoGP motorcycle racing champion",
      "Sophia Loren - Iconic actress and international film star",
    ],
  },
]

// All country names for autocomplete
const allCountryNames = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahrain",
  "Bangladesh",
  "Belarus",
  "Belgium",
  "Bolivia",
  "Brazil",
  "Bulgaria",
  "Cambodia",
  "Canada",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Croatia",
  "Cuba",
  "Denmark",
  "Ecuador",
  "Egypt",
  "Estonia",
  "Ethiopia",
  "Finland",
  "France",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kuwait",
  "Latvia",
  "Lebanon",
  "Libya",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malaysia",
  "Mexico",
  "Mongolia",
  "Morocco",
  "Myanmar",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Pakistan",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sweden",
  "Switzerland",
  "Thailand",
  "Timor-Leste",
  "Turkey",
  "Turkmenistan",
  "Ukraine",
  "United Kingdom",
  "United States",
  "Uruguay",
  "Uzbekistan",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zimbabwe",
]

// Direction types and icons
type Direction = "↑" | "↗" | "→" | "↘" | "↓" | "↙" | "←" | "↖"

const DirectionIcon = ({ direction }: { direction: Direction }) => {
  const iconProps = { className: "h-5 w-5" }
  switch (direction) {
    case "↑":
      return <ArrowUp {...iconProps} />
    case "↗":
      return <ArrowUpRight {...iconProps} />
    case "→":
      return <ArrowRight {...iconProps} />
    case "↘":
      return <ArrowDownRight {...iconProps} />
    case "↓":
      return <ArrowDown {...iconProps} />
    case "↙":
      return <ArrowDownLeft {...iconProps} />
    case "←":
      return <ArrowLeft {...iconProps} />
    case "↖":
      return <ArrowUpLeft {...iconProps} />
  }
}

// Guess interface
interface Guess {
  country: string
  flag?: string
  direction: Direction
  distance: number
  isCorrect: boolean
}

// Helper function to convert hex to RGB
const hexToRgb = (hex: string): [number, number, number] => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? [Number.parseInt(result[1], 16), Number.parseInt(result[2], 16), Number.parseInt(result[3], 16)]
    : [0, 0, 0]
}

// Helper function to interpolate between two RGB colors
const interpolateRgb = (color1: [number, number, number], color2: [number, number, number], factor: number): string => {
  const r = Math.round(color1[0] + factor * (color2[0] - color1[0]))
  const g = Math.round(color1[1] + factor * (color2[1] - color1[1]))
  const b = Math.round(color1[2] + factor * (color2[2] - color1[2]))
  return `rgb(${r}, ${g}, ${b})`
}

// Function to get background color based on distance
const getBackgroundColor = (distance: number): string => {
  if (distance === 0) {
    return "#22c55e" // Brighter green for correct answer
  } else if (distance >= 1 && distance <= 999) {
    // Green gradient from #4ade80 to #dcfce7
    const startColor = hexToRgb("#4ade80") // Bright green
    const endColor = hexToRgb("#dcfce7") // Very light green
    const factor = (distance - 1) / (999 - 1) // Normalize to 0-1
    return interpolateRgb(startColor, endColor, factor)
  } else if (distance === 1100) {
    return "#ecfccb" // Light lime green
  } else if (distance === 1101) {
    return "#fee2e2" // Very light red
  } else if (distance >= 1102 && distance <= 4999) {
    // Red gradient from #fee2e2 to #ef4444
    const startColor = hexToRgb("#fee2e2") // Light red
    const endColor = hexToRgb("#ef4444") // Bright red
    const factor = (distance - 1102) / (4999 - 1102) // Normalize to 0-1
    return interpolateRgb(startColor, endColor, factor)
  } else {
    return "#ef4444" // Solid bright red for 5000+ miles
  }
}

export default function WorldAtlas() {
  const [coins, setCoins] = useState(100)
  const [searchValue, setSearchValue] = useState("")
  const [showDropdown, setShowDropdown] = useState(false)
  const [filteredCountries, setFilteredCountries] = useState<string[]>([])
  const [guesses, setGuesses] = useState<Guess[]>([])
  const [currentCountry, setCurrentCountry] = useState(countries[1]) // Start with France
  const [gameWon, setGameWon] = useState(false)
  const [guessNumber, setGuessNumber] = useState(1)
  const inputRef = useRef<HTMLInputElement>(null)
  const [gameEnded, setGameEnded] = useState(false)

  // Filter countries based on search input
  useEffect(() => {
    if (searchValue.trim() === "") {
      setFilteredCountries([])
      setShowDropdown(false)
      return
    }

    const filtered = allCountryNames
      .filter((country) => country.toLowerCase().includes(searchValue.toLowerCase()))
      .slice(0, 8) // Show more suggestions
    setFilteredCountries(filtered)
    setShowDropdown(true) // Always show dropdown when there's input
  }, [searchValue])

  // Get country flag emoji
  const getCountryFlag = (countryName: string): string => {
    const flagMap: { [key: string]: string } = {
      Morocco: "🇲🇦",
      Yemen: "🇾🇪",
      Iraq: "🇮🇶",
      Turkmenistan: "🇹🇲",
      Uzbekistan: "🇺🇿",
      France: "🇫🇷",
      Japan: "🇯🇵",
      Germany: "🇩🇪",
      Italy: "🇮🇹",
      Spain: "🇪🇸",
      "United States": "🇺🇸",
      China: "🇨🇳",
      India: "🇮🇳",
      Brazil: "🇧🇷",
      Russia: "🇷🇺",
      Canada: "🇨🇦",
      Australia: "🇦🇺",
      "United Kingdom": "🇬🇧",
      "South Korea": "🇰🇷",
      Mexico: "🇲🇽",
      Thailand: "🇹🇭",
    }
    return flagMap[countryName] || "🏳️"
  }

  // Mock function to get a random direction
  const getRandomDirection = (): Direction => {
    const directions: Direction[] = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"]
    return directions[Math.floor(Math.random() * directions.length)]
  }

  // Mock function to get a random distance based on correctness
  const getRandomDistance = (isCorrect: boolean, guessCount: number): number => {
    if (isCorrect) return 0

    // Make distances progressively smaller to simulate getting closer
    const baseDistance = Math.max(5000 - guessCount * 800, 500)
    return Math.floor(Math.random() * baseDistance) + 200
  }

  // Generate share text
  const generateShareText = (): string => {
    const guessCount = gameWon ? guesses.length : 6
    const result = gameWon ? "✅" : "❌"
    const guessText = gameWon ? `${guessCount}/6` : "X/6"

    // Create visual representation using colored squares
    const guessSquares = guesses
      .map((guess) => {
        if (guess.isCorrect) return "🟩" // Green for correct
        if (guess.distance <= 999) return "🟨" // Yellow for close
        if (guess.distance <= 2000) return "🟧" // Orange for medium
        return "🟥" // Red for far
      })
      .join("")

    // Add empty squares if game ended without win
    const emptySquares = "⬜".repeat(6 - guesses.length)

    return `Atlas ${result} ${guessText}

${guessSquares}${emptySquares}

Can you guess this country? 🌍
Play at: [Your Game URL]`
  }

  // Handle share
  const handleShare = async () => {
    const shareText = generateShareText()

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Atlas - Geography Game",
          text: shareText,
        })
      } catch (error) {
        // User cancelled or error occurred, fallback to clipboard
        handleCopyToClipboard(shareText)
      }
    } else {
      // Fallback to clipboard
      handleCopyToClipboard(shareText)
    }
  }

  // Handle copy to clipboard
  const handleCopyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      // You could add a toast notification here
      alert("Results copied to clipboard!")
    } catch (error) {
      // Fallback for older browsers
      const textArea = document.createElement("textarea")
      textArea.value = text
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
      alert("Results copied to clipboard!")
    }
  }

  // Handle form submission
  const handleSubmitGuess = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchValue.trim() || gameWon || guesses.length >= 6) return

    const inputValue = searchValue.trim()

    // Find exact match (case insensitive)
    const validCountry = allCountryNames.find((country) => country.toLowerCase() === inputValue.toLowerCase())

    // Only allow valid country names
    if (!validCountry) {
      // Clear invalid input and refocus
      setSearchValue("")
      setShowDropdown(false)
      inputRef.current?.focus()
      return
    }

    const isCorrect = validCountry.toLowerCase() === currentCountry.name.toLowerCase()
    const distance = getRandomDistance(isCorrect, guesses.length)

    const newGuess: Guess = {
      country: validCountry, // Use the properly formatted country name
      flag: getCountryFlag(validCountry),
      direction: isCorrect ? "↑" : getRandomDirection(),
      distance,
      isCorrect,
    }

    setGuesses((prev) => [...prev, newGuess])
    setSearchValue("")
    setShowDropdown(false)
    setGuessNumber((prev) => prev + 1)

    if (isCorrect) {
      setGameWon(true)
      setCoins((prev) => prev + 50)
    }

    // Check if game ended without correct answer
    if (!isCorrect && guesses.length + 1 >= 6) {
      setGameEnded(true)
    }
  }

  // Handle country selection from dropdown
  const handleSelectCountry = (countryName: string) => {
    setSearchValue(countryName)
    setShowDropdown(false)
    inputRef.current?.focus()
  }

  // Handle clicking on guess slot
  const handleGuessSlotClick = () => {
    inputRef.current?.focus()
  }

  // Handle next country
  const handleNextCountry = () => {
    let nextIndex = 0

    // Sequential progression: France → Italy → Thailand → back to France
    if (currentCountry.name === "France") {
      // Find Italy (add it to countries array if not present)
      nextIndex = 2 // Japan index, we'll need to add Italy
    } else if (currentCountry.name === "Italy") {
      // Find Thailand (add it to countries array if not present)
      nextIndex = 0 // We'll need to add Thailand
    } else {
      // Back to France
      nextIndex = 1
    }

    setCurrentCountry(countries[nextIndex])
    setGuesses([])
    setGameWon(false)
    setSearchValue("")
    setGuessNumber(1)
    inputRef.current?.focus()
    setGameEnded(false)
  }

  // Handle get more coins
  const handleGetMoreCoins = () => {
    setCoins((prev) => prev + 100)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/10 backdrop-blur-sm p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white text-center flex-1">Atlas</h1>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1 bg-white/20 text-white border-white/30 hover:bg-white/30"
              onClick={handleGetMoreCoins}
            >
              <Coins className="h-4 w-4" />
              <span>{coins}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 p-4 flex flex-col gap-4 max-w-md mx-auto w-full">
        {/* Country silhouette */}
        <div className="flex items-center justify-center py-8">
          <div className="relative">
            <svg width="200" height="150" viewBox="0 0 100 80" className="drop-shadow-lg">
              <path d={currentCountry.silhouette} fill="white" className="drop-shadow-md" />
            </svg>
          </div>
        </div>

        {/* Guesses */}
        <div className="space-y-3 mt-4">
          {Array.from({ length: 6 }, (_, index) => {
            const guess = guesses[index]
            const isCurrentGuess = index === guesses.length && !gameWon && guesses.length < 6

            if (guess) {
              return (
                <div
                  key={index}
                  className="p-4 rounded-2xl flex items-center justify-between text-white font-medium shadow-lg"
                  style={{ backgroundColor: getBackgroundColor(guess.distance) }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{guess.flag}</span>
                    <span className="text-lg">{guess.country}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {guess.isCorrect ? (
                      <span className="text-2xl">🎉</span>
                    ) : (
                      <>
                        <DirectionIcon direction={guess.direction} />
                        <span className="text-lg font-bold">{guess.distance.toLocaleString()} mi</span>
                      </>
                    )}
                  </div>
                </div>
              )
            }

            if (isCurrentGuess) {
              return (
                <div key={index} className="relative">
                  <form onSubmit={handleSubmitGuess} className="relative">
                    <Input
                      ref={inputRef}
                      type="text"
                      placeholder="Enter a country name..."
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      className={cn(
                        "w-full p-4 text-lg rounded-2xl backdrop-blur-sm border-0 placeholder:text-white/70 text-white font-medium shadow-lg bg-white/25 h-auto border-2 border-white/30",
                        searchValue.trim() && filteredCountries.length === 0 && "bg-red-400/80 border-red-300",
                      )}
                      disabled={gameWon || guesses.length >= 6}
                      style={{ minHeight: "64px" }}
                    />
                  </form>

                  {/* Autocomplete dropdown */}
                  {showDropdown && filteredCountries.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white rounded-lg shadow-xl border-2 border-blue-200 max-h-60 overflow-auto">
                      {filteredCountries.map((country, dropdownIndex) => (
                        <div
                          key={dropdownIndex}
                          className="px-4 py-3 hover:bg-blue-50 cursor-pointer flex items-center text-gray-800 border-b border-gray-100 last:border-b-0"
                          onClick={() => handleSelectCountry(country)}
                        >
                          <span className="mr-3 text-lg">{getCountryFlag(country)}</span>
                          <span className="font-medium">{country}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            }

            return (
              <div
                key={index}
                className="p-4 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white/60 font-medium cursor-pointer hover:bg-white/30 transition-colors"
                onClick={handleGuessSlotClick}
              >
                {index + 1}. Guess
              </div>
            )
          })}
        </div>

        {/* Trivia card (shown when correct) */}
        {gameWon && (
          <div className="p-6 mt-4 bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-gray-800">🎉 Correct! {currentCountry.name}</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-500">Capital</p>
                <p className="font-medium text-gray-800">{currentCountry.capital}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Population</p>
                <p className="font-medium text-gray-800">{currentCountry.population}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Currency</p>
                <p className="font-medium text-gray-800">{currentCountry.currency}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Continent</p>
                <p className="font-medium text-gray-800">{currentCountry.continent}</p>
              </div>
            </div>

            <h4 className="font-semibold mb-3 text-gray-800">Interesting Facts:</h4>
            <ul className="list-disc pl-5 space-y-2 mb-4">
              {currentCountry.facts.map((fact, index) => (
                <li key={index} className="text-sm text-gray-700">
                  {fact}
                </li>
              ))}
            </ul>

            <h4 className="font-semibold mb-3 text-gray-800">Notable Figures:</h4>
            <ul className="list-disc pl-5 space-y-2">
              {currentCountry.notableFigures.map((figure, index) => (
                <li key={index} className="text-sm text-gray-700">
                  {figure}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Game over message (shown when all guesses used without correct answer) */}
        {gameEnded && !gameWon && (
          <div className="p-6 mt-4 bg-red-100/95 backdrop-blur-sm rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-red-800 text-center">Oh no! Maybe Next Time!</h3>
            <div className="text-center">
              <p className="text-red-700 mb-2">The correct answer was:</p>
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-2xl">{getCountryFlag(currentCountry.name)}</span>
                <span className="text-xl font-bold text-red-800">{currentCountry.name}</span>
              </div>
              <p className="text-sm text-red-600">Better luck with the next country!</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="p-4 space-y-3">
        {/* Share button - only show when game is complete */}
        {(gameWon || gameEnded) && (
          <Button
            onClick={handleShare}
            className="w-full py-6 text-lg font-bold bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center gap-2"
          >
            <Share2 className="h-5 w-5" />
            Share Results
          </Button>
        )}

        <Button
          onClick={handleNextCountry}
          className="w-full py-6 text-lg font-bold bg-yellow-400 hover:bg-yellow-500 text-black rounded-full shadow-lg"
        >
          Play Next Country
        </Button>
      </footer>
    </div>
  )
}
