import { ImageWithFallback } from './figma/ImageWithFallback';

interface IPhoneFrameProps {
  imageUrl: string;
  alt: string;
}

export function IPhoneFrame({ imageUrl, alt }: IPhoneFrameProps) {
  return (
    <div className="relative mx-auto" style={{ maxWidth: '300px' }}>
      {/* iPhone Frame */}
      <div 
        className="relative bg-black rounded-[3rem] p-3 shadow-2xl"
        style={{ 
          aspectRatio: '9/19.5',
        }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
          <div 
            className="bg-black rounded-b-3xl"
            style={{
              width: '120px',
              height: '28px',
            }}
          />
        </div>

        {/* Screen */}
        <div 
          className="relative w-full h-full bg-white rounded-[2.5rem] overflow-hidden"
        >
          <ImageWithFallback
            src={imageUrl}
            alt={alt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Side Button */}
        <div 
          className="absolute right-0 top-[120px] bg-black rounded-l"
          style={{
            width: '3px',
            height: '60px',
          }}
        />

        {/* Volume Buttons */}
        <div 
          className="absolute left-0 top-[100px] bg-black rounded-r"
          style={{
            width: '3px',
            height: '30px',
          }}
        />
        <div 
          className="absolute left-0 top-[140px] bg-black rounded-r"
          style={{
            width: '3px',
            height: '30px',
          }}
        />
      </div>
    </div>
  );
}
