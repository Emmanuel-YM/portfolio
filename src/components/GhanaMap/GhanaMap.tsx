import { useState, useEffect, useRef } from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

// CSS for realistic flowing water animation with continuous wave movement
const waterAnimationStyles = `
  /* Flowing water animation - waves moving diagonally like river current */
  @keyframes flowingWater1 {
    0% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: -200;
    }
  }

  @keyframes flowingWater2 {
    0% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: -160;
    }
  }

  @keyframes flowingWater3 {
    0% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: -120;
    }
  }

  /* Water surface shimmer effect */
  @keyframes waterShimmer {
    0%, 100% {
      opacity: 0.15;
    }
    50% {
      opacity: 0.35;
    }
  }

  /* Gentle pulse for water body */
  @keyframes waterPulse {
    0%, 100% {
      filter: brightness(1);
    }
    50% {
      filter: brightness(1.05);
    }
  }

  /* Wave line animations - creates flowing effect */
  .flowing-wave-1 {
    stroke-dasharray: 20 30;
    animation: flowingWater1 2s linear infinite;
  }

  .flowing-wave-2 {
    stroke-dasharray: 15 25;
    animation: flowingWater2 2.5s linear infinite;
  }

  .flowing-wave-3 {
    stroke-dasharray: 25 35;
    animation: flowingWater3 3s linear infinite;
  }

  .flowing-wave-4 {
    stroke-dasharray: 18 28;
    animation: flowingWater1 2.2s linear infinite;
  }

  .flowing-wave-5 {
    stroke-dasharray: 22 32;
    animation: flowingWater2 2.8s linear infinite;
  }

  /* Water surface shimmer */
  .water-shimmer {
    animation: waterShimmer 4s ease-in-out infinite;
  }

  /* Base lake subtle animation */
  #lake-base-layer path {
    animation: waterPulse 6s ease-in-out infinite;
  }
`;

// Official Ghana flag colors (from flag specifications)
// Red: Blood of forefathers who fought for independence
// Gold: Mineral wealth of Ghana
// Green: Forests and natural resources
// Black: African emancipation and unity (Black Star)
// Blue: Lake Volta - largest man-made lake
// Cocoa: Ghana's cocoa heritage (world's 2nd largest producer)
const COLORS = {
  red: '#CE1126',      // Official Ghana Red
  gold: '#FCD116',     // Official Ghana Gold
  green: '#006B3F',    // Official Ghana Green
  black: '#000000',    // Official Black Star
  blue: '#1E90FF',     // Lake Volta Blue
  cocoa: '#D2691E',    // Cocoa brown - Ghana's famous export
};

// Map Ghana regions to portfolio sections using Ghana flag stripe pattern
// Northern regions = RED, Middle regions = GOLD, Southern regions = GREEN
// Lake Volta = BLUE (Projects), Black Star = BLACK (Skills)
const regionMapping: Record<string, {
  sectionId: string;
  sectionName: string;
  color: string;
  hoverColor: string;
  description: string;
}> = {
  // Northern regions - RED (top stripe of flag)
  'Upper East': {
    sectionId: 'about',
    sectionName: 'About',
    color: COLORS.red,
    hoverColor: '#E8384F',
    description: 'Who I am & my story',
  },
  'Northern': {
    sectionId: 'about',
    sectionName: 'About',
    color: COLORS.red,
    hoverColor: '#E8384F',
    description: 'Who I am & my story',
  },
  'Upper West': {
    sectionId: 'about',
    sectionName: 'About',
    color: COLORS.red,
    hoverColor: '#E8384F',
    description: 'Who I am & my story',
  },
  // Middle regions - GOLD (middle stripe of flag)
  'Brong Ahafo': {
    sectionId: 'experience',
    sectionName: 'Experience',
    color: COLORS.gold,
    hoverColor: '#FFE066',
    description: 'Professional journey & growth',
  },
  'Ashanti': {
    sectionId: 'experience',
    sectionName: 'Experience',
    color: COLORS.gold,
    hoverColor: '#FFE066',
    description: 'Professional journey & growth',
  },
  'Volta': {
    sectionId: 'education',
    sectionName: 'Education',
    color: COLORS.cocoa,
    hoverColor: '#E07B2D',
    description: 'Academic foundations & learning',
  },
  'Eastern': {
    sectionId: 'education',
    sectionName: 'Education',
    color: COLORS.cocoa,
    hoverColor: '#E07B2D',
    description: 'Academic foundations & learning',
  },
  // Southern regions - GREEN (bottom stripe of flag)
  'Western': {
    sectionId: 'contact',
    sectionName: 'Contact',
    color: COLORS.green,
    hoverColor: '#00A86B',
    description: 'Get in touch & connect',
  },
  'Central': {
    sectionId: 'contact',
    sectionName: 'Contact',
    color: COLORS.green,
    hoverColor: '#00A86B',
    description: 'Get in touch & connect',
  },
  'Greater Accra': {
    sectionId: 'contact',
    sectionName: 'Contact',
    color: COLORS.green,
    hoverColor: '#00A86B',
    description: 'Get in touch & connect',
  },
};

