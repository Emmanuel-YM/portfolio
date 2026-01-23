import { useState, useEffect, useRef } from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

// Ghana flag colors
const COLORS = {
  red: '#CE1126',
  gold: '#FCD116',
  green: '#006B3F',
  black: '#1A1A1A',
};

// Map Ghana regions to portfolio sections
const regionMapping: Record<string, {
  sectionId: string;
  sectionName: string;
  color: string;
  hoverColor: string;
  description: string;
}> = {
  'Upper East': {
    sectionId: 'skills',
    sectionName: 'Skills',
    color: COLORS.red,
    hoverColor: '#E8384F',
    description: 'Technical expertise & capabilities',
  },
  'Northern': {
    sectionId: 'skills',
    sectionName: 'Skills',
    color: COLORS.red,
    hoverColor: '#E8384F',
    description: 'Technical expertise & capabilities',
  },
  'Upper West': {
    sectionId: 'skills',
    sectionName: 'Skills',
    color: COLORS.red,
    hoverColor: '#E8384F',
    description: 'Technical expertise & capabilities',
  },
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
    color: COLORS.gold,
    hoverColor: '#FFE066',
    description: 'Academic foundations & learning',
  },
  'Eastern': {
    sectionId: 'education',
    sectionName: 'Education',
    color: COLORS.gold,
    hoverColor: '#FFE066',
    description: 'Academic foundations & learning',
  },
  'Western': {
    sectionId: 'projects',
    sectionName: 'Projects',
    color: COLORS.green,
    hoverColor: '#00A86B',
    description: 'Innovation & creative builds',
  },
  'Central': {
    sectionId: 'contact',
    sectionName: 'Contact',
    color: COLORS.green,
    hoverColor: '#00A86B',
    description: 'Get in touch & connect',
  },
  'Greater Accra': {
    sectionId: 'about',
    sectionName: 'About',
    color: COLORS.red,
    hoverColor: '#E8384F',
    description: 'Who I am & my story',
  },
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
                  setHoveredRegion({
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
                  setHoveredRegion(null);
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

      {/* Hover tooltip */}
      <AnimatePresence>
        {hoveredRegion && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute',
              bottom: -100,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '100%',
              maxWidth: 300,
              zIndex: 10,
            }}
          >
            <Box
              sx={{
                bgcolor: 'background.paper',
                borderRadius: 3,
                p: 2.5,
                boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
                border: '3px solid',
                borderColor: hoveredRegion.color,
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Colored accent bar */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  bgcolor: hoveredRegion.color,
                }}
              />
              <Typography
                variant="overline"
                sx={{
                  color: 'text.hint',
                  letterSpacing: 2,
                  fontSize: '0.65rem',
                  display: 'block',
                  mb: 0.5,
                }}
              >
                {hoveredRegion.name} Region
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: hoveredRegion.color,
                  mb: 0.5,
                }}
              >
                {hoveredRegion.sectionName}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.85rem',
                }}
              >
                {hoveredRegion.description}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  mt: 1,
                  color: 'text.hint',
                  fontSize: '0.7rem',
                }}
              >
                Click to navigate
              </Typography>
            </Box>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}

// Legend Component
export function MapLegend() {
  const legendItems = [
    { label: 'About', color: COLORS.red, sectionId: 'about' },
    { label: 'Experience', color: COLORS.gold, sectionId: 'experience' },
    { label: 'Projects', color: COLORS.green, sectionId: 'projects' },
    { label: 'Skills', color: COLORS.red, sectionId: 'skills' },
    { label: 'Education', color: COLORS.gold, sectionId: 'education' },
    { label: 'Contact', color: COLORS.green, sectionId: 'contact' },
  ];

  return (
    <Box sx={{ mt: 10 }}>
      {/* Ghana Flag */}
      <Box sx={{ mb: 3, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              flexDirection: 'column',
              width: 100,
              height: 66,
              borderRadius: 1,
              overflow: 'hidden',
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
              border: '1px solid rgba(0,0,0,0.1)',
            }}
          >
            <Box sx={{ flex: 1, bgcolor: COLORS.red }} />
            <Box
              sx={{
                flex: 1,
                bgcolor: COLORS.gold,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" style={{ marginTop: -1 }}>
                <polygon
                  points="12,2 15,9 22,9 16,14 18,22 12,17 6,22 8,14 2,9 9,9"
                  fill={COLORS.black}
                />
              </svg>
            </Box>
            <Box sx={{ flex: 1, bgcolor: COLORS.green }} />
          </Box>
        </motion.div>
        <Typography
          variant="caption"
          sx={{
            color: 'text.hint',
            display: 'block',
            mt: 1.5,
            fontSize: '0.7rem',
            letterSpacing: 1,
          }}
        >
          Proudly Ghanaian
        </Typography>
      </Box>

      <Typography
        variant="overline"
        sx={{
          color: 'text.secondary',
          fontWeight: 600,
          display: 'block',
          mb: 2,
          letterSpacing: 2,
          textAlign: 'center',
          fontSize: '0.65rem',
        }}
      >
        Click any region to navigate
      </Typography>

      <Stack
        direction="row"
        flexWrap="wrap"
        gap={1.5}
        justifyContent="center"
      >
        {legendItems.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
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
                gap: 1,
                px: 1.5,
                py: 0.75,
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
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  bgcolor: item.color,
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 500,
                  color: 'text.primary',
                  fontSize: '0.7rem',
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
