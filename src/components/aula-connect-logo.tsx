import React from 'react';

const UAMVirtualLogo = ({ className }: { className?: string }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-primary"
    >
        <path d="M2.5,12.55C2.5,8.04,5.43,5.11,9.94,5.11H14.06c4.51,0,7.44,2.93,7.44,7.44c0,3.94-2.4,7.44-6.44,7.44h-.11c-1.3,0-2.59-.59-3.5-1.49c-.91,.9-2.2,1.49-3.5,1.49h-.11C3.41,19.99,.5,16.49,.5,12.55" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.44,12.44C8.44,11.36,9.3,10.5,10.38,10.5s1.94,.86,1.94,1.94" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.62,12.44c0-1.08,.86-1.94,1.94-1.94s1.94,.86,1.94,1.94" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="hidden sm:inline text-xl font-bold text-foreground">UAMVirtual</span>
  </div>
);

export default UAMVirtualLogo;