// Lake Volta section mapping (Blue water = Projects)
const LAKE_SECTION = {
  sectionId: 'projects',
  sectionName: 'Projects',
  color: COLORS.blue,
  hoverColor: '#4AA8FF',
  description: 'Innovation & creative builds',
};

// Black Star section mapping (Skills)
const STAR_SECTION = {
  sectionId: 'skills',
  sectionName: 'Skills',
  color: COLORS.black,
  hoverColor: '#333333',
  description: 'Technical expertise & capabilities',
};

interface GhanaMapProps {
  onRegionClick?: (sectionId: string) => void;
}

interface HoveredRegion {
  name: string;
  sectionName: string;
  description: string;
  color: string;
}

export function GhanaMap({ onRegionClick }: GhanaMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<HoveredRegion | null>(null);
  const [svgLoaded, setSvgLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingHoverRef = useRef<HoveredRegion | null>(null);

  // Debounced hover handlers to prevent flickering
  // Uses a longer delay and checks if a new hover is pending before clearing
  const handleHover = (region: HoveredRegion | null) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    if (region) {
      // Immediately show new region, cancel any pending clear
      pendingHoverRef.current = region;
      setHoveredRegion(region);
    } else {
      // Mark that we want to clear, but wait to see if another region takes over
      pendingHoverRef.current = null;
      hoverTimeoutRef.current = setTimeout(() => {
        // Only clear if no new hover has been set
        if (pendingHoverRef.current === null) {
          setHoveredRegion(null);
        }
      }, 100);
    }
  };

  // Cleanup hover timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  // Inject water animation styles once
  useEffect(() => {
    const styleId = 'ghana-map-water-styles';
    if (!document.getElementById(styleId)) {
      const styleElement = document.createElement('style');
      styleElement.id = styleId;
      styleElement.textContent = waterAnimationStyles;
      document.head.appendChild(styleElement);
    }
    return () => {
      // Cleanup on unmount
      const existingStyle = document.getElementById(styleId);
      if (existingStyle) {
        existingStyle.remove();
      }
    };
  }, []);

  useEffect(() => {
    const loadSvg = async () => {
      try {
        const response = await fetch('/ghana-regions.svg');
        const svgText = await response.text();

        if (containerRef.current) {
          // Parse the SVG
          const parser = new DOMParser();
          const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
          const svgElement = svgDoc.querySelector('svg');

          if (svgElement) {
            // Style the SVG
            svgElement.style.width = '100%';
            svgElement.style.height = 'auto';
            svgElement.style.maxWidth = '400px';
            svgElement.style.display = 'block';
            svgElement.style.margin = '0 auto';
            svgElement.style.filter = 'drop-shadow(0 8px 24px rgba(0,0,0,0.15))';

            // Apply styles and event listeners to each path
            const paths = svgElement.querySelectorAll('path');
            paths.forEach((path) => {
              const regionName = path.getAttribute('name');
              if (regionName && regionMapping[regionName]) {
                const mapping = regionMapping[regionName];

                // Set initial color
                path.style.fill = mapping.color;
                path.style.stroke = '#ffffff';
                path.style.strokeWidth = '2';
                path.style.cursor = 'pointer';
                path.style.transition = 'all 0.2s ease';

                // Mouse enter
                path.addEventListener('mouseenter', () => {
                  path.style.fill = mapping.hoverColor;
                  path.style.strokeWidth = '3';
                  path.style.filter = 'brightness(1.1) drop-shadow(0 4px 12px rgba(0,0,0,0.3))';
                  handleHover({
                    name: regionName,
                    sectionName: mapping.sectionName,
                    description: mapping.description,
                    color: mapping.color,
                  });
                });

                // Mouse leave
                path.addEventListener('mouseleave', () => {
                  path.style.fill = mapping.color;
                  path.style.strokeWidth = '2';
                  path.style.filter = 'none';
                  handleHover(null);
                });

                // Click
                path.addEventListener('click', () => {
                  if (onRegionClick) {
                    onRegionClick(mapping.sectionId);
                  }
                  document.getElementById(mapping.sectionId)?.scrollIntoView({ behavior: 'smooth' });
                });
              }
            });

            // Load and add Lake Volta from separate SVG file (extracted from Ghana.svg)
            try {
              const lakeResponse = await fetch('/lake-volta.svg');
              const lakeSvgText = await lakeResponse.text();
              const lakeParser = new DOMParser();
              const lakeDoc = lakeParser.parseFromString(lakeSvgText, 'image/svg+xml');
              const lakeGroup = lakeDoc.querySelector('#lake-volta');

              if (lakeGroup) {
                // Create SVG defs for water effects
                let defs = svgElement.querySelector('defs');
                if (!defs) {
                  defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
                  svgElement.insertBefore(defs, svgElement.firstChild);
                }

                // Create gradient for water depth effect (base color)
                const depthGradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
                depthGradient.setAttribute('id', 'waterDepth');
                depthGradient.setAttribute('gradientUnits', 'userSpaceOnUse');
                depthGradient.setAttribute('x1', '520');
                depthGradient.setAttribute('y1', '400');
                depthGradient.setAttribute('x2', '580');
                depthGradient.setAttribute('y2', '850');

                // Blue gradient for Lake Volta (Projects section color)
                const depthStops = [
                  { offset: '0%', color: '#4DB8FF' },   // Lighter blue at top
                  { offset: '30%', color: '#1E90FF' },  // Dodger blue (matches COLORS.blue)
                  { offset: '60%', color: '#1A7FE8' },
                  { offset: '100%', color: '#1565C0' }, // Deeper blue at bottom
                ];

                depthStops.forEach((s) => {
                  const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
                  stop.setAttribute('offset', s.offset);
                  stop.setAttribute('stop-color', s.color);
                  depthGradient.appendChild(stop);
                });

                defs.appendChild(depthGradient);

                // Create clipPath from lake shape for wave overlays
                const lakeClipPath = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
                lakeClipPath.setAttribute('id', 'lakeClip');

                const lakePaths = lakeGroup.querySelectorAll('path');
                lakePaths.forEach((path) => {
                  const clipPath = path.cloneNode(true) as SVGPathElement;
                  lakeClipPath.appendChild(clipPath);
                });
                defs.appendChild(lakeClipPath);

                // Clone the lake group - Base layer (deep water color)
                // Lake Volta is clickable and navigates to Projects section
                const importedLake = document.importNode(lakeGroup, true);
                importedLake.setAttribute('id', 'lake-base-layer');

                // Style base lake paths with depth gradient
                // Enable pointer events directly on the visual layer
                const baseLakePaths = importedLake.querySelectorAll('path');
                baseLakePaths.forEach((path) => {
                  path.setAttribute('fill', 'url(#waterDepth)');
                  path.setAttribute('stroke', '#1565C0');
                  path.setAttribute('stroke-width', '1');
                  path.setAttribute('stroke-opacity', '0.6');
                  path.style.cursor = 'pointer';
                  path.style.transition = 'all 0.2s ease';

                  // Lake hover - show Projects tooltip
                  path.addEventListener('mouseenter', () => {
                    baseLakePaths.forEach((p) => {
                      p.style.filter = 'brightness(1.15) drop-shadow(0 4px 12px rgba(30, 144, 255, 0.4))';
                      p.setAttribute('stroke-width', '2');
                    });
                    handleHover({
                      name: 'Lake Volta',
                      sectionName: LAKE_SECTION.sectionName,
                      description: LAKE_SECTION.description,
                      color: LAKE_SECTION.color,
                    });
                  });

                  path.addEventListener('mouseleave', () => {
                    baseLakePaths.forEach((p) => {
                      p.style.filter = 'none';
                      p.setAttribute('stroke-width', '1');
                    });
                    handleHover(null);
                  });

                  // Lake click - navigate to Projects
                  path.addEventListener('click', () => {
                    if (onRegionClick) {
                      onRegionClick(LAKE_SECTION.sectionId);
                    }
                    document.getElementById(LAKE_SECTION.sectionId)?.scrollIntoView({ behavior: 'smooth' });
                  });
                });

                svgElement.appendChild(importedLake);

                // Create flowing wave lines that move through the lake
                // This creates actual "flowing water" effect using animated dashed lines
                const waveGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                waveGroup.setAttribute('id', 'flowing-water-waves');
                waveGroup.setAttribute('clip-path', 'url(#lakeClip)');
                waveGroup.style.pointerEvents = 'none';

                // Define wave paths that flow through the lake area
                // These curved lines simulate water currents
                const wavePaths = [
                  // Upper section waves
                  { d: 'M480,420 Q520,415 560,425 Q600,435 640,430', class: 'flowing-wave-1', color: 'rgba(135, 210, 255, 0.5)', width: '2' },
                  { d: 'M500,450 Q540,440 580,450 Q620,460 660,455', class: 'flowing-wave-2', color: 'rgba(120, 195, 245, 0.45)', width: '1.8' },
                  { d: 'M490,480 Q530,475 570,485 Q610,495 650,490', class: 'flowing-wave-3', color: 'rgba(140, 215, 255, 0.4)', width: '1.5' },

                  // Middle section waves
                  { d: 'M510,520 Q550,510 590,520 Q630,530 660,525', class: 'flowing-wave-4', color: 'rgba(125, 200, 250, 0.5)', width: '2' },
                  { d: 'M520,560 Q555,550 590,560 Q625,570 650,565', class: 'flowing-wave-1', color: 'rgba(115, 190, 245, 0.45)', width: '1.8' },
                  { d: 'M530,600 Q560,590 590,600 Q620,610 640,605', class: 'flowing-wave-2', color: 'rgba(130, 205, 250, 0.4)', width: '1.5' },

                  // Lower section waves
                  { d: 'M540,650 Q570,640 600,650 Q625,660 640,655', class: 'flowing-wave-3', color: 'rgba(120, 195, 245, 0.5)', width: '2' },
                  { d: 'M545,700 Q572,690 598,700 Q618,710 630,705', class: 'flowing-wave-4', color: 'rgba(135, 210, 255, 0.45)', width: '1.8' },
                  { d: 'M550,750 Q575,740 600,750 Q615,760 625,755', class: 'flowing-wave-5', color: 'rgba(125, 200, 250, 0.4)', width: '1.5' },

                  // Deep section waves
                  { d: 'M555,800 Q578,790 600,800 Q612,810 620,805', class: 'flowing-wave-1', color: 'rgba(110, 185, 240, 0.5)', width: '1.8' },
                  { d: 'M560,840 Q580,830 598,840 Q608,850 615,845', class: 'flowing-wave-2', color: 'rgba(120, 195, 245, 0.4)', width: '1.5' },

                  // Additional subtle current lines
                  { d: 'M495,440 Q535,432 575,442 Q615,452 645,447', class: 'flowing-wave-5', color: 'rgba(150, 220, 255, 0.35)', width: '1.2' },
                  { d: 'M515,540 Q550,532 585,542 Q620,552 645,547', class: 'flowing-wave-3', color: 'rgba(145, 215, 255, 0.35)', width: '1.2' },
                  { d: 'M535,640 Q565,632 595,642 Q620,652 635,647', class: 'flowing-wave-1', color: 'rgba(140, 210, 250, 0.35)', width: '1.2' },
                ];

                wavePaths.forEach((wave) => {
                  const waveLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                  waveLine.setAttribute('d', wave.d);
                  waveLine.setAttribute('fill', 'none');
                  waveLine.setAttribute('stroke', wave.color);
                  waveLine.setAttribute('stroke-width', wave.width);
                  waveLine.setAttribute('stroke-linecap', 'round');
                  waveLine.setAttribute('class', wave.class);
                  waveGroup.appendChild(waveLine);
                });

                svgElement.appendChild(waveGroup);

                // Add a second set of wave lines with different timing for more depth
                const waveGroup2 = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                waveGroup2.setAttribute('id', 'flowing-water-waves-2');
                waveGroup2.setAttribute('clip-path', 'url(#lakeClip)');
                waveGroup2.style.pointerEvents = 'none';
                waveGroup2.style.opacity = '0.7';

                const wavePaths2 = [
                  { d: 'M485,435 Q525,428 565,438 Q605,448 640,443', class: 'flowing-wave-3', color: 'rgba(160, 225, 255, 0.4)', width: '1.5' },
                  { d: 'M505,505 Q545,498 585,508 Q625,518 655,513', class: 'flowing-wave-5', color: 'rgba(155, 220, 255, 0.35)', width: '1.3' },
                  { d: 'M525,580 Q560,573 595,583 Q630,593 655,588', class: 'flowing-wave-1', color: 'rgba(150, 215, 250, 0.35)', width: '1.3' },
                  { d: 'M535,670 Q565,663 595,673 Q625,683 645,678', class: 'flowing-wave-4', color: 'rgba(145, 210, 250, 0.35)', width: '1.3' },
                  { d: 'M548,770 Q573,763 598,773 Q618,783 628,778', class: 'flowing-wave-2', color: 'rgba(140, 205, 245, 0.35)', width: '1.2' },
                ];

                wavePaths2.forEach((wave) => {
                  const waveLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                  waveLine.setAttribute('d', wave.d);
                  waveLine.setAttribute('fill', 'none');
                  waveLine.setAttribute('stroke', wave.color);
                  waveLine.setAttribute('stroke-width', wave.width);
                  waveLine.setAttribute('stroke-linecap', 'round');
                  waveLine.setAttribute('class', wave.class);
                  waveGroup2.appendChild(waveLine);
                });

                svgElement.appendChild(waveGroup2);

                // Add surface shimmer highlights
                const shimmerGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                shimmerGroup.setAttribute('id', 'water-shimmer');
                shimmerGroup.style.pointerEvents = 'none';

                baseLakePaths.forEach((path) => {
                  const shimmerPath = path.cloneNode(true) as SVGPathElement;
                  shimmerPath.setAttribute('fill', 'rgba(255, 255, 255, 0.06)');
                  shimmerPath.setAttribute('stroke', 'none');
                  shimmerPath.setAttribute('class', 'water-shimmer');
                  shimmerGroup.appendChild(shimmerPath);
                });

                svgElement.appendChild(shimmerGroup);
              }
            } catch (lakeError) {
              console.warn('Could not load Lake Volta SVG:', lakeError);
            }

            // Add Black Star of Ghana - clickable, navigates to Skills section
            // The viewBox is 0 0 800 1160
            const starGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            starGroup.setAttribute('id', 'black-star');

            // Create a 5-pointed star - positioned in the upper portion (Northern region)
            const starSize = 60;
            const starCenterX = 400;
            const starCenterY = 300;
            const starPoints = [];

            for (let i = 0; i < 5; i++) {
              // Outer point
              const outerAngle = (i * 72 - 90) * (Math.PI / 180);
              const outerX = starCenterX + starSize * Math.cos(outerAngle);
              const outerY = starCenterY + starSize * Math.sin(outerAngle);
              starPoints.push(`${outerX},${outerY}`);

              // Inner point
              const innerAngle = ((i * 72) + 36 - 90) * (Math.PI / 180);
              const innerX = starCenterX + (starSize * 0.38) * Math.cos(innerAngle);
              const innerY = starCenterY + (starSize * 0.38) * Math.sin(innerAngle);
              starPoints.push(`${innerX},${innerY}`);
            }

            const star = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            star.setAttribute('points', starPoints.join(' '));
            star.setAttribute('fill', COLORS.black);
            star.setAttribute('stroke', COLORS.black);
            star.setAttribute('stroke-width', '1');
            star.style.cursor = 'pointer';
            star.style.filter = 'drop-shadow(0 3px 6px rgba(0,0,0,0.5))';
            star.style.transition = 'all 0.2s ease';

            // Star hover - show Skills tooltip
            star.addEventListener('mouseenter', () => {
              star.style.filter = 'drop-shadow(0 6px 12px rgba(0,0,0,0.6)) brightness(1.3)';
              star.style.transform = 'scale(1.1)';
              star.style.transformOrigin = 'center';
              handleHover({
                name: 'Black Star',
                sectionName: STAR_SECTION.sectionName,
                description: STAR_SECTION.description,
                color: STAR_SECTION.color,
              });
            });

            star.addEventListener('mouseleave', () => {
              star.style.filter = 'drop-shadow(0 3px 6px rgba(0,0,0,0.5))';
              star.style.transform = 'scale(1)';
              handleHover(null);
            });

            // Star click - navigate to Skills
            star.addEventListener('click', () => {
              if (onRegionClick) {
                onRegionClick(STAR_SECTION.sectionId);
              }
              document.getElementById(STAR_SECTION.sectionId)?.scrollIntoView({ behavior: 'smooth' });
            });

            starGroup.appendChild(star);
            svgElement.appendChild(starGroup);

            // Clear and append
            const mapContainer = containerRef.current.querySelector('.map-container');
            if (mapContainer) {
              mapContainer.innerHTML = '';
              mapContainer.appendChild(svgElement);
              svgRef.current = svgElement;
              setSvgLoaded(true);
            }
          }
        }
      } catch (error) {
        console.error('Failed to load Ghana SVG:', error);
      }
    };

    loadSvg();
  }, [onRegionClick]);

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: 500,
        mx: 'auto',
      }}
    >
      {/* Map container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: svgLoaded ? 1 : 0, scale: svgLoaded ? 1 : 0.95 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="map-container"
        style={{
          width: '100%',
          minHeight: 400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      />

      {/* Loading indicator */}
      {!svgLoaded && (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Loading map...
          </Typography>
        </Box>
      )}

      {/* Hover tooltip - Star badge with section color */}
      <AnimatePresence mode="wait">
        {hoveredRegion && (
          <motion.div
            key="star-tooltip"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              bottom: 40,
              right: -90,
              zIndex: 10,
            }}
          >
            {/* Star badge tooltip */}
            {(() => {
              const isLightBg = hoveredRegion.color === COLORS.gold || hoveredRegion.color === COLORS.cocoa;
              const textColor = isLightBg ? '#1a1a1a' : '#ffffff';
              const subtleColor = isLightBg ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.75)';
              const hintColor = isLightBg ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.6)';
              // Create unique gradient ID based on color to prevent conflicts
              const gradientId = `starGradient-${hoveredRegion.color.replace('#', '')}`;
              const highlightId = `starHighlight-${hoveredRegion.color.replace('#', '')}`;

              return (
                <Box
                  sx={{
                    position: 'relative',
                    width: 220,
                    height: 220,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {/* SVG Star with gradient and glow */}
                  <svg
                    viewBox="0 0 100 100"
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      filter: `drop-shadow(0 6px 20px ${hoveredRegion.color}66) drop-shadow(0 2px 8px rgba(0,0,0,0.3))`,
                    }}
                  >
                    <defs>
                      {/* Gradient for depth */}
                      <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={hoveredRegion.color} stopOpacity="1" />
                        <stop offset="50%" stopColor={hoveredRegion.color} stopOpacity="0.95" />
                        <stop offset="100%" stopColor={hoveredRegion.color} stopOpacity="0.85" />
                      </linearGradient>
                      {/* Inner highlight */}
                      <radialGradient id={highlightId} cx="30%" cy="30%" r="50%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                      </radialGradient>
                    </defs>
                    {/* Main star - wider, more badge-like shape */}
                    <polygon
                      points="50,2 62,38 98,38 69,60 80,96 50,74 20,96 31,60 2,38 38,38"
                      fill={`url(#${gradientId})`}
                      stroke={isLightBg ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)'}
                      strokeWidth="0.5"
                    />
                    {/* Highlight overlay */}
                    <polygon
                      points="50,2 62,38 98,38 69,60 80,96 50,74 20,96 31,60 2,38 38,38"
                      fill={`url(#${highlightId})`}
                    />
                  </svg>

                  {/* Text content - centered in star */}
                  <Box
                    sx={{
                      position: 'relative',
                      zIndex: 1,
                      textAlign: 'center',
                      mt: -1,
                    }}
                  >
                    <Typography
                      sx={{
                        color: subtleColor,
                        letterSpacing: 1.5,
                        fontSize: '0.6rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        display: 'block',
                        lineHeight: 1,
                      }}
                    >
                      {hoveredRegion.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: textColor,
                        fontSize: '1.35rem',
                        lineHeight: 1.1,
                        mt: 0.75,
                        textShadow: isLightBg ? 'none' : '0 1px 2px rgba(0,0,0,0.2)',
                      }}
                    >
                      {hoveredRegion.sectionName}
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 0.5,
                        mt: 1,
                      }}
                    >
                      <Box
                        sx={{
                          width: 4,
                          height: 4,
                          borderRadius: '50%',
                          bgcolor: hintColor,
                        }}
                      />
                      <Typography
                        sx={{
                          color: hintColor,
                          fontSize: '0.65rem',
                          fontWeight: 500,
                          letterSpacing: 0.5,
                        }}
                      >
                        Click to explore
                      </Typography>
                      <Box
                        sx={{
                          width: 4,
                          height: 4,
                          borderRadius: '50%',
                          bgcolor: hintColor,
                        }}
                      />
                    </Box>
                  </Box>
                </Box>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}

