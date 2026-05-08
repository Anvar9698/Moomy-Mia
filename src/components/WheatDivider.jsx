import React from 'react'

const WheatDivider = () => (
  <div className="flex items-center justify-center gap-4 my-12 py-8 opacity-20">
    <div className="h-[1px] bg-primary flex-grow max-w-[100px]"></div>
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary">
      <path d="M12 2C12 2 15 7 15 12C15 17 12 22 12 22M12 2C12 2 9 7 9 12C9 17 12 22 12 22" />
      <path d="M12 6L16 4M12 10L17 7M12 14L16 12M12 18L15 17" />
      <path d="M12 6L8 4M12 10L7 7M12 14L8 12M12 18L9 17" />
    </svg>
    <div className="h-[1px] bg-primary flex-grow max-w-[100px]"></div>
  </div>
)

export default WheatDivider
