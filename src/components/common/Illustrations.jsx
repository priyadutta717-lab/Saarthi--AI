import React from 'react';

// Saarthi Script Logo with Heart-Lotus Flower
export function SaarthiBrandLogo({ className = "h-8", showTagline = false }) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Heart-Lotus Blossom Icon */}
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 40 36" className="w-7 h-7 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Left petal */}
          <path d="M20 30C16 26 6 20 6 12C6 6.5 10.5 2 16 2C18.5 2 20 3.5 20 3.5C20 3.5 21.5 2 24 2C29.5 2 34 6.5 34 12C34 20 24 26 20 30Z" fill="#D94693" />
          {/* Center inner bloom */}
          <path d="M20 24C17.5 21 11 17 11 11C11 7 14 4 17.5 4C19 4 20 5 20 5C20 5 21 4 22.5 4C26 4 29 7 29 11C29 17 22.5 21 20 24Z" fill="#F8D6E8" opacity="0.85" />
          {/* Top spark petal */}
          <ellipse cx="20" cy="9" rx="3.5" ry="6" fill="#C82A7C" />
          {/* Subtle green leaves at base */}
          <path d="M15 31C11 31 8 33 5 35C8 35 12 34 16 32Z" fill="#78B896" />
          <path d="M25 31C29 31 32 33 35 35C32 35 28 34 24 32Z" fill="#78B896" />
        </svg>

        {/* Script "Saarthi" text */}
        <span
          className="font-script text-3xl font-bold tracking-wide text-[#6B246B]"
          style={{ fontFamily: '"Dancing Script", "Caveat", cursive', letterSpacing: '0.02em' }}
        >
          Saarthi
        </span>
      </div>

      {showTagline && (
        <span className="text-[11px] font-medium text-[#756D7A] tracking-tight mt-1 text-center italic">
          Because you care, and you deserve care too.
        </span>
      )}
    </div>
  );
}

