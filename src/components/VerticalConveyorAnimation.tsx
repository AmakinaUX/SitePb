const VerticalConveyorAnimation = () => {
  return (
    <div className="absolute right-4 md:right-12 top-0 bottom-0 w-24 pointer-events-none opacity-35 -z-10">
      {/* Conveyor Belt Track - Top View */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-20 overflow-hidden">
        {/* Belt Surface */}
        <div className="absolute inset-0 bg-muted-foreground/50 rounded-sm border-x-4 border-muted-foreground/60">
          {/* Belt Pattern - Moving Segments */}
          <div className="absolute inset-0 flex flex-col animate-conveyor-vertical">
            {[...Array(80)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-full h-8 border-b-2 border-muted-foreground/60" />
            ))}
          </div>
        </div>
        
        {/* Side Rails */}
        <div className="absolute inset-y-0 left-0 w-2 bg-muted-foreground/70 rounded-l" />
        <div className="absolute inset-y-0 right-0 w-2 bg-muted-foreground/70 rounded-r" />
      </div>
      
      {/* Crates Moving on Belt - Centered on conveyor */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-20 overflow-y-clip">
        {/* Crate 1 */}
        <div className="absolute inset-x-0 flex justify-center animate-vertical-crate1">
          <div className="w-12 h-12 bg-primary rounded-sm shadow-lg" />
        </div>
        
        {/* Crate 2 */}
        <div className="absolute inset-x-0 flex justify-center animate-vertical-crate2">
          <div className="w-12 h-12 bg-primary rounded-sm shadow-lg" />
        </div>
        
        {/* Crate 3 */}
        <div className="absolute inset-x-0 flex justify-center animate-vertical-crate3">
          <div className="w-12 h-12 bg-primary rounded-sm shadow-lg" />
        </div>
        
        {/* Crate 4 */}
        <div className="absolute inset-x-0 flex justify-center animate-vertical-crate4">
          <div className="w-12 h-12 bg-primary rounded-sm shadow-lg" />
        </div>
        
        {/* Crate 5 */}
        <div className="absolute inset-x-0 flex justify-center animate-vertical-crate5">
          <div className="w-12 h-12 bg-primary rounded-sm shadow-lg" />
        </div>
      </div>
    </div>
  );
};

export default VerticalConveyorAnimation;
