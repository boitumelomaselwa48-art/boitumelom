import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  onClick: () => void;
  accentColor?: string;
}

export function ProjectCard({ title, description, tags, imageUrl, onClick, accentColor = 'var(--portfolio-primary)' }: ProjectCardProps) {
  return (
    <div
      className="group cursor-pointer overflow-hidden rounded-xl transition-all hover:shadow-2xl"
      onClick={onClick}
      style={{ backgroundColor: 'white', border: '1px solid rgba(0,0,0,0.05)' }}
    >
      {/* Image */}
      <div className="overflow-hidden aspect-video relative">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
          style={{ backgroundColor: accentColor }}
        />
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="mb-3">{title}</h3>
            <p className="opacity-70 mb-4">{description}</p>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: accentColor,
                    color: 'white',
                    fontSize: 'var(--text-caption)',
                    opacity: 1 - (index * 0.1),
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-45"
            style={{ backgroundColor: accentColor }}
          >
            <ArrowRight size={20} color="white" />
          </div>
        </div>
      </div>
    </div>
  );
}