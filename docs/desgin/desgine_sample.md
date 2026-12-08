{/* ========================================================================= */}
      {/* 04. INTEGRATED 5-DISCIPLINE CAPABILITY CONSTELLATION (COMPACT CONSOLE)   */}
      {/* ========================================================================= */}
      <section className="section" style={{ padding: 'clamp(3rem, 4.5vw, 4.5rem) 0', backgroundColor: 'var(--bg-secondary, #f8fafc)', borderBottom: '1px solid var(--border-light, #e2e8f0)', position: 'relative' }}>
        <style>{`
          @keyframes corePulseMini {
            0%, 100% { transform: scale(1); opacity: 0.7; }
            50% { transform: scale(1.15); opacity: 1; }
          }
          @keyframes pathDashFlow {
            from { stroke-dashoffset: 24; }
            to { stroke-dashoffset: 0; }
          }
          .constellation-compact-tab {
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .constellation-compact-tab:hover {
            background-color: rgba(255, 255, 255, 0.12) !important;
            border-color: rgba(255, 255, 255, 0.3) !important;
          }
          @media (max-width: 860px) {
            .about-compact-constellation-body {
              grid-template-columns: 1fr !important;
              gap: 1.25rem !important;
            }
          }
        `}</style>

        <div className="container-wide">
          {/* Compact Header */}
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2rem auto' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.6rem' }}>
              <Layers size={13} color="var(--brand-primary)" />
              <span>Capability constellation</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.75rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Five integrated capabilities in one delivery partner
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
              Synchronized practices collaborate through unified engineering gates to solve complex enterprise challenges.
            </p>
          </div>

          {/* Unified Compact Console Card */}
          <div
            style={{
              maxWidth: '1080px',
              margin: '0 auto',
              backgroundColor: '#000e24',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: '0 20px 45px -10px rgba(0, 12, 34, 0.35), 0 0 25px rgba(0, 210, 212, 0.06)',
              overflow: 'hidden'
            }}
          >
            {/* Top Compact Tab Strip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 1rem',
                backgroundColor: 'rgba(0, 23, 56, 0.95)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                gap: '0.75rem',
                flexWrap: 'wrap'
              }}
            >
              {/* Console Label */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--brand-accent-vibrant, #67C84A)',
                  boxShadow: '0 0 8px #67C84A'
                }} />
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.85)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  SYNCHRONIZED PRACTICES
                </span>
              </div>

              {/* 5 Compact Navigation Tabs */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  flexWrap: 'wrap'
                }}
              >
                {(['elearning', 'software', 'qa', 'multimedia', 'digital'] as DisciplineKey[]).map((key) => {
                  const d = disciplinesData[key];
                  const Icon = d.icon;
                  const isActive = activeDiscipline === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveDiscipline(key)}
                      className="constellation-compact-tab"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.45rem 0.8rem',
                        borderRadius: '8px',
                        backgroundColor: isActive ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                        border: isActive ? `1.5px solid ${d.hexColor}` : '1px solid rgba(255, 255, 255, 0.08)',
                        color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
                        fontSize: '0.78rem',
                        fontWeight: isActive ? 800 : 600,
                        cursor: 'pointer',
                        boxShadow: isActive ? `0 0 12px ${d.hexColor}35` : 'none',
                        outline: 'none'
                      }}
                    >
                      <Icon size={14} color={isActive ? d.hexColor : 'rgba(255, 255, 255, 0.6)'} />
                      <span>{d.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Console Content: 2 Columns (Left: Compact SVG Line Graph / Right: Active Info) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.1fr 0.9fr',
                gap: '1.75rem',
                padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                alignItems: 'stretch',
                minHeight: '360px'
              }}
              className="about-compact-constellation-body"
            >
              {/* Left Column: High-Visibility SVG Animated Constellation Line Graph */}
              <div
                style={{
                  position: 'relative',
                  backgroundColor: 'rgba(0, 18, 44, 0.8)',
                  borderRadius: '12px',
                  padding: '1rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  minHeight: '320px'
                }}
              >
                {/* Ambient Core Radial Flare */}
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '240px',
                  height: '240px',
                  background: `radial-gradient(circle, ${disciplinesData[activeDiscipline].hexColor}28 0%, transparent 70%)`,
                  pointerEvents: 'none',
                  transition: 'background 0.35s ease'
                }} />

                {/* Animated Line Graph SVG Canvas */}
                <svg
                  viewBox="0 0 500 280"
                  style={{ width: '100%', height: 'auto', maxHeight: '280px', overflow: 'visible' }}
                  aria-label="HexaLearn Capability Constellation Line Graph"
                >
                  <defs>
                    <filter id="cMiniGlow" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Concentric Radar Guide Rings (Clearly Visible) */}
                  <circle cx="250" cy="135" r="155" fill="none" stroke="rgba(0, 210, 212, 0.18)" strokeDasharray="4 6" strokeWidth="1" />
                  <circle cx="250" cy="135" r="112" fill="none" stroke="rgba(255, 255, 255, 0.22)" strokeDasharray="4 4" strokeWidth="1.2" />
                  <circle cx="250" cy="135" r="65" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeDasharray="3 3" strokeWidth="1" />

                  {/* Geometric Inter-Node Constellation Mesh Polygon */}
                  <polygon
                    points="250,44 425,75 395,215 105,215 75,75"
                    fill="rgba(0, 210, 212, 0.04)"
                    stroke="rgba(255, 255, 255, 0.28)"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />

                  {/* 5 Animated Bezier Line Conduits */}
                  {/* 1. QA (Top Center: 250, 44) */}
                  <path
                    d="M 250 135 C 250 95 250 65 250 48"
                    fill="none"
                    stroke={activeDiscipline === 'qa' ? '#67C84A' : '#67C84A'}
                    opacity={activeDiscipline === 'qa' ? 1 : 0.55}
                    strokeWidth={activeDiscipline === 'qa' ? '3.8' : '2'}
                    filter={activeDiscipline === 'qa' ? 'url(#cMiniGlow)' : undefined}
                    style={{ transition: 'all 0.25s ease' }}
                  />
                  <circle r={activeDiscipline === 'qa' ? '4.5' : '3'} fill="#67C84A" filter="url(#cMiniGlow)">
                    <animateMotion dur="2s" repeatCount="indefinite" path="M 250 135 C 250 95 250 65 250 48" />
                  </circle>

                  {/* 2. eLearning (Top-Left: 75, 75) */}
                  <path
                    d="M 250 135 C 170 135 115 105 78 78"
                    fill="none"
                    stroke={activeDiscipline === 'elearning' ? '#00d2d4' : '#00d2d4'}
                    opacity={activeDiscipline === 'elearning' ? 1 : 0.55}
                    strokeWidth={activeDiscipline === 'elearning' ? '3.8' : '2'}
                    filter={activeDiscipline === 'elearning' ? 'url(#cMiniGlow)' : undefined}
                    style={{ transition: 'all 0.25s ease' }}
                  />
                  <circle r={activeDiscipline === 'elearning' ? '4.5' : '3'} fill="#00d2d4" filter="url(#cMiniGlow)">
                    <animateMotion dur="2.4s" repeatCount="indefinite" path="M 250 135 C 170 135 115 105 78 78" />
                  </circle>

                  {/* 3. Software (Top-Right: 425, 75) */}
                  <path
                    d="M 250 135 C 330 135 385 105 422 78"
                    fill="none"
                    stroke={activeDiscipline === 'software' ? '#38bdf8' : '#38bdf8'}
                    opacity={activeDiscipline === 'software' ? 1 : 0.55}
                    strokeWidth={activeDiscipline === 'software' ? '3.8' : '2'}
                    filter={activeDiscipline === 'software' ? 'url(#cMiniGlow)' : undefined}
                    style={{ transition: 'all 0.25s ease' }}
                  />
                  <circle r={activeDiscipline === 'software' ? '4.5' : '3'} fill="#38bdf8" filter="url(#cMiniGlow)">
                    <animateMotion dur="2.2s" repeatCount="indefinite" path="M 250 135 C 330 135 385 105 422 78" />
                  </circle>

                  {/* 4. Multimedia (Bottom-Left: 105, 215) */}
                  <path
                    d="M 250 135 C 170 155 125 190 108 212"
                    fill="none"
                    stroke={activeDiscipline === 'multimedia' ? '#ffcd26' : '#ffcd26'}
                    opacity={activeDiscipline === 'multimedia' ? 1 : 0.55}
                    strokeWidth={activeDiscipline === 'multimedia' ? '3.8' : '2'}
                    filter={activeDiscipline === 'multimedia' ? 'url(#cMiniGlow)' : undefined}
                    style={{ transition: 'all 0.25s ease' }}
                  />
                  <circle r={activeDiscipline === 'multimedia' ? '4.5' : '3'} fill="#ffcd26" filter="url(#cMiniGlow)">
                    <animateMotion dur="2.6s" repeatCount="indefinite" path="M 250 135 C 170 155 125 190 108 212" />
                  </circle>

                  {/* 5. Digital (Bottom-Right: 395, 215) */}
                  <path
                    d="M 250 135 C 330 155 375 190 392 212"
                    fill="none"
                    stroke={activeDiscipline === 'digital' ? '#10b981' : '#10b981'}
                    opacity={activeDiscipline === 'digital' ? 1 : 0.55}
                    strokeWidth={activeDiscipline === 'digital' ? '3.8' : '2'}
                    filter={activeDiscipline === 'digital' ? 'url(#cMiniGlow)' : undefined}
                    style={{ transition: 'all 0.25s ease' }}
                  />
                  <circle r={activeDiscipline === 'digital' ? '4.5' : '3'} fill="#10b981" filter="url(#cMiniGlow)">
                    <animateMotion dur="2.3s" repeatCount="indefinite" path="M 250 135 C 330 155 375 190 392 212" />
                  </circle>

                  {/* Central Hub */}
                  <circle
                    cx="250"
                    cy="135"
                    r="46"
                    fill="none"
                    stroke="var(--brand-cyan-300, #00d2d4)"
                    strokeWidth="1.2"
                    opacity="0.5"
                    style={{ animation: 'corePulseMini 3s ease-in-out infinite' }}
                  />
                  <circle
                    cx="250"
                    cy="135"
                    r="36"
                    fill="rgba(0, 23, 56, 0.98)"
                    stroke="var(--brand-cyan-300, #00d2d4)"
                    strokeWidth="2.2"
                    filter="url(#nodeGlow)"
                  />
                  <text x="250" y="132" fill="#ffffff" fontSize="9.5" fontWeight="900" textAnchor="middle" letterSpacing="0.08em">
                    HexaLearn
                  </text>
                  <text x="250" y="144" fill="var(--brand-cyan-300, #00d2d4)" fontSize="7" fontWeight="800" textAnchor="middle" letterSpacing="0.06em">
                    SYNTHESIS
                  </text>

                  {/* ============================================================= */}
                  {/* 5 NODES WITH GENEROUS GAPS FROM CIRCLES                       */}
                  {/* ============================================================= */}

                  {/* 1. QA Node (Top Center: 250, 44) */}
                  <g onClick={() => setActiveDiscipline('qa')} style={{ cursor: 'pointer' }}>
                    <circle
                      cx="250"
                      cy="44"
                      r={activeDiscipline === 'qa' ? '22' : '17'}
                      fill={activeDiscipline === 'qa' ? 'rgba(103, 200, 74, 0.35)' : 'rgba(0, 23, 56, 0.95)'}
                      stroke="#67C84A"
                      strokeWidth={activeDiscipline === 'qa' ? '2.5' : '1.8'}
                      filter={activeDiscipline === 'qa' ? 'url(#nodeGlow)' : undefined}
                      style={{ transition: 'all 0.25s ease' }}
                    />
                    <circle cx="250" cy="44" r={activeDiscipline === 'qa' ? '8' : '6'} fill="#67C84A" />
                    {/* Generous Gap: Text above node */}
                    <text x="250" y="16" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle" letterSpacing="0.03em">
                      Quality Assurance
                    </text>
                  </g>

                  {/* 2. eLearning Node (Top-Left: 75, 75) */}
                  <g onClick={() => setActiveDiscipline('elearning')} style={{ cursor: 'pointer' }}>
                    <circle
                      cx="75"
                      cy="75"
                      r={activeDiscipline === 'elearning' ? '22' : '17'}
                      fill={activeDiscipline === 'elearning' ? 'rgba(0, 210, 212, 0.35)' : 'rgba(0, 23, 56, 0.95)'}
                      stroke="#00d2d4"
                      strokeWidth={activeDiscipline === 'elearning' ? '2.5' : '1.8'}
                      filter={activeDiscipline === 'elearning' ? 'url(#nodeGlow)' : undefined}
                      style={{ transition: 'all 0.25s ease' }}
                    />
                    <circle cx="75" cy="75" r={activeDiscipline === 'elearning' ? '8' : '6'} fill="#00d2d4" />
                    {/* Generous Gap: Text below node with 24px clearance */}
                    <text x="75" y="118" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle" letterSpacing="0.03em">
                      eLearning & LXD
                    </text>
                    <text x="75" y="130" fill="#00d2d4" fontSize="8" fontWeight="700" textAnchor="middle">
                      Instructional Architecture
                    </text>
                  </g>

                  {/* 3. Software Node (Top-Right: 425, 75) */}
                  <g onClick={() => setActiveDiscipline('software')} style={{ cursor: 'pointer' }}>
                    <circle
                      cx="425"
                      cy="75"
                      r={activeDiscipline === 'software' ? '22' : '17'}
                      fill={activeDiscipline === 'software' ? 'rgba(56, 189, 248, 0.35)' : 'rgba(0, 23, 56, 0.95)'}
                      stroke="#38bdf8"
                      strokeWidth={activeDiscipline === 'software' ? '2.5' : '1.8'}
                      filter={activeDiscipline === 'software' ? 'url(#nodeGlow)' : undefined}
                      style={{ transition: 'all 0.25s ease' }}
                    />
                    <circle cx="425" cy="75" r={activeDiscipline === 'software' ? '8' : '6'} fill="#38bdf8" />
                    {/* Generous Gap: Text below node with 24px clearance */}
                    <text x="425" y="118" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle" letterSpacing="0.03em">
                      Software & Cloud
                    </text>
                    <text x="425" y="130" fill="#38bdf8" fontSize="8" fontWeight="700" textAnchor="middle">
                      Custom LMS & APIs
                    </text>
                  </g>

                  {/* 4. Multimedia Node (Bottom-Left: 105, 215) */}
                  <g onClick={() => setActiveDiscipline('multimedia')} style={{ cursor: 'pointer' }}>
                    <circle
                      cx="105"
                      cy="215"
                      r={activeDiscipline === 'multimedia' ? '22' : '17'}
                      fill={activeDiscipline === 'multimedia' ? 'rgba(255, 205, 38, 0.35)' : 'rgba(0, 23, 56, 0.95)'}
                      stroke="#ffcd26"
                      strokeWidth={activeDiscipline === 'multimedia' ? '2.5' : '1.8'}
                      filter={activeDiscipline === 'multimedia' ? 'url(#nodeGlow)' : undefined}
                      style={{ transition: 'all 0.25s ease' }}
                    />
                    <circle cx="105" cy="215" r={activeDiscipline === 'multimedia' ? '8' : '6'} fill="#ffcd26" />
                    {/* Generous Gap: Text below node with 24px clearance */}
                    <text x="105" y="258" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle" letterSpacing="0.03em">
                      Multimedia & 3D
                    </text>
                    <text x="105" y="270" fill="#ffcd26" fontSize="8" fontWeight="700" textAnchor="middle">
                      Simulation & Video
                    </text>
                  </g>

                  {/* 5. Digital Growth Node (Bottom-Right: 395, 215) */}
                  <g onClick={() => setActiveDiscipline('digital')} style={{ cursor: 'pointer' }}>
                    <circle
                      cx="395"
                      cy="215"
                      r={activeDiscipline === 'digital' ? '22' : '17'}
                      fill={activeDiscipline === 'digital' ? 'rgba(16, 185, 129, 0.35)' : 'rgba(0, 23, 56, 0.95)'}
                      stroke="#10b981"
                      strokeWidth={activeDiscipline === 'digital' ? '2.5' : '1.8'}
                      filter={activeDiscipline === 'digital' ? 'url(#nodeGlow)' : undefined}
                      style={{ transition: 'all 0.25s ease' }}
                    />
                    <circle cx="395" cy="215" r={activeDiscipline === 'digital' ? '8' : '6'} fill="#10b981" />
                    {/* Generous Gap: Text below node with 24px clearance */}
                    <text x="395" y="258" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle" letterSpacing="0.03em">
                      Digital Growth
                    </text>
                    <text x="395" y="270" fill="#10b981" fontSize="8" fontWeight="700" textAnchor="middle">
                      Search & Telemetry
                    </text>
                  </g>
                </svg>
              </div>

              {/* Right Column: Active Discipline Deep Dive Details (Fixed Height - Zero Jerk) */}
              <div
                style={{
                  color: '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '320px'
                }}
              >
                <div>
                  {/* Discipline Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: `${disciplinesData[activeDiscipline].hexColor}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `1px solid ${disciplinesData[activeDiscipline].hexColor}40`,
                      flexShrink: 0
                    }}>
                      {React.createElement(disciplinesData[activeDiscipline].icon, {
                        size: 18,
                        color: disciplinesData[activeDiscipline].hexColor
                      })}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', margin: 0, lineHeight: 1.2 }}>
                        {disciplinesData[activeDiscipline].name}
                      </h3>
                      <div style={{ fontSize: '0.74rem', color: disciplinesData[activeDiscipline].hexColor, fontWeight: 700, marginTop: '2px' }}>
                        {disciplinesData[activeDiscipline].role}
                      </div>
                    </div>
                  </div>

                  {/* Fixed-Height Description (Zero layout shift on tab change) */}
                  <p style={{
                    fontSize: '0.88rem',
                    color: '#cbd5e1',
                    lineHeight: 1.6,
                    margin: '0 0 1rem 0',
                    minHeight: '4.4rem'
                  }}>
                    {disciplinesData[activeDiscipline].desc}
                  </p>

                  {/* Delivery Highlights Tags */}
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.45rem' }}>
                      Delivery Standards & Gates
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', minHeight: '56px' }}>
                      {disciplinesData[activeDiscipline].highlights.map((item, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            color: '#ffffff',
                            backgroundColor: 'rgba(255, 255, 255, 0.06)',
                            padding: '0.25rem 0.55rem',
                            borderRadius: '5px',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            height: 'fit-content'
                          }}
                        >
                          <CheckCircle2 size={11} color={disciplinesData[activeDiscipline].hexColor} />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action CTA */}
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(disciplinesData[activeDiscipline].link)}
                    className="btn btn-primary"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.65rem 1.15rem',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      borderRadius: '8px',
                      width: '100%',
                      justifyContent: 'center'
                    }}
                  >
                    <span>Explore {disciplinesData[activeDiscipline].name.toLowerCase()} architecture</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      
      {/* ========================================================================= */}
      {/* 05. GLOBAL OPERATING MODEL & SECTOR BREADTH (HIGH-TECH BLUEPRINT)         */}
      {/* ========================================================================= */}
      <section className="section-dark" style={{
        padding: 'clamp(4rem, 6vw, 6rem) 0',
        backgroundColor: '#000c22',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        {/* Ambient Neon Aurora Flares */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            left: '5%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 210, 212, 0.14) 0%, rgba(103, 200, 74, 0.08) 45%, transparent 70%)',
            filter: 'blur(70px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-15%',
            right: '5%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 69, 147, 0.35) 0%, transparent 70%)',
            filter: 'blur(80px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        {/* Precision Structural Vector Grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(to right, rgba(0, 210, 212, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.07) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.6,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Section Header */}
          <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem', textAlign: 'center' }}>
            <div className="badge-pill dark" style={{ margin: '0 auto 1rem' }}>
              <Globe2 size={13} color="var(--brand-cyan-300)" />
              <span>Global operating identity</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', fontWeight: 800, margin: '0 0 1.25rem 0', color: '#ffffff', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Multi-Region Enterprise Operations & Delivery
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: '0 auto', maxWidth: '750px' }}>
              HexaLearn operates through a coordinated global model, combining senior client leadership in key business hubs with specialized engineering teams across the US, Europe, UAE, and APAC time zones.
            </p>
          </div>

          {/* Monolithic Multi-Tier Architecture Container */}
          <div
            style={{
              maxWidth: '1160px',
              margin: '0 auto 3.5rem',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(0, 210, 212, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.12)'
            }}
          >
            {/* Terminal Top Status Bar */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 1.75rem',
              backgroundColor: 'rgba(0, 23, 56, 0.95)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--brand-accent-vibrant, #67C84A)',
                  boxShadow: '0 0 10px #67C84A'
                }} />
                <span style={{
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}>
                  HexaLearn global operating architecture
                </span>
              </div>
              <div style={{
                fontSize: '0.75rem',
                color: 'var(--brand-cyan-300, #00d2d4)',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}>
                Three synchronized operating tiers
              </div>
            </div>

            {/* Operating Tiers Stack */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'rgba(255, 255, 255, 0.08)' }}>

              {/* Tier 01: Client Leadership */}
              <div style={{
                backgroundColor: '#001433',
                padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                borderLeft: '5px solid var(--brand-cyan-300, #00d2d4)',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                gap: '2.5rem',
                alignItems: 'center'
              }} className="about-tier-grid">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(0, 210, 212, 0.12)',
                      color: 'var(--brand-cyan-300, #00d2d4)',
                      border: '1px solid rgba(0, 210, 212, 0.35)'
                    }}>
                      <Users size={13} />
                      <span>01 · Client leadership & governance</span>
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Primary hubs
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.65rem' }}>
                    Practice director accountability & executive steering
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
                    Every enterprise engagement is steered directly by seasoned Practice Directors who lead strategic roadmapping, architecture governance, and SLA accountability aligned with client business goals.
                  </p>
                </div>

                {/* Right Metadata / Capabilities Panel */}
                <div style={{
                  backgroundColor: 'rgba(0, 8, 26, 0.65)',
                  border: '1px solid rgba(0, 210, 212, 0.25)',
                  borderRadius: '12px',
                  padding: '1.4rem 1.6rem'
                }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
                    Synchronized governance
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
                    {[
                      'Dedicated Practice Director executive lead',
                      'Direct Slack / Microsoft Teams channel integration',
                      'Prompt SLA response across EST, CST, and GMT',
                      'Strategic roadmap & architecture alignment'
                    ].map((cap) => (
                      <div key={cap} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#e2e8f0' }}>
                        <CheckCircle2 size={15} color="var(--brand-cyan-300, #00d2d4)" style={{ flexShrink: 0 }} />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {['EST / CST Alignment', 'Director Accountable', 'US & EMEA Hubs'].map((tag) => (
                      <span key={tag} style={{ fontSize: '0.72rem', fontWeight: 700, backgroundColor: 'rgba(0, 210, 212, 0.1)', border: '1px solid rgba(0, 210, 212, 0.25)', padding: '3px 8px', borderRadius: '4px', color: 'var(--brand-cyan-300, #00d2d4)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tier 02: Follow-the-Sun Pods */}
              <div style={{
                backgroundColor: '#00112c',
                padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                borderLeft: '5px solid var(--brand-accent-vibrant, #67C84A)',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                gap: '2.5rem',
                alignItems: 'center'
              }} className="about-tier-grid">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(103, 200, 74, 0.12)',
                      color: 'var(--brand-accent-vibrant, #67C84A)',
                      border: '1px solid rgba(103, 200, 74, 0.35)'
                    }}>
                      <Clock size={13} />
                      <span>02 · 24/7 Follow-the-sun pods</span>
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Execution velocity
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.65rem' }}>
                    Continuous sprint cadence & time zone alignment
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
                    Parallel instructional design, media authoring, and cloud software engineering pods operate seamlessly across US, European, and APAC time zones for uninterrupted sprint velocity.
                  </p>
                </div>

                {/* Right Metadata / Capabilities Panel */}
                <div style={{
                  backgroundColor: 'rgba(0, 8, 26, 0.65)',
                  border: '1px solid rgba(103, 200, 74, 0.25)',
                  borderRadius: '12px',
                  padding: '1.4rem 1.6rem'
                }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
                    Engineered cadence
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
                    {[
                      'Daily standups & asynchronous sprint reviews',
                      'Sub-24h turnaround on priority sprint tickets',
                      'Continuous automated QA regression pipelines',
                      'Zero-lag ticket resolution & Jira integration'
                    ].map((cap) => (
                      <div key={cap} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#e2e8f0' }}>
                        <CheckCircle2 size={15} color="var(--brand-accent-vibrant, #67C84A)" style={{ flexShrink: 0 }} />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {['24/7 Active Cadence', 'GMT / GST / APAC', 'Live Telemetry'].map((tag) => (
                      <span key={tag} style={{ fontSize: '0.72rem', fontWeight: 700, backgroundColor: 'rgba(103, 200, 74, 0.1)', border: '1px solid rgba(103, 200, 74, 0.25)', padding: '3px 8px', borderRadius: '4px', color: 'var(--brand-accent-vibrant, #67C84A)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tier 03: Global Scale & Security */}
              <div style={{
                backgroundColor: '#000e26',
                padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                borderLeft: '5px solid var(--brand-gold-400, #ffcd26)',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                gap: '2.5rem',
                alignItems: 'center'
              }} className="about-tier-grid">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(255, 205, 38, 0.12)',
                      color: 'var(--brand-gold-400, #ffcd26)',
                      border: '1px solid rgba(255, 205, 38, 0.35)'
                    }}>
                      <ShieldCheck size={13} />
                      <span>03 · Institutional scale & security</span>
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Certified rigor
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.65rem' }}>
                    Audited ISO delivery standard & IP protection
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
                    Standardized ISO 9001 and ISO 27001 processes ensure uniform zero-defect quality and bank-grade data protection, supported by complete client source ownership.
                  </p>
                </div>

                {/* Right Metadata / Capabilities Panel */}
                <div style={{
                  backgroundColor: 'rgba(0, 8, 26, 0.65)',
                  border: '1px solid rgba(255, 205, 38, 0.25)',
                  borderRadius: '12px',
                  padding: '1.4rem 1.6rem'
                }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-gold-400, #ffcd26)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
                    Audited guarantees
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
                    {[
                      'ISO 9001:2015 certified quality gates',
                      'ISO 27001:2022 certified data security',
                      'WCAG, ADA, and 508 compliance verified',
                      '100% client source code & IP ownership'
                    ].map((cap) => (
                      <div key={cap} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#e2e8f0' }}>
                        <CheckCircle2 size={15} color="var(--brand-gold-400, #ffcd26)" style={{ flexShrink: 0 }} />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {['ISO 9001 Audited', 'ISO 27001 Certified', '100% Client IP'].map((tag) => (
                      <span key={tag} style={{ fontSize: '0.72rem', fontWeight: 700, backgroundColor: 'rgba(255, 205, 38, 0.1)', border: '1px solid rgba(255, 205, 38, 0.25)', padding: '3px 8px', borderRadius: '4px', color: 'var(--brand-gold-400, #ffcd26)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Enterprise Sectors Rail */}
          <div style={{
            backgroundColor: 'rgba(0, 23, 56, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '1.5rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                Broad Cross-Industry Expertise
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {enterpriseSectors.map((sector) => (
                  <span
                    key={sector}
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)',
                      color: '#cbd5e1'
                    }}
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate('/global-reach')}
              style={{
                fontSize: '0.88rem',
                fontWeight: 700,
                color: 'var(--brand-cyan-300, #00d2d4)',
                background: 'rgba(0, 210, 212, 0.08)',
                border: '1px solid rgba(0, 210, 212, 0.3)',
                padding: '0.6rem 1.25rem',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 210, 212, 0.18)';
                e.currentTarget.style.borderColor = 'var(--brand-cyan-300, #00d2d4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 210, 212, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(0, 210, 212, 0.3)';
              }}
            >
              <span>Explore global client reach</span>
              <ArrowRight size={14} />
            </button>
          </div>

        </div>
      </section>





        <div
              className="contact-channels-visual-cluster"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                position: 'relative',
                minHeight: '250px',
                width: '100%'
              }}
            >
              {/* Flowing Background Wavy SVG Lines & Connecting Node Dots */}
              <svg
                className="contact-channels-wavy-bg"
                viewBox="0 0 600 240"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  position: 'absolute',
                  top: '50%',
                  right: '190px',
                  transform: 'translateY(-50%)',
                  width: '600px',
                  height: '240px',
                  pointerEvents: 'none',
                  zIndex: 0,
                  overflow: 'visible',
                  opacity: 0.7
                }}
                aria-hidden="true"
              >
                {/* Cyan Wave */}
                <path
                  d="M -40 160 C 50 180, 110 90, 210 130 C 300 165, 360 60, 470 95 C 520 115, 560 70, 610 50"
                  stroke="#00a3c4"
                  strokeWidth="1.6"
                  opacity="0.85"
                />
                {/* Green Wave */}
                <path
                  d="M 0 185 C 80 135, 150 195, 240 100 C 310 10, 390 145, 485 45 C 530 0, 570 85, 620 30"
                  stroke="#3E8F2A"
                  strokeWidth="1.6"
                  opacity="0.85"
                />
                {/* Connecting Node Circles */}
                <circle cx="85" cy="145" r="3.5" fill="#00a3c4" />
                <circle cx="165" cy="115" r="4" fill="#00a3c4" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="240" cy="100" r="4.5" fill="#3E8F2A" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="330" cy="118" r="3.5" fill="#00a3c4" />
                <circle cx="410" cy="78" r="4" fill="#3E8F2A" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="485" cy="45" r="4" fill="#3E8F2A" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="560" cy="65" r="3.5" fill="#00a3c4" />
              </svg>

              {/* Wide Animated Line Graphic Telemetry Terminal */}
              <ContactCartoonGraphic />
            </div>





            <section id="regional-markets-matrix" style={{ padding: 'clamp(4rem, 6vw, 6rem) 0', backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          {/* Section Header */}
          <div className="section-header" style={{ maxWidth: '820px', margin: '0 auto 3.5rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 1.25rem' }}>
              <MapPin size={14} color="var(--brand-primary)" />
              <span>Global reach · International client delivery</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(2rem, 3.4vw, 2.75rem)',
              color: 'var(--brand-navy-950, #000c22)',
              fontWeight: 800,
              margin: '0 0 1.25rem 0',
              letterSpacing: '-0.025em',
              lineHeight: 1.2
            }}>
              Experience across global markets
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.7, margin: '0 auto', maxWidth: '780px' }}>
              Practical delivery experience supporting the communication habits, working hours, and industry standards of each region.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '2.5rem',
            alignItems: 'flex-start'
          }} className="regional-matrix-grid">
            {/* Left: Region Selection List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {REGIONAL_MARKETS.map((reg) => {
                const isSelected = reg.id === activeRegion;
                return (
                  <button
                    key={reg.id}
                    onClick={() => setActiveRegion(reg.id)}
                    style={{
                      padding: '1.15rem 1.25rem',
                      borderRadius: '8px',
                      backgroundColor: isSelected ? 'var(--brand-navy-950, #000c22)' : 'var(--bg-secondary, #f8fafc)',
                      color: isSelected ? '#ffffff' : 'var(--brand-navy-950, #000c22)',
                      border: isSelected ? '1px solid var(--brand-navy-950, #000c22)' : '1px solid var(--border-light, #e2e8f0)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 800 }}>{reg.region}</div>
                      <div style={{ fontSize: '0.78rem', color: isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>
                        {reg.focus}
                      </div>
                    </div>
                    <ChevronRight size={16} color={isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'var(--text-muted, #64748b)'} />
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Region Deep Dive Detail */}
            <div style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: '12px',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              padding: 'clamp(1.5rem, 2.5vw, 2.25rem)'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
                {selectedRegion.focus}
              </div>

              <h3 style={{ fontSize: '1.6rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.85rem 0' }}>
                {selectedRegion.region}
              </h3>

              <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                {selectedRegion.description}
              </p>

              <div style={{ marginBottom: '1.75rem' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.75rem' }}>Collaboration & delivery practices:</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {selectedRegion.collaborationPoints.map((point, pIdx) => (
                    <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5 }}>
                      <CheckCircle2 size={15} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Client Logos/Evidence for this Region */}
              {regionClients.length > 0 && (
                <div style={{
                  borderTop: '1px solid var(--border-light, #e2e8f0)',
                  paddingTop: '1.75rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Verified Client Organizations in {selectedRegion.region}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
                      {regionClients.length} Enterprise Organizations
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                    gap: '0.85rem'
                  }}>
                    {regionClients.map((client) => {
                      const accentColor = client.accent || '#004593';
                      return (
                        <div
                          key={client.id}
                          style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '10px',
                            border: '1.5px solid rgba(0, 69, 147, 0.1)',
                            padding: '0.85rem 0.75rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            minHeight: '92px',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 2px 8px rgba(0, 18, 56, 0.03)',
                            transition: 'all 0.25s ease'
                          }}
                          className="regional-client-card"
                          title={client.name}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.borderColor = accentColor;
                            e.currentTarget.style.boxShadow = `0 8px 20px rgba(0, 45, 120, 0.08), 0 0 12px ${accentColor}20`;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'none';
                            e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.1)';
                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 18, 56, 0.03)';
                          }}
                        >
                          {/* Logo container with strict containment */}
                          <div style={{
                            width: '100%',
                            height: '42px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            zIndex: 1,
                            padding: '0 0.25rem'
                          }}>
                            <CompanyLogo
                              name={client.name}
                              logoFile={client.logoFile}
                              className="regional-logo-img"
                            />
                          </div>

                          {/* Subtle Brand Name Baseline (Wraps up to 2 lines) */}
                          <div style={{
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            color: 'var(--text-secondary, #334155)',
                            lineHeight: 1.25,
                            minHeight: '2.5em',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            maxWidth: '100%',
                            textAlign: 'center',
                            marginTop: '0.35rem',
                            paddingTop: '0.3rem',
                            borderTop: '1px solid rgba(0, 18, 56, 0.05)',
                            width: '100%'
                          }}>
                            {client.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div style={{ borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '1.25rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Key industry sectors:</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {selectedRegion.keySectors.map((sec, sIdx) => (
                    <span key={sIdx} style={{ fontSize: '0.78rem', fontWeight: 700, padding: '0.25rem 0.65rem', borderRadius: '4px', backgroundColor: '#ffffff', border: '1px solid var(--border-light, #e2e8f0)', color: 'var(--brand-navy-950, #000c22)' }}>
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



         {/* <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5rem 0' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '720px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              PROFESSIONAL TRAJECTORY
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>Keep learning. Take ownership. Build your career.</h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Professional progression at HexaLearn is centered around practical problem solving, craftsmanship, and the depth of contribution you bring to our clients and peers.
            </p>
          </div>

          {/* 2-Column Split: Left = 3 Pillars, Right = High-Precision Rectangular Architectural Trajectory Graphic */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: '1.25fr 1fr', 
              gap: '2.5rem', 
              alignItems: 'stretch' 
            }} 
            className="trajectory-split-grid"
          >
            
            {/* Left: 3 Progression Pillars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {GROWTH_PILLARS.map((pillar, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '1.75rem 2rem',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    borderLeft: '4px solid var(--brand-green-500, #49A429)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    boxShadow: '0 4px 18px rgba(0, 18, 56, 0.02)',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ 
                        width: '38px', 
                        height: '38px', 
                        borderRadius: '8px', 
                        backgroundColor: 'rgba(73, 164, 41, 0.08)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                      }}>
                        {pillar.icon}
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.2rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: 0 }}>
                          {pillar.title}
                        </h3>
                        <div style={{ fontSize: '0.75rem', color: 'var(--brand-green-500, #49A429)', fontWeight: 700 }}>
                          {pillar.subtitle}
                        </div>
                      </div>
                    </div>

                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                      STAGE 0{idx + 1}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                    {pillar.description}
                  </p>

                  <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border-light, #f1f5f9)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {pillar.bulletPoints.map((pt, pIdx) => (
                      <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45 }}>
                        <CheckCircle2 size={13} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Bespoke Rectangular Vector Circuitry & Capability Schematic */}
            <div 
              style={{
                backgroundColor: 'var(--brand-navy-950, #000c22)',
                borderRadius: '16px',
                border: '1.5px solid rgba(73, 164, 41, 0.3)',
                padding: '2rem',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 12px 40px rgba(0, 12, 34, 0.2)'
              }}
              className="trajectory-schematic-card"
            >
              {/* Background Precision Grid */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'radial-gradient(rgba(73, 164, 41, 0.15) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                  opacity: 0.6,
                  pointerEvents: 'none'
                }} 
              />

              {/* Schematic Header */}
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '1.25rem' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-green-400, #10b981)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>
                    CAPABILITY ARCHITECTURE
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>Practitioner progression circuit</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', color: 'var(--brand-green-400, #10b981)', padding: '0.25rem 0.55rem', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', fontFamily: 'monospace' }}>
                  <span>STATUS: ACTIVE</span>
                </div>
              </div>

              {/* Precision Rectangular Line Vector Diagram */}
              <div style={{ position: 'relative', zIndex: 1, margin: '1.5rem 0', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg 
                  viewBox="0 0 420 280" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: '100%', height: 'auto', maxHeight: '280px' }}
                >
                  {/* Outer Bounding Circuit Track */}
                  <rect x="15" y="15" width="390" height="250" rx="8" stroke="rgba(73, 164, 41, 0.25)" strokeWidth="1.5" strokeDasharray="6 4" />
                  
                  {/* Corner Accent Brackets */}
                  <path d="M15 35V15H35" stroke="var(--brand-green-400, #10b981)" strokeWidth="2.5" />
                  <path d="M405 35V15H385" stroke="var(--brand-green-400, #10b981)" strokeWidth="2.5" />
                  <path d="M15 245V265H35" stroke="var(--brand-green-400, #10b981)" strokeWidth="2.5" />
                  <path d="M405 245V265H385" stroke="var(--brand-green-400, #10b981)" strokeWidth="2.5" />

                  {/* Stage 1: LEARN Node */}
                  <rect x="40" y="45" width="100" height="50" rx="6" fill="rgba(0, 23, 56, 0.9)" stroke="var(--brand-green-400, #10b981)" strokeWidth="1.5" />
                  <text x="52" y="68" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="sans-serif">01. LEARN</text>
                  <text x="52" y="83" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">Modern toolchains</text>
                  
                  {/* Bus Line 1 to 2 */}
                  <path d="M140 70H185V140H220" stroke="var(--brand-green-400, #10b981)" strokeWidth="2" />
                  <circle cx="140" cy="70" r="3.5" fill="var(--brand-green-400, #10b981)" />
                  <circle cx="220" cy="140" r="3.5" fill="var(--brand-green-400, #10b981)" />

                  {/* Stage 2: CONTRIBUTE Node */}
                  <rect x="220" y="115" width="160" height="50" rx="6" fill="rgba(0, 23, 56, 0.9)" stroke="var(--brand-green-400, #10b981)" strokeWidth="1.5" />
                  <text x="232" y="138" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="sans-serif">02. CONTRIBUTE</text>
                  <text x="232" y="153" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">Team delivery & ownership</text>

                  {/* Bus Line 2 to 3 */}
                  <path d="M300 165V205H170" stroke="var(--brand-green-400, #10b981)" strokeWidth="2" />
                  <circle cx="300" cy="165" r="3.5" fill="var(--brand-green-400, #10b981)" />
                  <circle cx="170" cy="205" r="3.5" fill="var(--brand-green-400, #10b981)" />

                  {/* Stage 3: GROW & LEAD Node */}
                  <rect x="40" y="180" width="130" height="50" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="var(--brand-green-400, #10b981)" strokeWidth="2" />
                  <text x="52" y="203" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="sans-serif">03. GROW & LEAD</text>
                  <text x="52" y="218" fill="#34d399" fontSize="8.5" fontWeight="700" fontFamily="monospace">Specialist/tech lead</text>

                  {/* Telemetry Indicator Pulse */}
                  <circle cx="370" cy="55" r="4" fill="var(--brand-green-400, #10b981)">
                    <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <text x="290" y="58" fill="#64748b" fontSize="8" fontFamily="monospace">SYNC ACTIVE</text>
                </svg>
              </div>

              {/* Schematic Footer/Metrics */}
              <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '1rem' }}>
                <div style={{ padding: '0.65rem', backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '6px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--brand-green-400, #10b981)', fontWeight: 700 }}>EVALUATION</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff', marginTop: '0.1rem' }}>Craftsmanship & output</div>
                </div>
                <div style={{ padding: '0.65rem', backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '6px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--brand-green-400, #10b981)', fontWeight: 700 }}>TRAJECTORY</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff', marginTop: '0.1rem' }}>Specialist & lead tracks</div>
                </div>
              </div>
            </div>

          </div>

          {/* Transparent Policy Note */}
          <div style={{ 
            marginTop: '2.5rem', 
            padding: '1.1rem 1.5rem', 
            backgroundColor: '#ffffff', 
            borderRadius: '8px', 
            border: '1px solid var(--border-light, #e2e8f0)',
            fontSize: '0.82rem',
            color: 'var(--text-muted, #64748b)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Lock size={14} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0 }} />
            <span>Specific professional development opportunities, tooling arrangements, and project assignments may vary by role, practice team, and client requirements.</span>
          </div>
        </div>
      </section>