// Woman Drinking Tea (Login Page Illustration)
export function WomanDrinkingTeaIllustration({ className = "w-full max-w-sm" }) {
  return (
    <div className={`relative flex items-center justify-center p-6 ${className}`}>
      <svg viewBox="0 0 360 400" className="w-full h-auto drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="teaBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCEBF4" />
            <stop offset="100%" stopColor="#F8D6E8" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="sweaterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C85A8A" />
            <stop offset="100%" stopColor="#9C3A68" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FED7C3" />
            <stop offset="100%" stopColor="#F7BEA3" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#29213A" />
            <stop offset="100%" stopColor="#1E172B" />
          </linearGradient>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C85A8A" />
            <stop offset="100%" stopColor="#7E305C" />
          </linearGradient>
        </defs>

        {/* Soft Circular Backdrop */}
        <circle cx="180" cy="200" r="160" fill="url(#teaBgGrad)" opacity="0.6" />

        {/* Left Botanical Leaves */}
        <g stroke="#C85A8A" strokeWidth="2" strokeLinecap="round" opacity="0.65">
          <path d="M30 280C40 240 60 200 90 170" />
          <path d="M40 235C25 220 30 190 45 205C60 220 50 230 40 235Z" fill="#F8D6E8" />
          <path d="M65 200C50 180 60 150 75 170C85 185 80 195 65 200Z" fill="#FCEBF4" />
          <path d="M85 175C75 150 90 130 105 150C115 165 100 175 85 175Z" fill="#F8D6E8" />
          <path d="M20 340C30 300 50 270 70 250" />
          <path d="M35 305C20 290 25 270 40 280Z" fill="#E9D9F4" />
          <path d="M55 275C40 260 50 240 65 255Z" fill="#F8D6E8" />
        </g>

        {/* Right Botanical Leaves */}
        <g stroke="#C85A8A" strokeWidth="2" strokeLinecap="round" opacity="0.65">
          <path d="M330 280C320 240 300 200 270 170" />
          <path d="M320 235C335 220 330 190 315 205C300 220 310 230 320 235Z" fill="#F8D6E8" />
          <path d="M295 200C310 180 300 150 285 170C275 185 280 195 295 200Z" fill="#FCEBF4" />
          <path d="M275 175C285 150 270 130 255 150C245 165 260 175 275 175Z" fill="#F8D6E8" />
          <path d="M340 340C330 300 310 270 290 250" />
          <path d="M325 305C340 290 335 270 320 280Z" fill="#E9D9F4" />
        </g>

        {/* Woman Body & Sweater */}
        <g>
          {/* Main Sweater Torso */}
          <path d="M90 370C90 320 120 270 150 260L210 260C240 270 270 320 270 370C270 395 90 395 90 370Z" fill="url(#sweaterGrad)" />
          {/* Knit Texture Lines */}
          <path d="M125 300C125 350 130 380 130 395" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.25" />
          <path d="M145 285C145 330 148 375 148 395" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.25" />
          <path d="M215 285C215 330 212 375 212 395" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.25" />
          <path d="M235 300C235 350 230 380 230 395" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.25" />

          {/* Arms holding mug */}
          <path d="M100 360C110 320 130 300 155 315L170 340" stroke="url(#sweaterGrad)" strokeWidth="32" strokeLinecap="round" />
          <path d="M260 360C250 320 230 300 205 315L190 340" stroke="url(#sweaterGrad)" strokeWidth="32" strokeLinecap="round" />

          {/* Neck */}
          <path d="M165 220C165 245 195 245 195 220V195H165V220Z" fill="url(#skinGrad)" />
          {/* Sweater Collar */}
          <path d="M152 245C165 260 195 260 208 245C200 270 160 270 152 245Z" fill="#882855" />

          {/* Head & Face */}
          <ellipse cx="180" cy="180" rx="36" ry="44" fill="url(#skinGrad)" />

          {/* Gentle Closed Eyes in Peace */}
          <path d="M163 175C167 180 173 180 177 175" stroke="#522E3E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M185 175C189 180 195 180 199 175" stroke="#522E3E" strokeWidth="2.5" strokeLinecap="round" />

          {/* Soft Eyelashes */}
          <path d="M164 177L160 181" stroke="#522E3E" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M198 177L202 181" stroke="#522E3E" strokeWidth="1.5" strokeLinecap="round" />

          {/* Eyebrows */}
          <path d="M161 166C166 162 173 163 177 167" stroke="#36213E" strokeWidth="2" strokeLinecap="round" />
          <path d="M185 167C189 163 196 162 201 166" stroke="#36213E" strokeWidth="2" strokeLinecap="round" />

          {/* Nose */}
          <path d="M181 176C182 185 180 189 177 191" stroke="#E29E85" strokeWidth="2" strokeLinecap="round" />

          {/* Peaceful Warm Smile */}
          <path d="M172 203C176 208 186 208 190 203" stroke="#B84A65" strokeWidth="2.5" strokeLinecap="round" />

          {/* Blush on Cheeks */}
          <circle cx="160" cy="188" r="8" fill="#F49DB5" opacity="0.5" />
          <circle cx="200" cy="188" r="8" fill="#F49DB5" opacity="0.5" />

          {/* Hair */}
          {/* Hair Bun at Top */}
          <circle cx="180" cy="105" r="28" fill="url(#hairGrad)" />
          {/* Hair Band */}
          <ellipse cx="180" cy="122" rx="14" ry="4" fill="#D94693" />
          {/* Main Hair Volume */}
          <path d="M142 170C140 125 155 120 180 120C205 120 220 125 218 170C215 150 205 140 180 140C155 140 145 150 142 170Z" fill="url(#hairGrad)" />
          {/* Side Hair Strands */}
          <path d="M145 160C140 180 144 205 148 215C146 200 146 175 148 165Z" fill="url(#hairGrad)" />
          <path d="M215 160C220 180 216 205 212 215C214 200 214 175 212 165Z" fill="url(#hairGrad)" />

          {/* Hands Holding Mug */}
          <ellipse cx="165" cy="325" rx="12" ry="16" fill="url(#skinGrad)" transform="rotate(-15 165 325)" />
          <ellipse cx="195" cy="325" rx="12" ry="16" fill="url(#skinGrad)" transform="rotate(15 195 325)" />

          {/* Ceramic Hot Mug */}
          <rect x="166" y="305" width="28" height="34" rx="7" fill="#FFFFFF" stroke="#E9D9F4" strokeWidth="2" />
          {/* Heart on Mug */}
          <path d="M180 326C178 323 174 321 174 318C174 316 176 314 178 314C179 314 180 315 180 315C180 315 181 314 182 314C184 314 186 316 186 318C186 321 182 323 180 326Z" fill="#D94693" />
          {/* Mug Handle */}
          <path d="M194 312C200 312 203 318 203 323C203 328 198 331 194 331" stroke="#E9D9F4" strokeWidth="2.5" fill="none" strokeLinecap="round" />

          {/* Gentle Steam from Coffee/Tea */}
          <path d="M174 295C172 288 176 284 174 278" stroke="#D94693" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
          <path d="M180 293C182 286 178 281 180 274" stroke="#D94693" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
          <path d="M186 295C188 288 184 283 186 277" stroke="#D94693" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

// Meena ji Avatar (Smiling Indian woman caregiver, 62)
export function MeenaJiAvatar({ className = "w-12 h-12", withBorder = true }) {
  return (
    <div className={`relative rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-gradient-to-tr from-[#9C3A68] to-[#C85A8A] ${withBorder ? 'ring-2 ring-[#F8D6E8]' : ''} ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
        <defs>
          <linearGradient id="meenaSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5C3A5" />
            <stop offset="100%" stopColor="#E2A683" />
          </linearGradient>
          <linearGradient id="meenaHair" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2F2536" />
            <stop offset="50%" stopColor="#4A3F55" />
            <stop offset="100%" stopColor="#251C2C" />
          </linearGradient>
          <linearGradient id="meenaKurta" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8A2756" />
            <stop offset="100%" stopColor="#64163B" />
          </linearGradient>
        </defs>

        {/* Background glow */}
        <rect width="100" height="100" fill="#FCEBF4" />

        {/* Kurta Clothing */}
        <path d="M15 100C15 78 30 68 50 68C70 68 85 78 85 100Z" fill="url(#meenaKurta)" />
        {/* Dupatta drape */}
        <path d="M22 100C22 75 35 70 42 100Z" fill="#A8386C" opacity="0.9" />

        {/* Neck */}
        <path d="M42 55C42 66 58 66 58 55V50H42V55Z" fill="url(#meenaSkin)" />

        {/* Face */}
        <ellipse cx="50" cy="46" rx="20" ry="22" fill="url(#meenaSkin)" />

        {/* Gentle mature smile */}
        <path d="M44 57C47 60 53 60 56 57" stroke="#8E3253" strokeWidth="2.2" strokeLinecap="round" />

        {/* Eyes (kind and warm) */}
        <ellipse cx="42" cy="44" rx="2.5" ry="1.8" fill="#2E1C28" />
        <ellipse cx="58" cy="44" rx="2.5" ry="1.8" fill="#2E1C28" />

        {/* Gentle laugh lines / crow's feet */}
        <path d="M37 44C36 43 35 45 34 44" stroke="#D18E70" strokeWidth="1" strokeLinecap="round" />
        <path d="M63 44C64 43 65 45 66 44" stroke="#D18E70" strokeWidth="1" strokeLinecap="round" />

        {/* Eyebrows (soft, natural) */}
        <path d="M38 39C41 37 45 38 46 40" stroke="#3A2F40" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M54 40C55 38 59 37 62 39" stroke="#3A2F40" strokeWidth="1.8" strokeLinecap="round" />

        {/* Nose */}
        <path d="M50 43C51 49 50 51 48 52" stroke="#CE8869" strokeWidth="1.6" strokeLinecap="round" />

        {/* Red / Maroon Bindi */}
        <circle cx="50" cy="38" r="1.8" fill="#9C1E3C" />

        {/* Hair - elegant natural hair parted in center */}
        <path d="M28 44C27 22 36 18 50 18C64 18 73 22 72 44C70 30 63 24 50 24C37 24 30 30 28 44Z" fill="url(#meenaHair)" />
        {/* Subtle silver streaks honoring age 62 */}
        <path d="M35 32C42 27 48 26 50 27" stroke="#D3C9D6" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
        <path d="M65 32C58 27 52 26 50 27" stroke="#D3C9D6" strokeWidth="1" opacity="0.5" strokeLinecap="round" />

        {/* Soft blush */}
        <circle cx="38" cy="49" r="4" fill="#F49DB5" opacity="0.45" />
        <circle cx="62" cy="49" r="4" fill="#F49DB5" opacity="0.45" />

        {/* Gold pearl earrings */}
        <circle cx="28" cy="48" r="2.2" fill="#F5C352" />
        <circle cx="72" cy="48" r="2.2" fill="#F5C352" />
      </svg>
    </div>
  );
}

// Priya Avatar (Guardian)
export function PriyaAvatar({ className = "w-10 h-10", withBorder = true }) {
  return (
    <div className={`relative rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-gradient-to-tr from-[#3B82F6] to-[#D94693] ${withBorder ? 'ring-2 ring-[#F8D6E8]' : ''} ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
        <rect width="100" height="100" fill="#E9D9F4" />
        {/* Top/Outfit */}
        <path d="M18 100C18 80 32 72 50 72C68 72 82 80 82 100Z" fill="#3B5998" />
        {/* Face */}
        <ellipse cx="50" cy="48" rx="18" ry="20" fill="#F5C3A5" />
        {/* Hair */}
        <path d="M30 46C28 24 36 20 50 20C64 20 72 24 70 46C68 32 62 26 50 26C38 26 32 32 30 46Z" fill="#201828" />
        <path d="M30 46C29 60 32 70 34 76" stroke="#201828" strokeWidth="5" strokeLinecap="round" />
        <path d="M70 46C71 60 68 70 66 76" stroke="#201828" strokeWidth="5" strokeLinecap="round" />
        {/* Eyes */}
        <ellipse cx="43" cy="46" rx="2.2" ry="1.6" fill="#251722" />
        <ellipse cx="57" cy="46" rx="2.2" ry="1.6" fill="#251722" />
        {/* Smile */}
        <path d="M44 57C48 60 52 60 56 57" stroke="#9C3A68" strokeWidth="2" strokeLinecap="round" />
        {/* Small bindi */}
        <circle cx="50" cy="41" r="1.3" fill="#D94693" />
      </svg>
    </div>
  );
}

// Woman Stretching (Health Insights Wellness Tip)
export function WomanStretchingIllustration({ className = "w-28 h-28" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
        {/* Gentle background bubble */}
        <circle cx="80" cy="80" r="70" fill="#FCEBF4" opacity="0.7" />

        {/* Legs crossed in sukhasana */}
        <ellipse cx="80" cy="126" rx="42" ry="12" fill="#882855" />

        {/* Torso */}
        <path d="M68 120C66 95 72 82 80 82C88 82 94 95 92 120Z" fill="#C85A8A" />

        {/* Head */}
        <circle cx="80" cy="62" rx="10" ry="12" fill="#FED7C3" />
        {/* Hair Bun */}
        <circle cx="80" cy="46" r="8" fill="#29213A" />
        <circle cx="80" cy="56" r="13" fill="#29213A" />
        <path d="M76 64C78 66 82 66 84 64" stroke="#B84A65" strokeWidth="1.5" strokeLinecap="round" />

        {/* Gentle Overhead Stretching Arms */}
        <path d="M68 95C55 80 50 60 62 42C64 39 70 42 68 46C58 60 64 78 74 90" fill="#FED7C3" />
        <path d="M92 95C105 80 110 60 98 42C96 39 90 42 92 46C102 60 96 78 86 90" fill="#FED7C3" />

        {/* Hands interlaced overhead in yoga stretch */}
        <circle cx="80" cy="38" r="6" fill="#FED7C3" />

        {/* Small decorative sparkles */}
        <circle cx="40" cy="45" r="2.5" fill="#D94693" />
        <circle cx="120" cy="50" r="3" fill="#D94693" />
        <path d="M125 105C130 95 135 100 135 110" stroke="#78B896" strokeWidth="2" strokeLinecap="round" />
        <circle cx="132" cy="98" r="3" fill="#F8D6E8" />
      </svg>
    </div>
  );
}

// Botanical Flower Stem (Motivational Card & Corner Accents)
export function BotanicalFlowerStem({ className = "w-16 h-28" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 80 140" className="w-full h-full" fill="none">
        {/* Curving green stem */}
        <path d="M38 135C38 100 42 65 38 35" stroke="#78B896" strokeWidth="2.5" strokeLinecap="round" />
        {/* Leaves */}
        <path d="M38 105C28 100 24 88 32 82C40 88 40 98 38 105Z" fill="#9BC4AB" />
        <path d="M40 75C50 70 54 58 46 52C38 58 38 68 40 75Z" fill="#9BC4AB" />
        <path d="M38 50C26 46 22 36 30 30C38 36 38 44 38 50Z" fill="#B1D5BE" />

        {/* Top Rose / Blossom */}
        <circle cx="38" cy="24" r="14" fill="#D94693" />
        <circle cx="38" cy="24" r="9" fill="#F8D6E8" opacity="0.8" />
        <circle cx="38" cy="24" r="5" fill="#C82A7C" />
        {/* Calyx */}
        <path d="M34 32C38 35 42 35 46 32" stroke="#78B896" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// Delicate Floral Corner Sprig
export function FloralCornerSprig({ className = "w-20 h-20 text-[#D94693]" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 90C40 85 70 65 85 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
      <circle cx="85" cy="20" r="7" fill="#F8D6E8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="85" cy="20" r="3" fill="currentColor" />
      <circle cx="65" cy="40" r="5" fill="#FCEBF4" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="45" cy="65" r="5" fill="#F8D6E8" stroke="currentColor" strokeWidth="1.2" />
      <path d="M60 48C50 42 48 32 55 28C62 32 62 42 60 48Z" fill="#78B896" opacity="0.75" />
      <path d="M40 72C30 68 28 58 35 54C42 58 42 68 40 72Z" fill="#78B896" opacity="0.75" />
    </svg>
  );
}

// Bottom Sidebar Botanical Floral Accent
export function SidebarFloralAccent({ className = "w-full h-24" }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      <svg viewBox="0 0 200 90" className="w-full h-full" fill="none">
        {/* Left pink flower */}
        <path d="M50 85C50 65 52 45 45 35" stroke="#78B896" strokeWidth="2" />
        <circle cx="45" cy="30" r="10" fill="#D94693" />
        <circle cx="45" cy="30" r="5" fill="#FCEBF4" />

        {/* Center tall lavender flower */}
        <path d="M100 85C100 55 98 30 102 18" stroke="#78B896" strokeWidth="2.2" />
        <ellipse cx="102" cy="16" rx="8" ry="12" fill="#E9D9F4" />
        <ellipse cx="102" cy="16" rx="4" ry="7" fill="#6B246B" />

        {/* Right coral blossom */}
        <path d="M150 85C150 65 146 50 152 40" stroke="#78B896" strokeWidth="2" />
        <circle cx="152" cy="38" r="9" fill="#F8D6E8" stroke="#D94693" strokeWidth="1.5" />
        <circle cx="152" cy="38" r="4" fill="#D94693" />

        {/* Leaves */}
        <ellipse cx="72" cy="62" rx="14" ry="6" transform="rotate(-30 72 62)" fill="#9BC4AB" opacity="0.8" />
        <ellipse cx="128" cy="62" rx="14" ry="6" transform="rotate(30 128 62)" fill="#9BC4AB" opacity="0.8" />
        <ellipse cx="60" cy="45" rx="10" ry="4" transform="rotate(-40 60 45)" fill="#B1D5BE" opacity="0.7" />
        <ellipse cx="140" cy="48" rx="10" ry="4" transform="rotate(40 140 48)" fill="#B1D5BE" opacity="0.7" />
      </svg>
    </div>
  );
}

// Floral Bouquet in Ceramic Vase (Guardian Dashboard Insights Card)
export function FloralBouquetVaseIllustration({ className = "w-28 h-36" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 160 200" className="w-full h-full drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="vaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDEEF5" />
            <stop offset="100%" stopColor="#F5D0E3" />
          </linearGradient>
          <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EE65A8" />
            <stop offset="100%" stopColor="#D94693" />
          </linearGradient>
        </defs>

        {/* Soft decorative background glow */}
        <circle cx="80" cy="90" r="60" fill="#FAF0F5" opacity="0.8" />

        {/* Leaves and Stems */}
        <g stroke="#88B89A" strokeWidth="2.5" strokeLinecap="round">
          <path d="M80 140L80 75" />
          <path d="M78 135C70 110 50 85 45 60" />
          <path d="M82 135C90 110 110 85 115 60" />
          <path d="M76 130C60 105 40 100 28 85" />
          <path d="M84 130C100 105 120 100 132 85" />
        </g>

        {/* Eucalyptus & Sage Leaves */}
        <g fill="#A3CCA8" opacity="0.9">
          <ellipse cx="50" cy="80" rx="9" ry="5" transform="rotate(-35 50 80)" />
          <ellipse cx="110" cy="80" rx="9" ry="5" transform="rotate(35 110 80)" />
          <ellipse cx="62" cy="100" rx="10" ry="6" transform="rotate(-20 62 100)" />
          <ellipse cx="98" cy="100" rx="10" ry="6" transform="rotate(20 98 100)" />
          <ellipse cx="36" cy="72" rx="7" ry="4" transform="rotate(-50 36 72)" />
          <ellipse cx="124" cy="72" rx="7" ry="4" transform="rotate(50 124 72)" />
        </g>

        {/* Blossom 1 - Left Lavender Bloom */}
        <circle cx="45" cy="55" r="14" fill="#E6D3F2" />
        <circle cx="45" cy="55" r="8" fill="#B282D2" />
        <circle cx="45" cy="55" r="3" fill="#FFFFFF" />

        {/* Blossom 2 - Right Soft Coral Rose */}
        <circle cx="115" cy="55" r="14" fill="#FDD7DE" />
        <circle cx="115" cy="55" r="8" fill="#EB7B95" />
        <circle cx="115" cy="55" r="3" fill="#FFFFFF" />

        {/* Blossom 3 - Center Magnificent Magenta Rose */}
        <circle cx="80" cy="45" r="18" fill="url(#roseGrad)" />
        <circle cx="80" cy="45" r="12" fill="#FCEBF4" opacity="0.9" />
        <circle cx="80" cy="45" r="7" fill="#C82A7C" />
        <circle cx="80" cy="45" r="2.5" fill="#FFFFFF" />

        {/* Blossom 4 - Small bud left */}
        <circle cx="28" cy="82" r="8" fill="#F8D6E8" stroke="#D94693" strokeWidth="1.5" />
        <circle cx="28" cy="82" r="3" fill="#D94693" />

        {/* Blossom 5 - Small bud right */}
        <circle cx="132" cy="82" r="8" fill="#F8D6E8" stroke="#D94693" strokeWidth="1.5" />
        <circle cx="132" cy="82" r="3" fill="#D94693" />

        {/* Ceramic Vase */}
        <path
          d="M62 120H98L104 140C108 155 106 175 100 185C95 192 88 194 80 194C72 194 65 192 60 185C54 175 52 155 56 140L62 120Z"
          fill="url(#vaseGrad)"
          stroke="#E8B4CE"
          strokeWidth="2"
        />
        {/* Vase neck rim */}
        <ellipse cx="80" cy="120" rx="18" ry="4" fill="#FAD4E6" stroke="#D94693" strokeWidth="1.2" />
        {/* Vase subtle decorative heart motif */}
        <path
          d="M80 162C78 159 73 155 73 150C73 147 75.5 145 78.5 145C80 145 80 146 80 146C80 146 80 145 81.5 145C84.5 145 87 147 87 150C87 155 82 159 80 162Z"
          fill="#D94693"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}

