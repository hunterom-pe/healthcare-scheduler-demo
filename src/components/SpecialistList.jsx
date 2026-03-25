import React from 'react';
import { motion } from 'framer-motion';
import { Star, User, ChevronRight } from 'lucide-react';

const specialists = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    specialty: 'General Medicine',
    rating: 4.9,
    reviews: 124,
    bio: 'Specializing in preventative care and long-term wellness.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 2,
    name: 'Dr. James Wilson',
    specialty: 'Dermatology',
    rating: 4.8,
    reviews: 89,
    bio: 'Expert in clinical dermatology and skin health.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 3,
    name: 'Dr. Elena Rodriguez',
    specialty: 'Pediatrics',
    rating: 5.0,
    reviews: 210,
    bio: 'Dedicated to providing high-quality care for children.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150&h=150'
  }
];

const SpecialistList = ({ onSelect }) => {
  return (
    <div className="space-y-4 animate-in">
      <h3 className="text-[13px] font-bold text-[var(--text-muted)] uppercase tracking-widest pl-1">
        Recommended Specialists
      </h3>
      <div className="space-y-3">
        {specialists.map((doc) => (
          <motion.div
            key={doc.id}
            whileHover={{ x: 4 }}
            className="bg-white border border-[var(--glass-border)] rounded-3xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            onClick={() => onSelect(doc.name)}
          >
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[var(--secondary)]/20">
              <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-[var(--primary)] text-[15px]">{doc.name}</h4>
              <p className="text-xs font-semibold text-[var(--secondary)] mb-1">{doc.specialty}</p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-orange-400">
                  <Star size={12} fill="currentColor" />
                  <span className="text-xs font-bold text-[var(--text-main)]">{doc.rating}</span>
                </div>
                <span className="text-[10px] text-[var(--text-muted)]">({doc.reviews} reviews)</span>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[var(--text-muted)] group-hover:bg-[var(--primary)] group-hover:text-white transition-colors">
              <ChevronRight size={18} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SpecialistList;
