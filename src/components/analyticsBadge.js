import * as React from 'react'

const AnalyticsBadge = ({ side, className }) => {
  const colors = side === 'fun'
    ? 'background=6f1d4b&text=ffffff&logo=ffd98a'
    : 'background=0b2445&text=ffffff&logo=dfe7f0'

  return (
    // Required on the Simple Analytics free plan. The href and referrerPolicy identify the badge.
    // eslint-disable-next-line react/jsx-no-target-blank -- noreferrer would override referrerPolicy="origin"
    <a href="https://www.simpleanalytics.com?utm_source=jerryaska.com&utm_content=badge" referrerPolicy="origin" target="_blank" rel="noopener" className={className}>
      <img
        src={`https://simpleanalyticsbadges.com/jerryaska.com?${colors}&radius=3&counter=false`}
        width="210"
        height="50"
        alt="Simple Analytics"
        loading="lazy"
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
      />
    </a>
  )
}

export default AnalyticsBadge
