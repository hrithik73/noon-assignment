# Design Liaison Note

**To:** Lead Product Designer  
**From:** Hritik Singh
**Subject:** Animation Implementation Strategy and Technical Considerations

---

Hi Team,

I wanted to share a brief overview of the animation strategy implemented for the product gallery feature and highlight a few technical decisions made during development.

**Hero Transition Animation:**  
For the shared element transition between the gallery and detail screen, I implemented a custom spring-based animation (`damping: 15, stiffness: 120`) rather than the default timing function. This provides a more natural, iOS-like feel while maintaining smooth 60 FPS performance across both platforms. The spring configuration was chosen to balance responsiveness with visual polish—the element reaches its destination quickly but settles with a subtle bounce.

**Image Carousel Parallax Effect:**  
The carousel implements a subtle parallax effect where images translate horizontally opposite to the scroll direction (±40px offset), combined with a scale effect (0.92x on adjacent images). This creates depth perception without being distracting. I opted for `Extrapolation.CLAMP` to prevent any unexpected overshooting at the carousel boundaries.

**Add-to-Cart Feedback:**  
The cart badge uses a two-stage animation: an initial scale-up (`1.25x`) followed by a spring-back. For the flying image effect, I used a bezier curve trajectory rather than a linear path—the image arcs upward before descending to the cart icon, which creates a more playful, premium feel aligned with our design language.

**Trade-off Note:**  
One consideration: the design initially suggested a more aggressive spring animation for the cart bounce, but testing on older Android devices (specifically Pixel 3a era) showed minor frame drops. I adjusted the spring damping from 4 to 6 to ensure consistent 60 FPS across our supported device range. The visual difference is minimal, and we can revisit this in a future sprint if we decide to raise our minimum device specifications.

Happy to walk through any of these decisions in more detail or adjust parameters based on design review feedback.

Best,  
Hritik Singh
