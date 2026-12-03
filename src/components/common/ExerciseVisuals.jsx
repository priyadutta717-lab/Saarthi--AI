import React from 'react';

/**
 * Exercise Visuals & Step Demonstrations
 * Clean, consistent, mature female caregiver illustrations in Saarthi's feminine wellness aesthetic.
 */

// 1. Cat-Cow Stretch Visual (Chair / Mat)
export function CatCowVisual({ className = "w-full h-44" }) {
  return (
    <div className={`relative flex items-center justify-center bg-gradient-to-b from-[#FAF0F5] to-[#FCEBF4] rounded-2xl overflow-hidden p-3 ${className}`}>
      <svg viewBox="0 0 280 180" className="w-full h-full max-h-48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft Background Pillows & Floor Mat */}
        <ellipse cx="140" cy="155" rx="110" ry="16" fill="#F3DDEB" opacity="0.6" />
        {/* Sturdy Chair Outline */}
        <path d="M50 80H80M80 80V150M50 150V80" stroke="#C8B2C4" strokeWidth="3" strokeLinecap="round" />
        <path d="M50 110H80" stroke="#C8B2C4" strokeWidth="2.5" strokeLinecap="round" />

        {/* Woman Seated performing Cat-Cow */}
        {/* Torso & Upper Body in Gentle Arch */}
        <path d="M75 110C95 100 125 95 140 105C155 115 150 135 145 150" fill="#F8D6E8" stroke="#D94693" strokeWidth="2.5" strokeLinecap="round" />
        {/* Head & Peaceful Face */}
        <circle cx="150" cy="80" r="14" fill="#FED7C3" />
        <circle cx="152" cy="74" r="15" fill="#29213A" />
        <path d="M152 82C154 84 158 84 160 82" stroke="#B84A65" strokeWidth="1.5" strokeLinecap="round" />
        {/* Gentle Arms Resting on Knees */}
        <path d="M130 95C140 105 160 115 175 118" stroke="#FED7C3" strokeWidth="5" strokeLinecap="round" />
        {/* Legs Seated Comfortably */}
        <path d="M145 140C165 140 180 142 195 145M195 145V155" stroke="#6B246B" strokeWidth="6" strokeLinecap="round" />

        {/* Breath Motion Wave (Inhale Arch / Exhale Curve) */}
        <path d="M120 70C130 62 145 62 155 70" stroke="#D94693" strokeWidth="2" strokeDasharray="3 3" />
        <path d="M170 65C175 62 185 65 190 72" stroke="#78B896" strokeWidth="2" strokeLinecap="round" />
        <text x="140" y="35" textAnchor="middle" fill="#6B246B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          Gentle Inhale • Arch & Breathe
        </text>
      </svg>
    </div>
  );
}

// 2. Seated Back Stretch & Twist Visual
export function SeatedTwistVisual({ className = "w-full h-44" }) {
  return (
    <div className={`relative flex items-center justify-center bg-gradient-to-b from-[#FAF0F5] to-[#FCEBF4] rounded-2xl overflow-hidden p-3 ${className}`}>
      <svg viewBox="0 0 280 180" className="w-full h-full max-h-48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="140" cy="155" rx="105" ry="15" fill="#F3DDEB" opacity="0.6" />
        {/* Chair */}
        <path d="M90 75V150M90 115H140M140 115V150" stroke="#C8B2C4" strokeWidth="3" strokeLinecap="round" />

        {/* Woman Body Twisting Gently to Side */}
        <path d="M110 115C115 90 135 85 145 115" fill="#F8D6E8" stroke="#D94693" strokeWidth="2.5" />
        {/* Head Looking Over Shoulder */}
        <circle cx="135" cy="65" r="14" fill="#FED7C3" />
        <circle cx="132" cy="60" r="15" fill="#29213A" />
        {/* Right Arm across to left knee */}
        <path d="M125 90C135 100 155 110 165 118" stroke="#FED7C3" strokeWidth="5" strokeLinecap="round" />
        {/* Left Hand on Chair Back */}
        <path d="M115 90C100 95 95 105 92 115" stroke="#FED7C3" strokeWidth="4.5" strokeLinecap="round" />
        {/* Feet Flat */}
        <path d="M140 120C155 125 165 130 170 155" stroke="#6B246B" strokeWidth="6" strokeLinecap="round" />

        {/* Gentle Rotation Indicator Arrow */}
        <path d="M165 75C175 85 175 100 168 110" stroke="#D94693" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 3" />
        <polygon points="168,110 162,102 172,104" fill="#D94693" />

        <text x="140" y="35" textAnchor="middle" fill="#6B246B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          Soft Torso Twist • Look Back
        </text>
      </svg>
    </div>
  );
}