// Legend Component - compact version right below map
export function MapLegend() {
  // Ghana flag colors: Red (north), Gold (middle), Green (south)
  // Plus: Blue (Lake Volta = Projects), Black (Star = Skills)
  const legendItems = [
    { label: 'About', color: COLORS.red, sectionId: 'about' },            // Red regions (north)
    { label: 'Experience', color: COLORS.gold, sectionId: 'experience' }, // Gold regions (middle)
    { label: 'Education', color: COLORS.cocoa, sectionId: 'education' },  // Cocoa regions (Ghana's heritage)
    { label: 'Projects', color: COLORS.blue, sectionId: 'projects' },     // Lake Volta (blue water)
    { label: 'Skills', color: COLORS.black, sectionId: 'skills' },        // Black Star
    { label: 'Contact', color: COLORS.green, sectionId: 'contact' },      // Green regions (south)
  ];

  return (
    <Box sx={{ mt: 3 }}>
      <Typography
        variant="caption"
        sx={{
          color: 'text.secondary',
          fontWeight: 500,
          display: 'block',
          mb: 1.5,
          letterSpacing: 1,
          textAlign: 'center',
          fontSize: '0.65rem',
          textTransform: 'uppercase',
        }}
      >
        Click any region to navigate
      </Typography>

      <Stack
        direction="row"
        flexWrap="wrap"
        gap={1}
        justifyContent="center"
      >
        {legendItems.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.03, duration: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Box
              component="button"
              onClick={() => {
                document.getElementById(item.sectionId)?.scrollIntoView({ behavior: 'smooth' });
              }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.75,
                px: 1.25,
                py: 0.5,
                bgcolor: 'transparent',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: item.color,
                  bgcolor: `${item.color}15`,
                },
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: item.color,
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 500,
                  color: 'text.primary',
                  fontSize: '0.65rem',
                }}
              >
                {item.label}
              </Typography>
            </Box>
          </motion.div>
        ))}
      </Stack>
    </Box>
  );
}
