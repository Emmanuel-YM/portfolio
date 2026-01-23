import { Chip } from '@mui/material';
import { motion } from 'framer-motion';

interface SkillChipProps {
  skill: string;
  index: number;
  variant?: 'primary' | 'secondary';
}

export function SkillChip({ skill, index, variant = 'primary' }: SkillChipProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Chip
        label={skill}
        sx={{
          px: 1,
          py: 2.5,
          fontSize: '0.875rem',
          fontWeight: 500,
          borderRadius: 2,
          bgcolor: variant === 'primary' ? 'primary.main' : 'grey.100',
          color: variant === 'primary' ? 'primary.contrastText' : 'text.primary',
          border: '1px solid',
          borderColor: variant === 'primary' ? 'primary.main' : 'grey.200',
          transition: 'all 0.2s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: variant === 'primary'
              ? '0 4px 12px rgba(212, 168, 67, 0.3)'
              : '0 4px 12px rgba(0, 0, 0, 0.08)',
          },
        }}
      />
    </motion.div>
  );
}