// 3. Shoulder Rolls & Chest Opener Visual
export function ShoulderRollVisual({ className = "w-full h-44" }) {
  return (
    <div className={`relative flex items-center justify-center bg-gradient-to-b from-[#FAF0F5] to-[#FCEBF4] rounded-2xl overflow-hidden p-3 ${className}`}>
      <svg viewBox="0 0 280 180" className="w-full h-full max-h-48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="140" cy="155" rx="90" ry="14" fill="#F3DDEB" opacity="0.6" />

        {/* Standing / Seated Woman with Open Heart */}
        <path d="M120 150C118 110 125 85 140 85C155 85 162 110 160 150" fill="#FCEBF4" stroke="#D94693" strokeWidth="2.5" />
        {/* Head */}
        <circle cx="140" cy="58" r="14" fill="#FED7C3" />
        <circle cx="140" cy="52" r="15" fill="#29213A" />
        {/* Gentle smile */}
        <path d="M136 62C138 65 142 65 144 62" stroke="#B84A65" strokeWidth="1.5" strokeLinecap="round" />

        {/* Arms Relaxed Backwards */}
        <path d="M122 88C108 100 105 120 112 135" stroke="#FED7C3" strokeWidth="5" strokeLinecap="round" />
        <path d="M158 88C172 100 175 120 168 135" stroke="#FED7C3" strokeWidth="5" strokeLinecap="round" />

        {/* Circular Roll Motion Arrows around Shoulders */}
        <path d="M102 78C100 90 108 98 116 94" stroke="#D94693" strokeWidth="2" strokeLinecap="round" />
        <polygon points="102,78 100,85 107,82" fill="#D94693" />

        <path d="M178 78C180 90 172 98 164 94" stroke="#D94693" strokeWidth="2" strokeLinecap="round" />
        <polygon points="178,78 180,85 173,82" fill="#D94693" />

        <text x="140" y="30" textAnchor="middle" fill="#6B246B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          Roll Backward • Open Chest
        </text>
      </svg>
    </div>
  );
}

// 4. Child's Pose Restorative Rest Visual
export function ChildsPoseVisual({ className = "w-full h-44" }) {
  return (
    <div className={`relative flex items-center justify-center bg-gradient-to-b from-[#FAF0F5] to-[#FCEBF4] rounded-2xl overflow-hidden p-3 ${className}`}>
      <svg viewBox="0 0 280 180" className="w-full h-full max-h-48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="140" cy="155" rx="115" ry="16" fill="#F3DDEB" opacity="0.6" />
        <rect x="40" y="140" width="200" height="12" rx="6" fill="#E8D4E3" />

        {/* Woman Resting in Child's Pose */}
        {/* Hips Back on Heels */}
        <ellipse cx="205" cy="132" rx="20" ry="15" fill="#6B246B" />
        {/* Curving Relaxed Spine */}
        <path d="M200 125C175 110 140 115 110 130" stroke="#D94693" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* Torso resting on pillow */}
        <ellipse cx="130" cy="140" rx="35" ry="12" fill="#FCEBF4" stroke="#F3DDEB" />
        {/* Head Resting on Cushion */}
        <circle cx="95" cy="135" r="13" fill="#FED7C3" />
        <circle cx="95" cy="130" r="14" fill="#29213A" />
        {/* Arms Reaching Softly Forward */}
        <path d="M140 125C115 130 85 140 60 142" stroke="#FED7C3" strokeWidth="4.5" strokeLinecap="round" />

        {/* Calming sparkle sparkles */}
        <circle cx="80" cy="90" r="3" fill="#D94693" />
        <circle cx="160" cy="80" r="2.5" fill="#78B896" />
        <text x="140" y="40" textAnchor="middle" fill="#6B246B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          Rest Spine & Hips • Deep Breaths
        </text>
      </svg>
    </div>
  );
}

// 5. Seated Knee Extensions & Pumps Visual
export function KneeExtensionVisual({ className = "w-full h-44" }) {
  return (
    <div className={`relative flex items-center justify-center bg-gradient-to-b from-[#FAF0F5] to-[#FCEBF4] rounded-2xl overflow-hidden p-3 ${className}`}>
      <svg viewBox="0 0 280 180" className="w-full h-full max-h-48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="140" cy="155" rx="100" ry="15" fill="#F3DDEB" opacity="0.6" />
        {/* Chair */}
        <path d="M70 70V150M70 110H120M120 110V150" stroke="#C8B2C4" strokeWidth="3" strokeLinecap="round" />

        {/* Seated Woman */}
        <path d="M95 110C95 85 110 80 120 110" fill="#F8D6E8" stroke="#D94693" strokeWidth="2.5" />
        <circle cx="115" cy="62" r="13" fill="#FED7C3" />
        <circle cx="113" cy="58" r="14" fill="#29213A" />
        {/* Left leg resting */}
        <path d="M118 115V150" stroke="#6B246B" strokeWidth="6" strokeLinecap="round" />
        {/* Right Leg Extending Straight Forward */}
        <path d="M120 115L185 115" stroke="#D94693" strokeWidth="6" strokeLinecap="round" />
        <polygon points="185,110 195,115 185,120" fill="#D94693" />

        {/* Upward Movement Arrow */}
        <path d="M150 135C165 130 175 125 180 120" stroke="#78B896" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />

        <text x="140" y="32" textAnchor="middle" fill="#6B246B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          Extend Leg Gently • Hold 3 Sec
        </text>
      </svg>
    </div>
  );
}

// 6. Gentle Ankle Circles & Calf Raises Visual
export function AnkleCirclesVisual({ className = "w-full h-44" }) {
  return (
    <div className={`relative flex items-center justify-center bg-gradient-to-b from-[#FAF0F5] to-[#FCEBF4] rounded-2xl overflow-hidden p-3 ${className}`}>
      <svg viewBox="0 0 280 180" className="w-full h-full max-h-48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="140" cy="155" rx="105" ry="15" fill="#F3DDEB" opacity="0.6" />
        {/* Chair */}
        <path d="M80 80V150M80 115H130M130 115V150" stroke="#C8B2C4" strokeWidth="3" strokeLinecap="round" />

        {/* Woman Body */}
        <path d="M105 115C105 90 120 85 130 115" fill="#F8D6E8" stroke="#D94693" strokeWidth="2.5" />
        <circle cx="125" cy="65" r="13" fill="#FED7C3" />
        <circle cx="123" cy="60" r="14" fill="#29213A" />

        {/* Leg Lifted for Ankle Rotation */}
        <path d="M130 118L165 130L190 135" stroke="#6B246B" strokeWidth="6" strokeLinecap="round" />

        {/* Circular Rotation Arrows around Ankle */}
        <circle cx="190" cy="135" r="16" stroke="#D94693" strokeWidth="2" strokeDasharray="4 3" />
        <polygon points="190,119 196,115 194,123" fill="#D94693" />

        <text x="140" y="32" textAnchor="middle" fill="#6B246B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          Slow Ankle Circles • 10 Times
        </text>
      </svg>
    </div>
  );
}

