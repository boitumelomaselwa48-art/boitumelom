export function ColorPalette() {
  const colors = [
    { name: 'Primary', hex: '#264653', variable: 'var(--portfolio-primary)' },
    { name: 'Secondary', hex: '#2A9D8F', variable: 'var(--portfolio-secondary)' },
    { name: 'Accent 1', hex: '#E9C46A', variable: 'var(--portfolio-accent-1)' },
    { name: 'Accent 2', hex: '#F4A261', variable: 'var(--portfolio-accent-2)' },
    { name: 'Accent 3', hex: '#E76F51', variable: 'var(--portfolio-accent-3)' },
  ];

  return (
    <div className="py-16" style={{ backgroundColor: 'rgba(42, 157, 143, 0.02)' }}>
      <div className="max-w-[1440px] mx-auto px-20">
        <div className="text-center mb-12">
          <h3 className="mb-3" style={{ color: 'var(--portfolio-primary)' }}>
            Color Palette
          </h3>
          <p className="opacity-70">
            A vibrant, cohesive color system designed for modern digital experiences
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8">
          {colors.map((color) => (
            <div
              key={color.name}
              className="flex flex-col items-center gap-4 transition-all hover:scale-105"
            >
              {/* Color Swatch */}
              <div
                className="w-[120px] h-[120px] rounded-xl shadow-lg transition-shadow hover:shadow-2xl"
                style={{ backgroundColor: color.variable }}
              />
              
              {/* Color Info */}
              <div className="text-center">
                <div className="opacity-90 mb-1">{color.name}</div>
                <small className="opacity-60">{color.hex}</small>
              </div>
            </div>
          ))}
        </div>

        {/* Color Usage Examples */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl" style={{ backgroundColor: 'white', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
            <div className="w-12 h-12 rounded-full mb-4" style={{ backgroundColor: 'var(--portfolio-primary)' }} />
            <h4 style={{ color: 'var(--portfolio-primary)' }}>Primary</h4>
            <p className="opacity-70 mt-2">Used for main headings, navigation, and primary actions</p>
          </div>

          <div className="p-6 rounded-xl" style={{ backgroundColor: 'white', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
            <div className="w-12 h-12 rounded-full mb-4" style={{ backgroundColor: 'var(--portfolio-secondary)' }} />
            <h4 style={{ color: 'var(--portfolio-secondary)' }}>Secondary</h4>
            <p className="opacity-70 mt-2">Highlights, interactive elements, and secondary CTAs</p>
          </div>

          <div className="p-6 rounded-xl" style={{ backgroundColor: 'white', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
            <div className="flex gap-2 mb-4">
              <div className="w-8 h-8 rounded-full" style={{ backgroundColor: 'var(--portfolio-accent-1)' }} />
              <div className="w-8 h-8 rounded-full" style={{ backgroundColor: 'var(--portfolio-accent-2)' }} />
              <div className="w-8 h-8 rounded-full" style={{ backgroundColor: 'var(--portfolio-accent-3)' }} />
            </div>
            <h4 style={{ background: 'linear-gradient(135deg, var(--portfolio-accent-1) 0%, var(--portfolio-accent-3) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Accents</h4>
            <p className="opacity-70 mt-2">Tags, badges, decorative elements, and visual interest</p>
          </div>
        </div>
      </div>
    </div>
  );
}
