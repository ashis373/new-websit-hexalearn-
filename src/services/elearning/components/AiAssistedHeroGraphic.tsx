import React from 'react';

interface AiAssistedHeroGraphicProps {
  className?: string;
}

/**
 * AI Content Authoring hero illustration.
 * Light, editorial composition inspired by the supplied reference:
 * headline on the left, friendly AI robot above an authoring laptop,
 * and a stack of capability panels on the right.
 */
export const AiAssistedHeroGraphic: React.FC<AiAssistedHeroGraphicProps> = ({
  className = '',
}) => {
  return (
    <div className={`ai-assisted-hero ${className}`} role="img" aria-label="AI Content Authoring: an AI assistant helping create learning content, media, assessments and interactive lessons">
      <style>{`
        .ai-assisted-hero {
          position: relative;
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
          overflow: visible;
          border-radius: 0;
          background: transparent;
          box-shadow: none;
          isolation: isolate;
        }
        .ai-assisted-hero svg { display: block; width: 100%; height: auto; position: relative; z-index: 1; }
        .ai-robot-float { animation: aiHeroFloat 4.8s ease-in-out infinite; transform-origin: 505px 180px; }
        .ai-card-float { animation: aiHeroFloat 5.5s ease-in-out infinite; }
        .ai-card-delay { animation-delay: -1.8s; }
        .ai-orbit { animation: aiHeroSpin 24s linear infinite; transform-origin: 502px 184px; }
        .ai-screen-pulse { animation: aiScreenPulse 3s ease-in-out infinite; }
        @keyframes aiHeroFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
        @keyframes aiHeroSpin { to { transform: rotate(360deg); } }
        @keyframes aiScreenPulse { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) {
          .ai-assisted-hero * { animation: none !important; }
        }
        @media (max-width: 640px) {
          .ai-assisted-hero { border-radius: 0; }
        }
      `}</style>

      <svg viewBox="0 0 900 540" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="aih-blueText" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#67C84A" />
            <stop offset="1" stopColor="#3D9F2B" />
          </linearGradient>
          <linearGradient id="aih-robot" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".58" stopColor="#eef6ff" />
            <stop offset="1" stopColor="#b9d7f5" />
          </linearGradient>
          <linearGradient id="aih-robotSide" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00d2d4" />
            <stop offset="1" stopColor="#001238" />
          </linearGradient>
          <linearGradient id="aih-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#eaf3ff" />
          </linearGradient>
          <linearGradient id="aih-laptop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f9fdff" />
            <stop offset=".5" stopColor="#b9c9d9" />
            <stop offset="1" stopColor="#71879d" />
          </linearGradient>
          <linearGradient id="aih-cyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#67C84A" />
            <stop offset="1" stopColor="#00d2d4" />
          </linearGradient>
          <filter id="aih-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#244b73" floodOpacity=".18" />
          </filter>
          <filter id="aih-soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="aih-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Soft studio atmosphere */}
        <ellipse cx="515" cy="205" rx="170" ry="130" fill="#00d2d4" opacity=".075" filter="url(#aih-soft)" />
        <ellipse cx="500" cy="495" rx="270" ry="20" fill="#001238" opacity=".12" filter="url(#aih-soft)" />


        {/* Heading */}
        <g fontFamily="Inter, Arial, sans-serif">
          <text x="48" y="82" fill="#ffffffff" fontSize="49" fontWeight="800" letterSpacing="-2">AI Content</text>
          <text x="48" y="130" fill="#67C84A" fontSize="49" fontWeight="800" letterSpacing="-2">Authoring</text>
          <text x="50" y="164" fill="#ffffffff" fontSize="17" fontWeight="600">Create engaging learning content</text>
          <text x="50" y="188" fill="#ffffffff" fontSize="17" fontWeight="600">faster and easier with AI.</text>
        </g>

        {/* Small content previews on left */}
        <g className="ai-card-float" filter="url(#aih-shadow)">
          <rect x="52" y="248" width="112" height="76" rx="12" fill="#fff" transform="rotate(-7 52 248)" />
          <rect x="66" y="259" width="78" height="5" rx="2.5" fill="#b8d2f1" transform="rotate(-7 66 259)" />
          <rect x="66" y="270" width="68" height="5" rx="2.5" fill="#c8dcf4" transform="rotate(-7 66 270)" />
          <rect x="66" y="281" width="73" height="5" rx="2.5" fill="#c8dcf4" transform="rotate(-7 66 281)" />
          <rect x="66" y="292" width="51" height="5" rx="2.5" fill="#d5e4f5" transform="rotate(-7 66 292)" />
          <path d="M145 300 l5 8 9 2 -8 5 -2 9 -5 -8 -9 -2 8 -5Z" fill="#8063ff" />
        </g>
        <g className="ai-card-float ai-card-delay" filter="url(#aih-shadow)">
          <rect x="42" y="350" width="104" height="68" rx="11" fill="#fff" transform="rotate(-9 42 350)" />
          <rect x="51" y="360" width="87" height="49" rx="7" fill="url(#aih-cyan)" transform="rotate(-9 51 360)" />
          <path d="M55 400 L83 378 L102 393 L117 382 L137 405Z" fill="#73e0d2" transform="rotate(-9 55 400)" />
          <circle cx="119" cy="371" r="6" fill="#fff2a8" />
        </g>
        <g className="ai-card-float" filter="url(#aih-shadow)">
          <rect x="105" y="438" width="112" height="65" rx="10" fill="#fff" transform="rotate(-9 105 438)" />
          <rect x="114" y="447" width="94" height="47" rx="6" fill="#172e68" transform="rotate(-9 114 447)" />
          <path d="M151 456 L151 484 L174 470Z" fill="#fff" transform="rotate(-9 151 456)" />
        </g>

        {/* Dotted content flow */}
        <g fill="none" stroke="#00aeb8" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity=".75">
          <path d="M165 290 C205 286 210 325 250 336" />
          <path d="M145 405 C190 430 205 447 258 455" />
          <path d="M640 140 C676 105 690 104 713 108" />
        </g>
        <g fill="#00aeb8">
          <path d="M245 329 l12 8 -13 4Z" />
          <path d="M252 448 l12 7 -13 5Z" />
        </g>

        {/* Laptop shadow */}
        <ellipse cx="493" cy="495" rx="286" ry="23" fill="#315b80" opacity=".2" filter="url(#aih-soft)" />

        {/* Laptop screen and base */}
        <g filter="url(#aih-shadow)">
          <path d="M276 226 Q275 214 290 214 H652 Q666 214 668 229 L693 448 Q695 460 682 462 L301 462 Q288 461 287 448Z" fill="#172238" />
          <path d="M288 228 Q288 222 296 222 H649 Q656 222 657 230 L679 444 H310Z" fill="url(#aih-screen)" />
          {/* <path d="M252 456 L692 456 L782 497 Q789 501 777 504 L351 531 Q338 532 326 526 L225 474 Q216 469 225 465Z" fill="url(#aih-laptop)" stroke="#8ca3b9" strokeWidth="1.5" /> */}
          <path d="M252 456 L692 456 L782 497 L351 523Z" fill="#dce7f0" opacity=".82" />
          <path d="M407 466 L552 466 L574 478 L427 489Z" fill="#9eafbf" opacity=".72" />
          <path d="M427 468 L550 468 L562 476 L438 484Z" fill="#c6d3df" />
          <path d="M225 474 L351 523 L777 497" fill="none" stroke="#f8fcff" strokeWidth="2" opacity=".8" />
        </g>

        {/* Authoring app interface */}
        <g fontFamily="Inter, Arial, sans-serif">
          <rect x="302" y="237" width="342" height="194" rx="7" fill="#fff" stroke="#c8d9e8" strokeWidth="1.2" />
          <rect x="302" y="237" width="342" height="22" rx="7" fill="#f1f6fc" />
          <circle cx="314" cy="248" r="3" fill="#f47c83" />
          <circle cx="325" cy="248" r="3" fill="#ffc65b" />
          <circle cx="336" cy="248" r="3" fill="#55c98a" />
          <rect x="347" y="244" width="100" height="7" rx="3.5" fill="#d4e2f2" />
          <rect x="310" y="268" width="76" height="155" rx="4" fill="#f5f8fd" />
          <rect x="317" y="278" width="61" height="19" rx="5" fill="#001238" />
          <text x="325" y="291" fontSize="7.5" fill="#fff" fontWeight="700">Generate</text>
          <g fill="#536985" fontSize="8">
            <text x="326" y="311">Outline</text>
            <text x="326" y="330">Content</text>
            <text x="326" y="349">Media</text>
            <text x="326" y="368">Quiz</text>
            <text x="326" y="387">Review</text>
            <text x="326" y="406">Publish</text>
          </g>
          <g fill="none" stroke="#8ca4c0" strokeWidth="1.3">
            <rect x="317" y="304" width="6" height="6" rx="1" />
            <rect x="317" y="323" width="6" height="6" rx="1" />
            <rect x="317" y="342" width="6" height="6" rx="1" />
            <circle cx="320" cy="364" r="3" />
            <circle cx="320" cy="383" r="3" />
            <path d="M317 400 h6 v6 h-6Z" />
          </g>
          <text x="397" y="279" fontSize="10" fontWeight="700" fill="#17365f">Create a course on</text>
          <text x="397" y="292" fontSize="10" fontWeight="700" fill="#17365f">workplace safety for employees</text>
          <rect x="568" y="266" width="65" height="22" rx="5" fill="#67C84A" />
          <text x="583" y="280" fontSize="8" fill="#fff" fontWeight="700">✦ Generate</text>
          <rect x="395" y="302" width="85" height="49" rx="5" fill="#eaf7ed" />
          <rect x="400" y="307" width="75" height="39" rx="3" fill="#b6d8ee" />
          <path d="M400 338 L421 319 L438 331 L453 316 L475 338Z" fill="#63b9a6" />
          <circle cx="461" cy="315" r="5" fill="#ffcf75" />
          <text x="489" y="314" fontSize="8.5" fontWeight="700" fill="#25415f">Workplace Safety</text>
          <rect x="489" y="321" width="137" height="5" rx="2.5" fill="#c7d7e9" />
          <rect x="489" y="332" width="125" height="5" rx="2.5" fill="#d5e1ee" />
          <text x="397" y="367" fontSize="8.5" fontWeight="700" fill="#25415f">Key Topics</text>
          <g fill="#67C84A">
            <circle cx="401" cy="378" r="2" /><circle cx="401" cy="389" r="2" /><circle cx="401" cy="400" r="2" />
          </g>
          <g fill="#c8d8e9">
            <rect x="408" y="376" width="210" height="4" rx="2" />
            <rect x="408" y="387" width="183" height="4" rx="2" />
            <rect x="408" y="398" width="196" height="4" rx="2" />
          </g>
          <g>
            <rect x="395" y="409" width="42" height="17" rx="4" fill="#e6f2ff" />
            <rect x="443" y="409" width="42" height="17" rx="4" fill="#e8f8f0" />
            <rect x="491" y="409" width="42" height="17" rx="4" fill="#f0eaff" />
            <rect x="539" y="409" width="42" height="17" rx="4" fill="#fff3df" />
            <rect x="587" y="409" width="42" height="17" rx="4" fill="#e8f6ff" />
            <g fontSize="7" fontWeight="700" textAnchor="middle">
              <text x="416" y="421" fill="#001238">Text</text>
              <text x="464" y="421" fill="#21a56a">Images</text>
              <text x="512" y="421" fill="#7751d8">Video</text>
              <text x="560" y="421" fill="#d88a19">Quiz</text>
              <text x="608" y="421" fill="#00aeb8">Summary</text>
            </g>
          </g>
        </g>

        {/* Friendly AI robot */}
        <g className="ai-robot-float" filter="url(#aih-shadow)">
          {/* antenna */}
          <path d="M503 80 L508 54" stroke="#001238" strokeWidth="5" strokeLinecap="round" />
          <circle cx="509" cy="49" r="9" fill="#67C84A" />
          <circle cx="506" cy="46" r="3" fill="#8deaff" />
          {/* head side caps */}
          <ellipse cx="424" cy="145" rx="16" ry="25" fill="url(#aih-robotSide)" />
          <ellipse cx="585" cy="145" rx="16" ry="25" fill="url(#aih-robotSide)" />
          {/* head */}
          <rect x="429" y="88" width="151" height="119" rx="43" fill="url(#aih-robot)" stroke="#a9c9ed" strokeWidth="2" />
          <rect x="443" y="103" width="123" height="87" rx="31" fill="#071d49" />
          <path d="M456 115 Q503 93 550 115" fill="none" stroke="#fff" strokeWidth="3" opacity=".7" />
          {/* eyes */}
          <path d="M466 148 Q477 132 488 148" fill="none" stroke="#35d8ff" strokeWidth="5" strokeLinecap="round" filter="url(#aih-glow)" />
          <path d="M518 148 Q529 132 540 148" fill="none" stroke="#35d8ff" strokeWidth="5" strokeLinecap="round" filter="url(#aih-glow)" />
          <path d="M493 171 Q505 179 517 171" fill="none" stroke="#5bdfff" strokeWidth="2.5" strokeLinecap="round" opacity=".75" />
          {/* neck/body */}
          <path d="M475 203 L475 222 Q503 238 532 222 L532 203Z" fill="#d7e9fa" />
          <path d="M447 220 Q503 202 558 220 L581 284 Q503 314 424 284Z" fill="url(#aih-robot)" stroke="#a9c9ed" strokeWidth="2" />
          <path d="M480 232 Q503 226 526 232 L526 268 Q503 278 480 268Z" fill="#eaf5ff" stroke="#c2d9f0" />
          <text x="503" y="260" textAnchor="middle" fontFamily="Inter, Arial" fontSize="20" fontWeight="800" fill="#001238">AI</text>
          {/* left arm waving */}
          <path d="M438 237 Q414 224 397 203" fill="none" stroke="#dcecff" strokeWidth="21" strokeLinecap="round" />
          <path d="M397 203 Q383 188 377 174" fill="none" stroke="#dcecff" strokeWidth="18" strokeLinecap="round" />
          <circle cx="374" cy="168" r="14" fill="url(#aih-robot)" stroke="#a9c9ed" />
          <path d="M366 164 Q359 151 365 145 M375 157 Q376 145 384 143" fill="none" stroke="#dcecff" strokeWidth="7" strokeLinecap="round" />
          {/* right arm */}
          <path d="M560 238 Q581 249 590 271" fill="none" stroke="#dcecff" strokeWidth="20" strokeLinecap="round" />
          <circle cx="593" cy="278" r="12" fill="url(#aih-robot)" stroke="#a9c9ed" />
          {/* small blue joints */}
          <circle cx="438" cy="237" r="9" fill="#00d2d4" />
          <circle cx="560" cy="238" r="9" fill="#00d2d4" />
        </g>

        {/* Sparkles and orbit accents */}
        <g fill="#735bff">
          <path d="M392 120 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5Z" opacity=".85" />
          <path d="M610 77 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4Z" />
          <path d="M363 187 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z" />
        </g>
        <g className="ai-orbit" fill="none" stroke="#36a9f6" strokeWidth="1.6" strokeDasharray="3 8" opacity=".7">
          <ellipse cx="502" cy="183" rx="112" ry="80" />
        </g>
        <circle cx="619" cy="139" r="3" fill="#00b8d7" className="ai-screen-pulse" />

        {/* Right-side capability cards */}
        <g className="ai-card-float" filter="url(#aih-shadow)">
          <rect x="700" y="54" width="174" height="66" rx="14" fill="#fff" stroke="#dce8f5" />
          <rect x="716" y="69" width="35" height="35" rx="7" fill="#f0eaff" />
          <path d="M725 77 H742 V95 H725Z M729 82 H739 M729 87 H739" fill="none" stroke="#8058ee" strokeWidth="2" strokeLinecap="round" />
          <path d="M750 65 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z" fill="#8058ee" />
          <text x="763" y="82" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">Generate</text>
          <text x="763" y="97" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">Content</text>
        </g>
        <g className="ai-card-float ai-card-delay" filter="url(#aih-shadow)">
          <rect x="704" y="132" width="170" height="66" rx="14" fill="#f1fffb" stroke="#d8f1e9" />
          <rect x="719" y="147" width="35" height="35" rx="7" fill="#dcf8ed" />
          <rect x="726" y="155" width="21" height="17" rx="2" fill="none" stroke="#21b879" strokeWidth="2" />
          <circle cx="741" cy="160" r="3" fill="#21b879" />
          <path d="M727 170 l7 -7 5 5 4 -4 5 6" fill="none" stroke="#21b879" strokeWidth="2" />
          <text x="766" y="160" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">Create</text>
          <text x="766" y="175" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">Media</text>
        </g>
        <g className="ai-card-float" filter="url(#aih-shadow)">
          <rect x="704" y="210" width="170" height="66" rx="14" fill="#fffaf1" stroke="#f4e7d2" />
          <rect x="719" y="225" width="35" height="35" rx="7" fill="#fff0d8" />
          <rect x="727" y="232" width="20" height="22" rx="3" fill="none" stroke="#f39a28" strokeWidth="2" />
          <path d="M731 239 l3 3 5 -6 M731 248 l3 3 5 -6" fill="none" stroke="#f39a28" strokeWidth="2" strokeLinecap="round" />
          <text x="766" y="238" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">Build</text>
          <text x="766" y="253" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">Assessments</text>
        </g>
        <g className="ai-card-float ai-card-delay" filter="url(#aih-shadow)">
          <rect x="704" y="288" width="170" height="66" rx="14" fill="#f8f5ff" stroke="#e7defc" />
          <rect x="719" y="303" width="35" height="35" rx="7" fill="#eee7ff" />
          <rect x="726" y="310" width="21" height="19" rx="2" fill="none" stroke="#8a63ef" strokeWidth="2" />
          <path d="M730 316 H743 M730 321 H739 M730 326 H742" stroke="#8a63ef" strokeWidth="1.7" strokeLinecap="round" />
          <text x="766" y="316" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">Design</text>
          <text x="766" y="331" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">Interactive Lessons</text>
        </g>
        <g className="ai-card-float" filter="url(#aih-shadow)">
          <rect x="704" y="366" width="170" height="66" rx="14" fill="#effaff" stroke="#d8edf8" />
          <rect x="719" y="381" width="35" height="35" rx="7" fill="#def5ff" />
          <circle cx="736.5" cy="398.5" r="11" fill="none" stroke="#08a6d4" strokeWidth="2" />
          <path d="M725.5 398.5 H747.5 M736.5 387.5 C731 394 731 403 736.5 409.5 M736.5 387.5 C742 394 742 403 736.5 409.5" fill="none" stroke="#08a6d4" strokeWidth="1.4" />
          <text x="766" y="394" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">Publish</text>
          <text x="766" y="409" fontFamily="Inter, Arial" fontSize="11" fontWeight="700" fill="#15345d">and Deploy</text>
        </g>

        {/* Fine dotted connectors to the feature stack */}
        <g fill="none" stroke="#00aeb8" strokeWidth="1.7" strokeDasharray="2 7" strokeLinecap="round" opacity=".8">
          <path d="M615 183 C659 171 670 159 699 159" />
          <path d="M635 250 C669 246 678 244 700 243" />
          <path d="M635 324 C666 331 680 326 700 321" />
          <path d="M631 386 C664 398 679 399 700 399" />
        </g>
        <g fill="#00aeb8">
          <circle cx="615" cy="183" r="3" /><circle cx="635" cy="250" r="3" />
          <circle cx="635" cy="324" r="3" /><circle cx="631" cy="386" r="3" />
        </g>
      </svg>
    </div>
  );
};

export default AiAssistedHeroGraphic;