// 7. 4-7-8 Breathing & Gentle Neck Tilt Visual
export function DeepBreathingVisual({ className = "w-full h-44" }) {
  return (
    <div className={`relative flex items-center justify-center bg-gradient-to-b from-[#FAF0F5] to-[#FCEBF4] rounded-2xl overflow-hidden p-3 ${className}`}>
      <svg viewBox="0 0 280 180" className="w-full h-full max-h-48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="140" cy="155" rx="90" ry="14" fill="#F3DDEB" opacity="0.6" />

        {/* Peaceful Woman in Meditation Posture with Soft Neck Tilt */}
        <path d="M115 148C110 115 125 95 140 95C155 95 170 115 165 148" fill="#FCEBF4" stroke="#D94693" strokeWidth="2.5" />
        {/* Softly Tilted Head */}
        <circle cx="146" cy="65" r="14" fill="#FED7C3" />
        <circle cx="144" cy="59" r="15" fill="#29213A" />
        <path d="M142 69C145 71 149 71 152 69" stroke="#B84A65" strokeWidth="1.5" strokeLinecap="round" />

        {/* Hands in Lap / Heart */}
        <path d="M125 105C135 120 145 120 155 105" stroke="#FED7C3" strokeWidth="4.5" strokeLinecap="round" />

        {/* Glowing Calming Ripples */}
        <circle cx="140" cy="90" r="35" stroke="#D94693" strokeWidth="1.5" opacity="0.3" strokeDasharray="4 4" />
        <circle cx="140" cy="90" r="50" stroke="#78B896" strokeWidth="1.2" opacity="0.3" strokeDasharray="4 4" />

        <text x="140" y="30" textAnchor="middle" fill="#6B246B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          Inhale 4s • Hold 7s • Exhale 8s
        </text>
      </svg>
    </div>
  );
}

// 8. Chair Sit-to-Stand Stability Visual
export function ChairSitToStandVisual({ className = "w-full h-44" }) {
  return (
    <div className={`relative flex items-center justify-center bg-gradient-to-b from-[#FAF0F5] to-[#FCEBF4] rounded-2xl overflow-hidden p-3 ${className}`}>
      <svg viewBox="0 0 280 180" className="w-full h-full max-h-48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="140" cy="155" rx="100" ry="15" fill="#F3DDEB" opacity="0.6" />
        {/* Chair */}
        <path d="M60 85V150M60 115H100M100 115V150" stroke="#C8B2C4" strokeWidth="3" strokeLinecap="round" />

        {/* Woman Rising Steady from Chair */}
        <path d="M120 135L145 90C148 85 158 85 160 90L165 148" fill="#FCEBF4" stroke="#D94693" strokeWidth="2.5" />
        {/* Head */}
        <circle cx="152" cy="58" r="13" fill="#FED7C3" />
        <circle cx="150" cy="54" r="14" fill="#29213A" />
        {/* Arms Crossed at Chest for Balance */}
        <path d="M140 85C148 95 158 95 165 85" stroke="#FED7C3" strokeWidth="5" strokeLinecap="round" />

        {/* Rising Motion Arrow */}
        <path d="M185 140V75" stroke="#3FB950" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="185,70 180,78 190,78" fill="#3FB950" />

        <text x="140" y="30" textAnchor="middle" fill="#6B246B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          Push Through Heels • Rise Tall
        </text>
      </svg>
    </div>
  );
}

// Step Visual Placeholder Component for Modal Steps
export function StepIllustrationBadge({ stepNumber, title }) {
  return (
    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FAF0F5] to-[#FCEBF4] border border-[#F3DDEB] flex flex-col items-center justify-center shrink-0 shadow-xs">
      <span className="text-[10px] font-bold text-[#D94693] uppercase tracking-wider">Step</span>
      <span className="text-xl font-extrabold text-[#6B246B]">{stepNumber}</span>
    </div>
  );
}
