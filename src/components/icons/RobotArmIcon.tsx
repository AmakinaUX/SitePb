import { forwardRef, SVGProps } from "react";

interface RobotArmIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

const RobotArmIcon = forwardRef<SVGSVGElement, RobotArmIconProps>(
  ({ size = 24, className, ...props }, ref) => {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        {...props}
      >
        {/* Base platform */}
        <path d="M4 22h8c0.5 0 1-0.5 1-1v-1H3v1c0 0.5 0.5 1 1 1z" />
        
        {/* Base column (tapered) */}
        <path d="M4 20l1.5-6h5l1.5 6" />
        
        {/* First joint (shoulder) - large circle */}
        <circle cx="8" cy="12.5" r="2.5" />
        <circle cx="8" cy="12.5" r="1" />
        
        {/* First arm segment */}
        <path d="M10 11l4-4" strokeWidth="2" />
        
        {/* Second joint (elbow) */}
        <circle cx="14.5" cy="6.5" r="1.8" />
        <circle cx="14.5" cy="6.5" r="0.7" />
        
        {/* Second arm segment */}
        <path d="M16 5.5l3.5-0.5" strokeWidth="1.8" />
        
        {/* Wrist joint */}
        <circle cx="20" cy="5" r="1" />
        
        {/* Gripper */}
        <path d="M21 4.5l1.5-1.5" />
        <path d="M21 5.5l1.5 1" />
      </svg>
    );
  }
);

RobotArmIcon.displayName = "RobotArmIcon";

export default RobotArmIcon;
