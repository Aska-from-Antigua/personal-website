import * as React from 'react'
import { useState } from 'react'
import Header from './header'
import Footer from './footer'
import {
  container,
} from './layout.module.css'

const Layout = ({ children }) => {
  const [isScrollingDown, setIsScrollingDown] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  // Handle scroll for hiding/showing header and footer on mobile
  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Only hide on mobile (width < 768px)
      if (window.innerWidth < 768) {
        // Show header/footer when at top of page
        if (currentScrollY < 50) {
          setIsScrollingDown(false)
        } else if (currentScrollY > lastScrollY) {
          // Scrolling down
          setIsScrollingDown(true)
        } else {
          // Scrolling up
          setIsScrollingDown(false)
        }
      } else {
        setIsScrollingDown(false)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <div className={container}>
      <Header isHidden={isScrollingDown} />
      <main>
        {children}
      </main>
      <Footer isHidden={isScrollingDown} />
    </div>
  )
}

export default Layout
