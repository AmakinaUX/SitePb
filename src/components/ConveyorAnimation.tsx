const ConveyorAnimation = () => {
  // On génère le motif une seule fois pour le réutiliser proprement
  const beltPattern = [...Array(60)].map((_, i) => (
    <div 
      key={i} 
      className="flex-shrink-0 w-8 h-full border-r-2 border-muted-foreground/60" 
    />
  ));

  return (
    <div className="container inset-0 overflow-hidden pointer-events-none opacity-25">
      {/* Conveyor Belt - Behind Header Text */}
      <div className="absolute top-48 left-0 right-0 h-20">
        
        {/* Belt Track */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-muted-foreground/50 rounded-sm border-2 border-muted-foreground/60 overflow-hidden">
          
          {/* Belt Pattern - Moving Container */}
          {/* CORRECTION : On utilise un conteneur flex qui contient 2 copies du motif */}
          <div className="absolute inset-y-0 left-0 flex">
            
            {/* Copie 1 */}
            <div className="flex animate-conveyor-forward">
              {beltPattern}
            </div>
            
            {/* Copie 2 (Le clone qui suit pour boucher le trou) */}
            <div className="flex animate-conveyor-forward">
              {beltPattern}
            </div>

          </div>
        </div>
        
        {/* Belt Legs */}
        <div className="absolute top-8 left-[15%] w-4 h-10 bg-muted-foreground/60 rounded-b" />
        <div className="absolute top-8 left-[35%] w-4 h-10 bg-muted-foreground/60 rounded-b" />
        <div className="absolute top-8 left-[55%] w-4 h-10 bg-muted-foreground/60 rounded-b" />
        <div className="absolute top-8 left-[75%] w-4 h-10 bg-muted-foreground/60 rounded-b" />
        <div className="absolute top-8 left-[95%] w-4 h-10 bg-muted-foreground/60 rounded-b" />
        
        {/* Products Moving on Belt */}
        <div className="absolute -top-12 left-0 right-0 h-12">
          {/* Product 1 - Flacon/Bottle */}
          <div className="absolute animate-product1 bottom-0">
            <div className="relative">
              {/* Bottle body */}
              <div className="w-6 h-10 bg-primary/80 rounded-b-lg rounded-t-sm shadow-lg">
                {/* Bottle neck */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-t-sm" />
                {/* Cap */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-primary rounded-t-sm" />
                {/* Label */}
                <div className="absolute top-3 left-0.5 right-0.5 h-4 bg-background/30 rounded-sm" />
                {/* Liquid level line */}
                <div className="absolute top-2 left-1 right-1 h-0.5 bg-primary/50" />
              </div>
            </div>
          </div>
          
          {/* Product 2 - Cardboard Box with Fragile Icon */}
          <div className="absolute animate-product2 bottom-0">
            <div className="relative w-14 h-12 bg-primary rounded-sm shadow-lg">
              {/* Box flaps */}
              <div className="absolute -top-1 left-0.5 right-0.5 h-2 bg-primary/90 rounded-t-sm border-b border-primary/60" />
              {/* Fragile symbol - broken glass */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2">
                <svg width="20" height="16" viewBox="0 0 20 16" className="fill-none stroke-background/60">
                  {/* Wine glass shape */}
                  <path d="M10 2 L7 8 L10 8 L10 13 L8 13" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10 2 L13 8 L10 8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 13 L10 13" strokeWidth="1.5" strokeLinecap="round"/>
                  {/* Crack lines */}
                  <path d="M6 4 L4 6" strokeWidth="1" strokeLinecap="round"/>
                  <path d="M14 4 L16 6" strokeWidth="1" strokeLinecap="round"/>
                </svg>
              </div>
              {/* Tape */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-full bg-primary/60" />
            </div>
          </div>
          
          {/* Product 3 - Cylinder/Can */}
          <div className="absolute animate-product3 bottom-0">
            <div className="relative">
              <div className="w-8 h-11 bg-primary/90 rounded-full shadow-lg">
                {/* Top rim */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-primary rounded-full border-b-2 border-primary/60" />
                {/* Label band */}
                <div className="absolute top-3 left-0 right-0 h-5 bg-background/20 flex items-center justify-center">
                  <div className="w-4 h-3 border border-background/40 rounded-sm" />
                </div>
                {/* Bottom rim */}
                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-primary rounded-full" />
              </div>
            </div>
          </div>
          
          {/* Product 4 - Electronic Component Box */}
          <div className="absolute animate-product4 bottom-0">
            <div className="relative w-12 h-10 bg-primary/80 rounded-sm shadow-lg">
              {/* ESD warning symbol */}
              <div className="absolute top-1 right-1 w-4 h-4 border border-background/50 rounded-sm flex items-center justify-center">
                <div className="text-background/60 text-[6px] font-bold">⚡</div>
              </div>
              {/* Component window */}
              <div className="absolute top-2.5 left-1 w-5 h-5 bg-background/20 rounded-sm" />
              {/* Barcode lines */}
              <div className="absolute bottom-1 left-1 right-1 h-2 flex gap-px">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="flex-1 bg-background/40" style={{ height: i % 2 === 0 ? '100%' : '70%' }} />
                ))}
              </div>
            </div>
          </div>
          
          {/* Product 5 - Pharmaceutical Bottle */}
          <div className="absolute animate-product5 bottom-0">
            <div className="relative">
              {/* Bottle body - amber color effect */}
              <div className="w-7 h-9 bg-primary rounded-lg shadow-lg">
                {/* Neck */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-2 bg-primary rounded-t" />
                {/* Child-proof cap */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-5 h-2.5 bg-primary/70 rounded-t-sm">
                  <div className="absolute top-0.5 left-0.5 right-0.5 h-0.5 bg-background/30" />
                </div>
                {/* Rx symbol */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 text-background/50 text-[8px] font-bold">Rx</div>
                {/* Label */}
                <div className="absolute bottom-1 left-0.5 right-0.5 h-3 bg-background/25 rounded-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConveyorAnimation;