import { Box, Container, Typography, SxProps, Theme } from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  background?: 'default' | 'subtle' | 'dark';
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  sx?: SxProps<Theme>;
  titleAlign?: 'left' | 'center';
}

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export function Section({
  id,
  title,
  subtitle,
  children,
  background = 'default',
  maxWidth = 'lg',
  sx,
  titleAlign = 'left',
}: SectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const getBackgroundColor = () => {
    switch (background) {
      case 'subtle':
        return 'background.subtle';
      case 'dark':
        return 'background.dark';
      default:
        return 'background.default';
    }
  };

  const getTextColor = () => {
    return background === 'dark' ? 'common.white' : 'text.primary';
  };

  return (
    <Box
      component="section"
      id={id}
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: getBackgroundColor(),
        ...sx,
      }}
    >
      <Container maxWidth={maxWidth}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={sectionVariants}
        >
          {(title || subtitle) && (
            <Box
              sx={{
                mb: { xs: 4, md: 6 },
                textAlign: titleAlign,
              }}
            >
              {title && (
                <Typography
                  variant="h2"
                  component="h2"
                  sx={{
                    color: getTextColor(),
                    mb: subtitle ? 1.5 : 0,
                    position: 'relative',
                    display: 'inline-block',
                    '&::after': titleAlign === 'left' ? {
                      content: '""',
                      position: 'absolute',
                      bottom: -8,
                      left: 0,
                      width: 60,
                      height: 4,
                      bgcolor: 'primary.main',
                      borderRadius: 2,
                    } : undefined,
                  }}
                >
                  {title}
                </Typography>
              )}
              {subtitle && (
                <Typography
                  variant="subtitle1"
                  sx={{
                    color: background === 'dark' ? 'grey.400' : 'text.secondary',
                    maxWidth: 600,
                    mx: titleAlign === 'center' ? 'auto' : 0,
                    mt: 2,
                  }}
                >
                  {subtitle}
                </Typography>
              )}
            </Box>
          )}
          {children}
        </motion.div>
      </Container>
    </Box>
  );
}
